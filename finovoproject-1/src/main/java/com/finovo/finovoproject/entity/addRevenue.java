
package com.finovo.finovoproject.entity;

import java.util.jar.Attributes.Name;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import lombok.Data;

@Entity
@Data
public class addRevenue {
    @Id
	int orderId;
	String orderName;
	int amountRev;
	String amountStatusRev;
	String times;
	String dates;
	
	@ManyToOne
    @JoinColumn(name="profile_Id")
	@JsonBackReference
	private Profile profile;
	
}
