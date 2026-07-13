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

import com.finovo.finovoproject.entity.addExpensive;
import com.finovo.finovoproject.entity.addRevenue;
import com.finovo.finovoproject.service.addRevenueService;

@RestController
public class addRevenueController {
    
	@Autowired
	addRevenueService service;
   
	@PostMapping("/addentriesrevenue/{profileId}")
	public void addEntriesRevenue( @RequestBody addRevenue revenue, @PathVariable int profileId)
	{   
		    service.addEntriesRevenue(revenue ,profileId);	
	}
	
	
	@GetMapping("/viewRevenue/{profileId}")
	public List<addRevenue> getRevenue(@PathVariable int profileId)
	{
        return service.getRevenue(profileId);
    		  		   
	}
	
}
