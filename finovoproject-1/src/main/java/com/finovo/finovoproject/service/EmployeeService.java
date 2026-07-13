package com.finovo.finovoproject.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


import com.finovo.finovoproject.entity.Employee;
import com.finovo.finovoproject.entity.Profile;
import com.finovo.finovoproject.repository.EmployeeRepo;
import com.finovo.finovoproject.repository.ProfileRepo;

@Service
public class EmployeeService {
   
	@Autowired
	EmployeeRepo repo;
    
	@Autowired
	ProfileRepo profilerepo;
	
	public void addEmployee(Employee employee ,int profileId) {
	
		Profile profile = profilerepo.findById(profileId) .orElseThrow();
		
		employee.setProfile(profile);
		repo.save(employee);
		
	}

	
	
	public String deleteEmployee(int id) {
		repo.deleteById(id);
		
		return "Employee deleted succesfully";
	}


	public List<Employee> viewEmployee(int profileId) {

	    return repo.findByProfile_Id(profileId);

	}
	
	
}
