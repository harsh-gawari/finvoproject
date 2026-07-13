package com.finovo.finovoproject.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.finovo.finovoproject.entity.User;

@Repository
public interface UserRepo extends JpaRepository<User, Integer> {

	User findByEmailAndPassword(String email, String password);

}
