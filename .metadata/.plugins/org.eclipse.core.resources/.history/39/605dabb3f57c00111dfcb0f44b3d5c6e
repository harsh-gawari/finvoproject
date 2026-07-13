package com.finovo.finovoproject.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonBackReference;

@Entity
@Data
public class addExpensive {
    
	@Id
	int receiverId;
	
	String receiverName;
    int  amountExp;
    String amountStatusExp;
    String recTime;
    String recDate;
    
	@ManyToOne
    @JoinColumn(name="profile_Id")
	@JsonBackReference
	Profile profile;
}
