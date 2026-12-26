package com.quickbite.controller;
import com.quickbite.entity.Product; import com.quickbite.repository.ProductRepository;
import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api/products")
public class ProductController {
    private final ProductRepository repo; public ProductController(ProductRepository repo){this.repo=repo;}
    @GetMapping public List<Product> all(){return repo.findAll();}
    @GetMapping("/{id}") public ResponseEntity<Product> one(@PathVariable Long id){return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());}
    @PostMapping public ResponseEntity<Product> create(@RequestBody Product p){p.setRating(p.getRating()==0?4.5:p.getRating());return ResponseEntity.ok(repo.save(p));}
    @PutMapping("/{id}") public ResponseEntity<Product> update(@PathVariable Long id,@RequestBody Product p){return repo.findById(id).map(old->{old.setName(p.getName());old.setCategory(p.getCategory());old.setDescription(p.getDescription());old.setPrice(p.getPrice());old.setImage(p.getImage());old.setTag(p.getTag());return ResponseEntity.ok(repo.save(old));}).orElse(ResponseEntity.notFound().build());}
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id){if(!repo.existsById(id))return ResponseEntity.notFound().build();repo.deleteById(id);return ResponseEntity.noContent().build();}
}
