package com.finovo.finovoproject.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import com.finovo.finovoproject.entity.addExpensive;
import com.finovo.finovoproject.service.addExpensiveService;

@RestController
public class addExpensiveController {
	
	@Autowired
	addExpensiveService service ;
	
	@PostMapping("/addexpense/{profileId}")
	public void addExpense(@RequestBody addExpensive expensive,@PathVariable int profileId) {
		
		  service.addExpense(expensive,profileId);
		
	}

	
	
	
	
	@GetMapping("/viewExpense/{profileId}")
	public List<addExpensive> getExpensive( @PathVariable int  profileId)
	{
             return service.getExpensive(profileId);
    		   
	   
	}
	

}
