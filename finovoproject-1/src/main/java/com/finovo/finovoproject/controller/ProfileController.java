package com.finovo.finovoproject.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.finovo.finovoproject.entity.Profile;
import com.finovo.finovoproject.service.ProfileService;

@RestController
public class ProfileController {
    @Autowired
    ProfileService service;
    
    @PostMapping("/addprofile/{userId}")
    public ResponseEntity<Profile> addProfile(@RequestBody Profile profile,
                                              @PathVariable int userId) {

        Profile savedProfile = service.addProfile(profile, userId);

        return new ResponseEntity<>(savedProfile, HttpStatus.OK);
    }
    	
    
  @GetMapping("/viewcompanydetails/{userId}")  
public ResponseEntity<?> getProfile(@PathVariable int userId)
{ 
  List<Profile> profile = service.getProfile(userId);
  return new ResponseEntity<>(profile,HttpStatus.OK);

}
}
