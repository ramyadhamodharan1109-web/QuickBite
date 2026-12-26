package com.quickbite.entity;
import jakarta.persistence.*;
@Entity @Table(name="wishlist_items", uniqueConstraints=@UniqueConstraint(columnNames={"user_id","product_id"}))
public class WishlistItem {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(name="user_id") private Long userId; @Column(name="product_id") private Long productId;
    public WishlistItem(){}
    public WishlistItem(Long u,Long p){userId=u;productId=p;}
    public Long getId(){return id;} public Long getUserId(){return userId;} public Long getProductId(){return productId;}
}
