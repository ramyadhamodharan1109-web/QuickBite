package com.quickbite.controller;
import com.quickbite.entity.WishlistItem; import com.quickbite.repository.WishlistRepository;
import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api/wishlist")
public class WishlistController {
    private final WishlistRepository repo; public WishlistController(WishlistRepository repo){this.repo=repo;}
    @GetMapping("/{userId}") public List<Long> list(@PathVariable Long userId){return repo.findByUserId(userId).stream().map(WishlistItem::getProductId).toList();}
    @PostMapping("/{userId}/{productId}") public ResponseEntity<?> add(@PathVariable Long userId,@PathVariable Long productId){if(repo.findByUserIdAndProductId(userId,productId).isEmpty())repo.save(new WishlistItem(userId,productId));return ResponseEntity.ok().build();}
    @DeleteMapping("/{userId}/{productId}") public ResponseEntity<?> remove(@PathVariable Long userId,@PathVariable Long productId){repo.findByUserIdAndProductId(userId,productId).ifPresent(repo::delete);return ResponseEntity.noContent().build();}
}
