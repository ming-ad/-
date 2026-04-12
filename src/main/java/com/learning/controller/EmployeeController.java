package com.learning.controller;

import com.learning.entity.Employee;
import com.learning.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;

    /**
     * 获取所有员工
     * @return 员工列表
     */
    @GetMapping("/list")
    public Map<String, Object> getAllEmployees() {
        Map<String, Object> result = new HashMap<>();
        try {
            List<Employee> employees = employeeService.findAllEmployees();
            result.put("code", 200);
            result.put("message", "获取员工列表成功");
            result.put("data", employees);
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "获取员工列表失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 根据ID获取员工详情
     * @param id 员工ID
     * @return 员工详情
     */
    @GetMapping("/{id}")
    public Map<String, Object> getEmployeeById(@PathVariable Integer id) {
        Map<String, Object> result = new HashMap<>();
        try {
            Employee employee = employeeService.findEmployeeById(id);
            if (employee != null) {
                result.put("code", 200);
                result.put("message", "获取员工详情成功");
                result.put("data", employee);
            } else {
                result.put("code", 404);
                result.put("message", "员工不存在");
            }
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "获取员工详情失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 搜索员工
     * @param name 员工姓名
     * @return 搜索结果
     */
    @GetMapping("/search")
    public Map<String, Object> searchEmployees(@RequestParam String name) {
        Map<String, Object> result = new HashMap<>();
        try {
            List<Employee> employees = employeeService.findEmployeesByName(name);
            result.put("code", 200);
            result.put("message", "搜索成功");
            result.put("data", employees);
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "搜索失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 添加员工
     * @param employee 员工对象
     * @return 添加结果
     */
    @PostMapping("/add")
    public Map<String, Object> addEmployee(@RequestBody Employee employee) {
        Map<String, Object> result = new HashMap<>();
        try {
            Employee savedEmployee = employeeService.saveEmployee(employee);
            result.put("code", 200);
            result.put("message", "添加员工成功");
            result.put("data", savedEmployee);
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "添加员工失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 更新员工
     * @param id 员工ID
     * @param employee 员工对象
     * @return 更新结果
     */
    @PutMapping("/{id}")
    public Map<String, Object> updateEmployee(@PathVariable Integer id, @RequestBody Employee employee) {
        Map<String, Object> result = new HashMap<>();
        try {
            employee.setId(id);
            Employee updatedEmployee = employeeService.updateEmployee(employee);
            result.put("code", 200);
            result.put("message", "更新员工成功");
            result.put("data", updatedEmployee);
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "更新员工失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 删除员工
     * @param id 员工ID
     * @return 删除结果
     */
    @DeleteMapping("/{id}")
    public Map<String, Object> deleteEmployee(@PathVariable Integer id) {
        Map<String, Object> result = new HashMap<>();
        try {
            employeeService.deleteEmployee(id);
            result.put("code", 200);
            result.put("message", "删除员工成功");
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "删除员工失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 获取员工学习排行榜
     * @return 排行榜数据
     */
    @GetMapping("/rankings")
    public Map<String, Object> getEmployeeRankings() {
        Map<String, Object> result = new HashMap<>();
        try {
            List<Employee> rankings = employeeService.findAllEmployees();
            rankings.sort((e1, e2) -> {
                if (e1.getLearningProgress() == null) return 1;
                if (e2.getLearningProgress() == null) return -1;
                return Double.compare(e2.getLearningProgress(), e1.getLearningProgress());
            });
            result.put("code", 200);
            result.put("message", "获取员工学习排行榜成功");
            result.put("data", rankings);
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "获取员工学习排行榜失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 获取部门统计数据
     * @return 部门统计数据
     */
    @GetMapping("/department-stats")
    public Map<String, Object> getDepartmentStats() {
        Map<String, Object> result = new HashMap<>();
        try {
            List<Employee> employees = employeeService.findAllEmployees();
            Map<String, Integer> departmentStats = new HashMap<>();
            for (Employee employee : employees) {
                String department = employee.getDepartment();
                if (department != null) {
                    departmentStats.put(department, departmentStats.getOrDefault(department, 0) + 1);
                }
            }
            result.put("code", 200);
            result.put("message", "获取部门统计数据成功");
            result.put("data", departmentStats);
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "获取部门统计数据失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 获取员工统计数据
     * @return 统计数据
     */
    @GetMapping("/stats")
    public Map<String, Object> getEmployeeStats() {
        Map<String, Object> result = new HashMap<>();
        try {
            Integer totalEmployees = employeeService.getEmployeeCount();
            Integer activeEmployees = employeeService.getActiveEmployeeCount();
            Map<String, Object> stats = new HashMap<>();
            stats.put("totalEmployees", totalEmployees);
            stats.put("activeEmployees", activeEmployees);
            stats.put("activeRate", totalEmployees > 0 ? (double) activeEmployees / totalEmployees : 0);
            result.put("code", 200);
            result.put("message", "获取员工统计数据成功");
            result.put("data", stats);
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "获取员工统计数据失败");
            e.printStackTrace();
        }
        return result;
    }
}
