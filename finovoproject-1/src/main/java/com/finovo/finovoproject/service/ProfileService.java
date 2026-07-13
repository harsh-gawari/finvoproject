package com.finovo.finovoproject.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.finovo.finovoproject.entity.Profile;
import com.finovo.finovoproject.entity.User;
import com.finovo.finovoproject.repository.ProfileRepo;
import com.finovo.finovoproject.repository.UserRepo;

@Service
public class ProfileService {
     
	@Autowired
	ProfileRepo repo;
	
	@Autowired
	UserRepo userrepo;
	
	public Profile addProfile(Profile profile, int userId) {

	    User user = userrepo.findById(userId)
	            .orElseThrow(() -> new RuntimeException("User not found"));

	    profile.setUser(user);

	    return repo.save(profile);
	}

	 public List<Profile>  getProfile(int userId) {

		  return repo.findByUser_Id(userId);

	    }

}
