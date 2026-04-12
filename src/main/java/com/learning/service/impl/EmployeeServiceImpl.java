package com.learning.service.impl;

import com.learning.entity.Employee;
import com.learning.repository.EmployeeRepository;
import com.learning.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service("employeeService")
@Transactional
public class EmployeeServiceImpl implements EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Override
    public List<Employee> findAllEmployees() {
        return employeeRepository.findAll();
    }

    @Override
    public Employee findEmployeeById(Integer id) {
        return employeeRepository.findById(id).orElse(null);
    }

    @Override
    public List<Employee> findEmployeesByName(String name) {
        return employeeRepository.findByNameContaining(name);
    }

    @Override
    public Employee saveEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    @Override
    public Employee updateEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    @Override
    public void deleteEmployee(Integer id) {
        employeeRepository.deleteById(id);
    }

    @Override
    public List<Employee> findActiveEmployees() {
        return employeeRepository.findByActiveTrue();
    }

    @Override
    public List<Employee> findEmployeesByDepartment(String department) {
        return employeeRepository.findByDepartment(department);
    }

    @Override
    public Integer getEmployeeCount() {
        return Math.toIntExact(employeeRepository.count());
    }

    @Override
    public Integer getActiveEmployeeCount() {
        return employeeRepository.findByActiveTrue().size();
    }
}
