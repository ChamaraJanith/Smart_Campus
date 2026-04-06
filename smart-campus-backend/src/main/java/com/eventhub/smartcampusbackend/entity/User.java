package com.eventhub.smartcampusbackend.entity;

import jakarta.persistence.*;
import java.time.Instant;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 120)
    private String email;

    @Column(nullable = false, length = 80)
    private String name;

    @Column(nullable = false, length = 30)
    private String type;          // "ACADEMIC", "NON_ACADEMIC", "STUDENT" etc.

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    @Column(nullable = false)
    private String password;     // later store encoded

    @Column(name = "role", nullable = false, length = 30)
    private String role;          // "ROLE_ADMIN" or "ROLE_USER"

    @Column(name = "oauth_id", length = 150)
    private String oauthId;

    @Column(name = "oauth_provider", length = 40)
    private String oauthProvider;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    public User() {}

    public User(String email, String name, String type, String role,
                String password, String oauthId, String oauthProvider) {
        this.email = email;
        this.name = name;
        this.type = type;
        this.role = role;
        this.password = password;
        this.oauthId = oauthId;
        this.oauthProvider = oauthProvider;
    }

    public Long getId() { return id; }

    public String getEmail() { return email; }

    public void setEmail(String email) { this.email = email; }

    public String getName() { return name; }

    public void setName(String name) { this.name = name; }

    public String getType() { return type; }

    public void setType(String type) { this.type = type; }

    public String getPassword() { return password; }

    public void setPassword(String password) { this.password = password; }

    public String getRole() { return role; }

    public void setRole(String role) { this.role = role; }

    public String getOauthId() { return oauthId; }

    public void setOauthId(String oauthId) { this.oauthId = oauthId; }

    public String getOauthProvider() { return oauthProvider; }

    public void setOauthProvider(String oauthProvider) { this.oauthProvider = oauthProvider; }

    public Instant getCreatedAt() { return createdAt; }

    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}