package com.quickbite.repository;
import com.quickbite.entity.Product; import org.springframework.data.jpa.repository.JpaRepository;
public interface ProductRepository extends JpaRepository<Product,Long>{}
