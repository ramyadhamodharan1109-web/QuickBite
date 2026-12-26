package com.quickbite.entity;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
@Entity @Table(name="customer_orders")
public class CustomerOrder {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    private Long userId; private String customerName;
    @Column(length=1000) private String address;
    private String phone; private String paymentMethod; private String status="PLACED";
    private double total; private LocalDateTime createdAt=LocalDateTime.now();
    @OneToMany(mappedBy="order",cascade=CascadeType.ALL,orphanRemoval=true) private List<OrderItem> items=new ArrayList<>();
    public CustomerOrder(){}
    public Long getId(){return id;} public Long getUserId(){return userId;} public String getCustomerName(){return customerName;} public String getAddress(){return address;} public String getPhone(){return phone;} public String getPaymentMethod(){return paymentMethod;} public String getStatus(){return status;} public double getTotal(){return total;} public LocalDateTime getCreatedAt(){return createdAt;} public List<OrderItem> getItems(){return items;}
    public void setUserId(Long v){userId=v;} public void setCustomerName(String v){customerName=v;} public void setAddress(String v){address=v;} public void setPhone(String v){phone=v;} public void setPaymentMethod(String v){paymentMethod=v;} public void setStatus(String v){status=v;} public void setTotal(double v){total=v;} public void addItem(OrderItem i){items.add(i);i.setOrder(this);}
}
