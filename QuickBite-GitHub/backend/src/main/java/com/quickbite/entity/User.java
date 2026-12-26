package com.quickbite.entity;
import jakarta.persistence.*;
@Entity @Table(name="app_users")
public class User {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    private String name;
    @Column(unique=true, nullable=false) private String email;
    @Column(nullable=false) private String password;
    public User() {}
    public User(String name,String email,String password){this.name=name;this.email=email;this.password=password;}
    public Long getId(){return id;} public String getName(){return name;} public String getEmail(){return email;} public String getPassword(){return password;}
    public void setName(String v){name=v;} public void setEmail(String v){email=v;} public void setPassword(String v){password=v;}
}
