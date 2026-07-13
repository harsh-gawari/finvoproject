package com.finovo.finovoproject.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.finovo.finovoproject.entity.Profile;

@Repository
public interface ProfileRepo extends JpaRepository<Profile, Integer>{

	List<Profile> findByUser_Id(int id);

}
