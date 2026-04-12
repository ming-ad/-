package com.learning.service;

import com.learning.entity.Employee;

import java.util.List;

public interface EmployeeService {

    List<Employee> findAllEmployees();

    Employee findEmployeeById(Integer id);

    List<Employee> findEmployeesByName(String name);

    Employee saveEmployee(Employee employee);

    Employee updateEmployee(Employee employee);

    void deleteEmployee(Integer id);

    List<Employee> findActiveEmployees();

    List<Employee> findEmployeesByDepartment(String department);

    Integer getEmployeeCount();

    Integer getActiveEmployeeCount();
}
