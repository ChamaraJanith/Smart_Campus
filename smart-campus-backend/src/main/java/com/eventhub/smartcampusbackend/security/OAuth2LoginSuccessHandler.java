package com.eventhub.smartcampusbackend.security;

import com.eventhub.smartcampusbackend.entity.User;
import com.eventhub.smartcampusbackend.repository.UserRepository;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.Instant;

@Component
public class OAuth2LoginSuccessHandler implements AuthenticationSuccessHandler {

    private final UserRepository userRepository;

    public OAuth2LoginSuccessHandler(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request,
                                        HttpServletResponse response,
                                        Authentication authentication) throws IOException, ServletException {

        Object principal = authentication.getPrincipal();

        if (principal instanceof OidcUser oidcUser) {
            String email = oidcUser.getEmail();
            String name = oidcUser.getFullName();
            String sub = oidcUser.getSubject();

            if (email != null) {
                User user = userRepository.findByEmail(email)
                        .orElseGet(() -> {
                            User u = new User();
                            u.setEmail(email);
                            u.setName(name != null ? name : email);
                            u.setType("STUDENT");
                            u.setRole("ROLE_USER");
                            u.setPassword("oauth2-login");
                            u.setCreatedAt(Instant.now());
                            return u;
                        });

                user.setName(name != null ? name : email);
                user.setOauthId(sub);
                user.setOauthProvider("google");

                userRepository.save(user);
            }
        }

        response.sendRedirect("http://localhost:5173/homepage");
    }
}