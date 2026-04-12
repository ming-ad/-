package com.learning.service.impl;

import com.learning.entity.Course;
import com.learning.repository.CourseRepository;
import com.learning.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service("courseService")
@Transactional
public class CourseServiceImpl implements CourseService {

    @Autowired
    private CourseRepository courseRepository;

    @Override
    public List<Course> findAllCourses() {
        return courseRepository.findAll();
    }

    @Override
    public Course findCourseById(Integer id) {
        return courseRepository.findById(id).orElse(null);
    }

    @Override
    public List<Course> findCoursesByName(String name) {
        return courseRepository.findByNameContaining(name);
    }

    @Override
    public Course saveCourse(Course course) {
        return courseRepository.save(course);
    }

    @Override
    public Course updateCourse(Course course) {
        return courseRepository.save(course);
    }

    @Override
    public void deleteCourse(Integer id) {
        courseRepository.deleteById(id);
    }

    @Override
    public List<Course> findCoursesByCategory(String category) {
        return courseRepository.findByCategory(category);
    }

    @Override
    public List<Course> findCoursesByDifficulty(String difficulty) {
        return courseRepository.findByDifficulty(difficulty);
    }

    @Override
    public Integer getCourseCount() {
        return Math.toIntExact(courseRepository.count());
    }
}
