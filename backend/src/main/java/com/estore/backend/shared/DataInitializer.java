package com.estore.backend.shared;

import com.estore.backend.catalog.entity.Product;
import com.estore.backend.catalog.repository.ProductRepository;
import com.estore.backend.customer.entity.User;
import com.estore.backend.customer.repository.UserRepository;
import com.estore.backend.shopping.repository.CartItemRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final CartItemRepository cartItemRepository;

    public DataInitializer(ProductRepository productRepository, UserRepository userRepository, CartItemRepository cartItemRepository) {
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.cartItemRepository = cartItemRepository;
    }

    @Override
    public void run(String... args) {
        cartItemRepository.deleteAll();
        productRepository.deleteAll();
        userRepository.deleteAll();


        productRepository.save(new Product(null, "iPhone 15 Pro", "Smartphone Apple", 13500.0, 10, "images/iphone15pro.jpg", "Électronique"));
        productRepository.save(new Product(null, "MacBook Pro M3", "Laptop Apple", 24500.0, 5, "images/macbook.jpg", "Électronique"));
        productRepository.save(new Product(null, "Samsung S24 Ultra", "Smartphone Android", 14200.0, 8, "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400", "Électronique"));
        productRepository.save(new Product(null, "iPad Air M2", "Tablette Apple", 8900.0, 7, "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", "Électronique"));
        productRepository.save(new Product(null, "Sony WH-1000XM5", "Casque Bluetooth", 3900.0, 15, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", "Électronique"));
        productRepository.save(new Product(null, "Nintendo Switch", "Console de jeux", 4300.0, 12, "images/nintendo switch.jpg", "Électronique"));
        productRepository.save(new Product(null, "GoPro Hero 12", "Caméra d'action", 4900.0, 6, "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400", "Électronique"));
        productRepository.save(new Product(null, "Kindle Paperwhite", "Liseuse numérique", 1850.0, 20, "images/kindle.jpg", "Électronique"));
        productRepository.save(new Product(null, "PS5 Slim", "Console Sony", 6500.0, 4, "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400", "Électronique"));


        productRepository.save(new Product(null, "Logitech MX 3S", "Souris Pro", 1150.0, 30, "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400", "Accessoires"));
        productRepository.save(new Product(null, "Clavier MX", "Clavier Pro", 1650.0, 25, "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400", "Accessoires"));
        productRepository.save(new Product(null, "AirPods Pro 2", "Écouteurs Apple", 2850.0, 18, "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400", "Accessoires"));
        productRepository.save(new Product(null, "Apple Watch 9", "Montre sport", 5300.0, 10, "images/appelwatch.jpg", "Accessoires"));
        productRepository.save(new Product(null, "SSD T7 1To", "Disque Externe", 1400.0, 22, "https://images.unsplash.com/photo-1597740985671-2a8a3b80502e?w=400", "Accessoires"));
        productRepository.save(new Product(null, "PowerBank", "Batterie Anker", 1800.0, 15, "images/powerbank.jpg", "Accessoires"));
        productRepository.save(new Product(null, "Sac à dos Tech", "Sac Laptop", 850.0, 40, "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", "Accessoires"));
        productRepository.save(new Product(null, "Support Alu", "Support Laptop", 450.0, 35, "images/support alu.jpg", "Accessoires"));


        productRepository.save(new Product(null, "Nespresso", "Machine Café", 1950.0, 12, "https://images.unsplash.com/photo-1520970014086-2208d157c9e2?w=400", "Maison"));
        productRepository.save(new Product(null, "Aspirateur", "Dyson V15", 8200.0, 3, "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400", "Maison"));
        productRepository.save(new Product(null, "Airfryer", "Friteuse", 2400.0, 10, "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400", "Maison"));
        productRepository.save(new Product(null, "Smart TV", "Samsung 55", 8900.0, 5, "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400", "Maison"));
        productRepository.save(new Product(null, "Purificateur", "Xiaomi", 2800.0, 8, "images/prifacteur.jpg", "Maison"));
        productRepository.save(new Product(null, "Enceinte", "Marshall", 3200.0, 6, "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400", "Maison"));
        productRepository.save(new Product(null, "Balance", "Pèse-personne", 1200.0, 20, "images/balance.jpg", "Maison"));
        productRepository.save(new Product(null, "Bouilloire SMEG", "Design Rétro", 2100.0, 10, "images/bouilloire.jpg", "Maison"));

        userRepository.save(new User(null, "admin@estore.com", "admin123", "Ilham Houzal"));
        System.out.println(">>> 25 Produits Unsplash ajoutés avec succès !");
    }}