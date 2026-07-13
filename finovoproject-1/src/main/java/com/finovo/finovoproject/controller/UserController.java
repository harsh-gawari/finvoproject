package com.finovo.finovoproject.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.finovo.finovoproject.entity.User;
import com.finovo.finovoproject.service.UserService;


@RestController
public class UserController {
	@Autowired 
	UserService service;
	
	@PostMapping("/adduser")
	public ResponseEntity<?> addUser(@RequestBody User user)
	{
	  service.addUser(user);
	  return new ResponseEntity<>("User added Succesfully",HttpStatus.OK);
	}
  

	@GetMapping("/login/{email}/{password}")
	public ResponseEntity<?> Login(@PathVariable String email, @PathVariable String password) {

	    User user = service.Login(email, password);

	    if (user != null) {
	        return new ResponseEntity<>(user, HttpStatus.OK);
	    }

	    return new ResponseEntity<>("Invalid Email or Password", HttpStatus.NOT_FOUND);
	}

}