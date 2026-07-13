package com.finovo.finovoproject.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.finovo.finovoproject.entity.Employee;
import com.finovo.finovoproject.service.EmployeeService;

@RestController
public class EmployeeController {
    
	@Autowired
	EmployeeService service;
	
	@PostMapping("addemployee/{profileId}")
	public void addEmployee(@RequestBody  Employee employee, @PathVariable int profileId)
	{   
		service.addEmployee(employee,profileId); 

	}
	
	@GetMapping("/viewemployee/{profileId}")
	public ResponseEntity<?> viewEmployee(@PathVariable int profileId) {

	    List<Employee> emp = service.viewEmployee(profileId);

	    return new ResponseEntity<>(emp, HttpStatus.OK);
	}
	
	
	@DeleteMapping("deleteemployee/{id}")
	public void deleteEmployee(@PathVariable int id)
	{
	    service.deleteEmployee(id);
	}
	
	
	
}
