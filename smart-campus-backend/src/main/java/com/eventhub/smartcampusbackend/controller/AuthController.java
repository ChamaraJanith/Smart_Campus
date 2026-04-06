package com.eventhub.smartcampusbackend.controller;

import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
public class AuthController {

    @GetMapping("/")
    public String home() {
        return "Smart Campus Backend is running";
    }

    @GetMapping("/api/me")
    public Map<String, Object> currentUser(Authentication authentication) {
        Map<String, Object> response = new LinkedHashMap<>();

        if (authentication == null) {
            response.put("authenticated", false);
            return response;
        }

        response.put("authenticated", true);
        response.put("principalName", authentication.getName());
        response.put("authorities", authentication.getAuthorities());

        Object principal = authentication.getPrincipal();

        if (principal instanceof OAuth2User oauth2User) {
            response.put("name", oauth2User.getAttribute("name"));
            response.put("email", oauth2User.getAttribute("email"));
            response.put("picture", oauth2User.getAttribute("picture"));
            response.put("attributes", oauth2User.getAttributes());
        }

        return response;
    }
}