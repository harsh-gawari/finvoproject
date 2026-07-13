package com.finovo.finovoproject.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.finovo.finovoproject.entity.addRevenue;

@Repository
public interface addRevenueRepo extends JpaRepository<addRevenue, Integer> {

	

	List<addRevenue> findByProfile_Id(int id);

}
