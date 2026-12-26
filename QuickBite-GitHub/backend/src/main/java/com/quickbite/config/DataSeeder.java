package com.quickbite.config;
import com.quickbite.entity.Product; import com.quickbite.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner; import org.springframework.context.annotation.Bean; import org.springframework.context.annotation.Configuration;
@Configuration
public class DataSeeder {
 @Bean CommandLineRunner seedProducts(ProductRepository repo){return args->{if(repo.count()==0){
  repo.save(new Product("Classic Veg Burger","Burgers","Crispy patty, fresh lettuce and our signature sauce.",129,"https://images.unsplash.com/photo-1520072959219-c595dc870360?w=700",4.6,"Bestseller"));
  repo.save(new Product("Paneer Tikka Pizza","Pizza","Smoky paneer, peppers and mozzarella on a crisp base.",249,"https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700",4.8,"Popular"));
  repo.save(new Product("Idli","South Indian","Idli served with sambar and coconut chutney.",99,"https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700",4.7,"Classic"));
  repo.save(new Product("Chicken Biryani","Biryani","Aromatic basmati rice with flavourful spices.",219,"https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700",4.9,"Chef pick"));
  repo.save(new Product("White Sauce Pasta","Pasta","Creamy white sauce pasta with herbs and parmesan.",189,"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700",4.5,""));
  repo.save(new Product("Chocolate Brownie","Desserts","Warm, fudgy chocolate brownie for a sweet finish.",89,"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700",4.8,""));
  repo.save(new Product("Fresh Lime Cooler","Drinks","Refreshing lime drink with a hint of mint.",69,"https://images.unsplash.com/photo-1513558161293-cuee5d7d4f0c?w=700",4.4,""));
  repo.save(new Product("Crispy French Fries","Sides","Golden, crunchy fries with a sprinkle of seasoning.",79,"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700",4.6,""));
 }};}
}
