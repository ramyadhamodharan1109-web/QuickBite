package com.quickbite.entity;
import jakarta.persistence.*;
@Entity @Table(name="order_items")
public class OrderItem {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    private Long productId; private String productName; private int quantity; private double unitPrice;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="order_id") private CustomerOrder order;
    public OrderItem(){}
    public OrderItem(Long productId,String productName,int quantity,double unitPrice){this.productId=productId;this.productName=productName;this.quantity=quantity;this.unitPrice=unitPrice;}
    public Long getId(){return id;} public Long getProductId(){return productId;} public String getProductName(){return productName;} public int getQuantity(){return quantity;} public double getUnitPrice(){return unitPrice;}
    public void setOrder(CustomerOrder v){order=v;}
}
