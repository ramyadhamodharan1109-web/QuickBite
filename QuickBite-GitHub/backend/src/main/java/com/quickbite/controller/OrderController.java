package com.quickbite.controller;
import com.quickbite.entity.*; import com.quickbite.repository.*;
import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/orders")
public class OrderController {
    private final OrderRepository orders; private final ProductRepository products; private final UserRepository users;
    public OrderController(OrderRepository o,ProductRepository p,UserRepository u){orders=o;products=p;users=u;}
    @PostMapping public ResponseEntity<?> place(@RequestBody Map<String,Object> body){
        try {
            Long userId=Long.valueOf(body.get("userId").toString());
            if(users.findById(userId).isEmpty())return ResponseEntity.badRequest().body("User not found.");
            CustomerOrder order=new CustomerOrder(); order.setUserId(userId);
            order.setCustomerName(String.valueOf(body.getOrDefault("customerName","Customer")));
            order.setAddress(String.valueOf(body.getOrDefault("address",""))); order.setPhone(String.valueOf(body.getOrDefault("phone","")));
            order.setPaymentMethod(String.valueOf(body.getOrDefault("paymentMethod","Cash on Delivery")));
            Object raw=body.get("items"); if(!(raw instanceof List<?> list)||list.isEmpty())return ResponseEntity.badRequest().body("Order must contain items.");
            double total=0;
            for(Object item:list){Map<?,?> row=(Map<?,?>)item;Long pid=Long.valueOf(row.get("productId").toString());int qty=Integer.parseInt(row.get("quantity").toString());if(qty<1||qty>50)return ResponseEntity.badRequest().body("Invalid quantity.");
                Product p=products.findById(pid).orElseThrow();order.addItem(new OrderItem(p.getId(),p.getName(),qty,p.getPrice()));total+=p.getPrice()*qty;}
            order.setTotal(total);return ResponseEntity.ok(orders.save(order));
        } catch(Exception ex){return ResponseEntity.badRequest().body("Unable to place order. Check the supplied details and product IDs.");}
    }
    @GetMapping("/user/{userId}") public List<CustomerOrder> byUser(@PathVariable Long userId){return orders.findByUserIdOrderByCreatedAtDesc(userId);}
}
