package com.eventhub.smartcampusbackend.service.impl;

import com.eventhub.smartcampusbackend.entity.User;
import com.eventhub.smartcampusbackend.repository.UserRepository;
import com.eventhub.smartcampusbackend.service.UserService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public List<User> getAll() {
        return userRepository.findAll();
    }

    @Override
    public Optional<User> getById(Long id) {
        return userRepository.findById(id);
    }

    @Override
    public Optional<User> getByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    @Override
    public User create(User user) {
        userRepository.findByEmail(user.getEmail())
                .ifPresent(existing -> {
                    throw new IllegalStateException("Email already exists");
                });
        return userRepository.save(user);
    }

    @Override
    public Optional<User> update(Long id, User updated) {
        return userRepository.findById(id)
                .map(existing -> {
                    existing.setEmail(updated.getEmail());
                    existing.setName(updated.getName());
                    existing.setType(updated.getType());
                    existing.setPassword(updated.getPassword());
                    existing.setRole(updated.getRole());
                    existing.setOauthId(updated.getOauthId());
                    existing.setOauthProvider(updated.getOauthProvider());
                    return userRepository.save(existing);
                });
    }

    @Override
    public boolean delete(Long id) {
        if (!userRepository.existsById(id)) {
            return false;
        }
        userRepository.deleteById(id);
        return true;
    }
}