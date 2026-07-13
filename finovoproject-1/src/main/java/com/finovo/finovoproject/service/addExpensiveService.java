package com.finovo.finovoproject.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.finovo.finovoproject.entity.Profile;
import com.finovo.finovoproject.entity.addExpensive;
import com.finovo.finovoproject.repository.ProfileRepo;
import com.finovo.finovoproject.repository.addExpensiveRepo;

@Service
public class addExpensiveService {
    
	@Autowired
	addExpensiveRepo repo;
	
	@Autowired
	ProfileRepo profilerepo;

	public void addExpense(addExpensive expensive ,int profileId) {
	     
	    Profile profile =
	            profilerepo.findById(profileId)
	            .orElseThrow();

	    expensive.setProfile(profile);

	    repo.save(expensive);

		
	}


	public List<addExpensive> getExpensive(int profileId) {
		
		return repo.findByProfile_Id(profileId);
	}
}


