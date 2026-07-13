package com.finovo.finovoproject.entity;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;

@Entity
@Data
public class Profile {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
//	bussiness info
	private String businessName;
	private String businessType;
	private String panNumber;
	private String owner;
	private String gstNumber;
	private String businessLogo;

//	contact info
	private long mobileNo;
	private String email;
	private String businessAddress;
	private String city;
	private String state;
	private int pinCode;
	
//	user info
	private String userName;
	private String password;
	private String confirmPassword;
	private String userRole;

//financial info
	private String bankName;
	private long accountNumber;
	private String ifscCode;
	private String upiId;
	private String currency;
	private float taxPercentage;
	
	@ManyToOne
	@JoinColumn(name = "userId")
	@JsonBackReference
	private User user ;
	
	@OneToMany( mappedBy = "profile",   cascade = CascadeType.ALL)
	@JsonManagedReference
    private List<addRevenue> addrevenue;
}
