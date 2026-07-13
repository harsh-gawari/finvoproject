package com.finovo.finovoproject.entity;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonManagedReference;

@Entity
@Data
public class User {
  
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Id
  private int id;
  
  private String name;
  private String email;
  private long contact;
  private String password;
  private String compassword;
  
  @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
  @JsonManagedReference
  private List<Profile> profiles;

}
