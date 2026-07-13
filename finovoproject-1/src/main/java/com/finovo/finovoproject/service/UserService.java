package com.finovo.finovoproject.service;

import java.util.Iterator;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


import com.finovo.finovoproject.entity.User;
import com.finovo.finovoproject.repository.UserRepo;

@Service
public class UserService {
    @Autowired	
	UserRepo repo;

	public void addUser(User user) {
		 repo.save(user);
		
	}

	   public User Login(String email, String password) {

	        return repo.findByEmailAndPassword(email, password);

	    }

	
}
