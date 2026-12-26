package com.quickbite.entity;
import jakarta.persistence.*;
@Entity @Table(name="products")
public class Product {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    private String name; private String category;
    @Column(length=1000) private String description;
    private double price;
    @Column(length=1000) private String image;
    private double rating=4.5;
    private String tag;
    public Product(){}
    public Product(String name,String category,String description,double price,String image,double rating,String tag){this.name=name;this.category=category;this.description=description;this.price=price;this.image=image;this.rating=rating;this.tag=tag;}
    public Long getId(){return id;} public String getName(){return name;} public String getCategory(){return category;} public String getDescription(){return description;} public double getPrice(){return price;} public String getImage(){return image;} public double getRating(){return rating;} public String getTag(){return tag;}
    public void setName(String v){name=v;} public void setCategory(String v){category=v;} public void setDescription(String v){description=v;} public void setPrice(double v){price=v;} public void setImage(String v){image=v;} public void setRating(double v){rating=v;} public void setTag(String v){tag=v;}
}
