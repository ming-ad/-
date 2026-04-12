package com.learning.controller;

import com.learning.entity.Course;
import com.learning.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "*")
public class CourseController {

    @Autowired
    private CourseService courseService;

    /**
     * 获取所有课程
     * @return 课程列表
     */
    @GetMapping("/list")
    public Map<String, Object> getAllCourses() {
        Map<String, Object> result = new HashMap<>();
        try {
            List<Course> courses = courseService.findAllCourses();
            result.put("code", 200);
            result.put("message", "获取课程列表成功");
            result.put("data", courses);
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "获取课程列表失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 根据ID获取课程详情
     * @param id 课程ID
     * @return 课程详情
     */
    @GetMapping("/{id}")
    public Map<String, Object> getCourseById(@PathVariable Integer id) {
        Map<String, Object> result = new HashMap<>();
        try {
            Course course = courseService.findCourseById(id);
            if (course != null) {
                result.put("code", 200);
                result.put("message", "获取课程详情成功");
                result.put("data", course);
            } else {
                result.put("code", 404);
                result.put("message", "课程不存在");
            }
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "获取课程详情失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 搜索课程
     * @param name 课程名称
     * @return 搜索结果
     */
    @GetMapping("/search")
    public Map<String, Object> searchCourses(@RequestParam String name) {
        Map<String, Object> result = new HashMap<>();
        try {
            List<Course> courses = courseService.findCoursesByName(name);
            result.put("code", 200);
            result.put("message", "搜索成功");
            result.put("data", courses);
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "搜索失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 添加课程
     * @param course 课程对象
     * @return 添加结果
     */
    @PostMapping("/add")
    public Map<String, Object> addCourse(@RequestBody Course course) {
        Map<String, Object> result = new HashMap<>();
        try {
            Course savedCourse = courseService.saveCourse(course);
            result.put("code", 200);
            result.put("message", "添加课程成功");
            result.put("data", savedCourse);
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "添加课程失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 更新课程
     * @param id 课程ID
     * @param course 课程对象
     * @return 更新结果
     */
    @PutMapping("/{id}")
    public Map<String, Object> updateCourse(@PathVariable Integer id, @RequestBody Course course) {
        Map<String, Object> result = new HashMap<>();
        try {
            course.setId(id);
            Course updatedCourse = courseService.updateCourse(course);
            result.put("code", 200);
            result.put("message", "更新课程成功");
            result.put("data", updatedCourse);
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "更新课程失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 删除课程
     * @param id 课程ID
     * @return 删除结果
     */
    @DeleteMapping("/{id}")
    public Map<String, Object> deleteCourse(@PathVariable Integer id) {
        Map<String, Object> result = new HashMap<>();
        try {
            courseService.deleteCourse(id);
            result.put("code", 200);
            result.put("message", "删除课程成功");
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "删除课程失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 获取课程统计数据
     * @return 统计数据
     */
    @GetMapping("/stats")
    public Map<String, Object> getCourseStats() {
        Map<String, Object> result = new HashMap<>();
        try {
            Integer totalCourses = courseService.getCourseCount();
            List<Course> allCourses = courseService.findAllCourses();

            double averageCompletionRate = 0.0;
            if (totalCourses > 0) {
                double totalCompletionRate = 0.0;
                for (Course course : allCourses) {
                    if (course.getCompletionRate() != null) {
                        totalCompletionRate += course.getCompletionRate();
                    }
                }
                averageCompletionRate = totalCompletionRate / totalCourses;
            }

            Map<String, Object> stats = new HashMap<>();
            stats.put("totalCourses", totalCourses);
            stats.put("averageCompletionRate", averageCompletionRate);

            result.put("code", 200);
            result.put("message", "获取课程统计数据成功");
            result.put("data", stats);
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "获取课程统计数据失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 根据分类获取课程
     * @param category 课程分类
     * @return 课程列表
     */
    @GetMapping("/category/{category}")
    public Map<String, Object> getCoursesByCategory(@PathVariable String category) {
        Map<String, Object> result = new HashMap<>();
        try {
            List<Course> courses = courseService.findCoursesByCategory(category);
            result.put("code", 200);
            result.put("message", "获取课程分类成功");
            result.put("data", courses);
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "获取课程分类失败");
            e.printStackTrace();
        }
        return result;
    }

    /**
     * 根据难度获取课程
     * @param difficulty 课程难度
     * @return 课程列表
     */
    @GetMapping("/difficulty/{difficulty}")
    public Map<String, Object> getCoursesByDifficulty(@PathVariable String difficulty) {
        Map<String, Object> result = new HashMap<>();
        try {
            List<Course> courses = courseService.findCoursesByDifficulty(difficulty);
            result.put("code", 200);
            result.put("message", "获取课程难度成功");
            result.put("data", courses);
        } catch (Exception e) {
            result.put("code", 500);
            result.put("message", "获取课程难度失败");
            e.printStackTrace();
        }
        return result;
    }
}
