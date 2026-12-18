package com.tkcoder.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/v1")
@CrossOrigin("http://localhost:5173/")
public class HelloController {

   
    //GET /hello
    @GetMapping("/hello")
    public ResponseEntity<Map<String, Object>> hello(){
        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Backend server is running..."
        ));
    }
}
