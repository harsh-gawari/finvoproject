package com.finovo.finovoproject.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Data;

@Entity
@Data
public class Employee {
   
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private int id;
  
  private String name;
  private String email;
  private String designation;
  private int salary;
  private String joiningDate;
  
  @ManyToOne
  @JoinColumn(name="profile_Id")
	@JsonBackReference
	Profile profile;
}
