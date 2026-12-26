package com.quickbite.controller;
import com.quickbite.entity.User; import com.quickbite.repository.UserRepository;
import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.util.Map;
@RestController @RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository users;
    public AuthController(UserRepository users){this.users=users;}
    @PostMapping("/register") public ResponseEntity<?> register(@RequestBody Map<String,String> body){
        String name=body.getOrDefault("name","").trim(), email=body.getOrDefault("email","").trim().toLowerCase(), password=body.getOrDefault("password","");
        if(name.isBlank()||email.isBlank()||password.length()<6)return ResponseEntity.badRequest().body("Name, email and password (6+ characters) are required.");
        if(users.findByEmail(email).isPresent())return ResponseEntity.status(HttpStatus.CONFLICT).body("Email already registered.");
        User u=users.save(new User(name,email,password)); return ResponseEntity.ok(Map.of("id",u.getId(),"name",u.getName(),"email",u.getEmail()));
    }
    @PostMapping("/login") public ResponseEntity<?> login(@RequestBody Map<String,String> body){
        String email=body.getOrDefault("email","").trim().toLowerCase(), password=body.getOrDefault("password","");
        return users.findByEmail(email).filter(u->u.getPassword().equals(password))
          .<ResponseEntity<?>>map(u->ResponseEntity.ok(Map.of("id",u.getId(),"name",u.getName(),"email",u.getEmail())))
          .orElseGet(()->ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email or password."));
    }
}
