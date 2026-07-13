package com.finovo.finovoproject.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.finovo.finovoproject.entity.addExpensive;

@Repository
public interface addExpensiveRepo extends JpaRepository<addExpensive, Integer> {

	List<addExpensive> findByProfile_Id(int profileId);

}
