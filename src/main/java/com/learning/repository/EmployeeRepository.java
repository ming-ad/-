package com.learning.repository;

import com.learning.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Integer> {

    List<Employee> findByNameContaining(String name);

    List<Employee> findByDepartment(String department);

    List<Employee> findByActiveTrue();
}
