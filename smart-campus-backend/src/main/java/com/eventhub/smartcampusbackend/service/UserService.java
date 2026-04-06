package com.eventhub.smartcampusbackend.service;

import com.eventhub.smartcampusbackend.entity.User;

import java.util.List;
import java.util.Optional;

public interface UserService {

    List<User> getAll();

    Optional<User> getById(Long id);

    Optional<User> getByEmail(String email);

    User create(User user);

    Optional<User> update(Long id, User user);

    boolean delete(Long id);
}