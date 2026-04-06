package com.eventhub.smartcampusbackend.security;

import com.eventhub.smartcampusbackend.entity.User;
import com.eventhub.smartcampusbackend.repository.UserRepository;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class CustomOAuth2UserService extends DefaultOAuth2UserService {

    private final UserRepository userRepository;

    public CustomOAuth2UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public OAuth2User loadUser(OAuth2UserRequest userRequest)
            throws OAuth2AuthenticationException {

        OAuth2User oauth2User = super.loadUser(userRequest);

        String registrationId = userRequest.getClientRegistration().getRegistrationId(); // "google"
        String email = oauth2User.getAttribute("email");
        String name  = oauth2User.getAttribute("name");
        String sub   = oauth2User.getAttribute("sub"); // Google unique id

        if (email == null) {
            return oauth2User; // nothing to save
        }

        User user = userRepository.findByEmail(email)
                .orElseGet(() -> {
                    User u = new User();
                    u.setEmail(email);
                    u.setName(name != null ? name : email);
                    u.setType("STUDENT");          // default
                    u.setRole("ROLE_USER");        // default
                    u.setPassword("oauth2-login"); // dummy, not used for login
                    u.setOauthId(sub);
                    u.setOauthProvider(registrationId);
                    u.setCreatedAt(Instant.now());
                    return u;
                });

        user.setName(name != null ? name : email);
        user.setOauthId(sub);
        user.setOauthProvider(registrationId);

        userRepository.save(user);

        return oauth2User;
    }
}