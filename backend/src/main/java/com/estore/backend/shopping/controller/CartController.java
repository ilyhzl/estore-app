package com.estore.backend.shopping.controller;

import com.estore.backend.catalog.entity.Product;
import com.estore.backend.catalog.repository.ProductRepository;
import com.estore.backend.shopping.entity.CartItem;
import com.estore.backend.shopping.repository.CartItemRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin("*")
public class CartController {

    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;

    public CartController(CartItemRepository cartItemRepository, ProductRepository productRepository) {
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
    }

    @PostMapping("/add")
    public CartItem addToCart(@RequestBody CartItem item) {
        Product product = productRepository.findById(item.getProduct().getId())
                .orElseThrow(() -> new RuntimeException("Produit non trouvé"));

        if (product.getStock() > 0) {
            product.setStock(product.getStock() - 1);
            productRepository.save(product);
        } else {
            throw new RuntimeException("Rupture de stock !");
        }

        return cartItemRepository.save(item);
    }

    @GetMapping
    public List<CartItem> getCart() {
        return cartItemRepository.findAll();
    }

    @DeleteMapping("/clear")
    public void clearCart() {
        cartItemRepository.deleteAll();
    }

    @DeleteMapping("/{id}")
    public void removeFromCart(@PathVariable Long id) {
        cartItemRepository.deleteById(id);
    }

}
