package com.finovo.finovoproject.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.finovo.finovoproject.entity.Profile;
import com.finovo.finovoproject.entity.addExpensive;
import com.finovo.finovoproject.entity.addRevenue;
import com.finovo.finovoproject.repository.ProfileRepo;
import com.finovo.finovoproject.repository.addRevenueRepo;

@Service
public class addRevenueService {
	
	@Autowired
    addRevenueRepo repo;
	
	@Autowired
	ProfileRepo profilerepo;

	public void addEntriesRevenue(addRevenue revenue ,int profileId ) {
		  
		

		    Profile profile =
		            profilerepo.findById(profileId)
		            .orElseThrow();

		    revenue.setProfile(profile);

		    repo.save(revenue);

		
		 
	}

	public List<addRevenue> getRevenue(int profileId) {
		
		return repo.findByProfile_Id(profileId);
	}

	
}
