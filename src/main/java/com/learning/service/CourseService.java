package com.learning.service;

import com.learning.entity.Course;

import java.util.List;

public interface CourseService {

    List<Course> findAllCourses();

    Course findCourseById(Integer id);

    List<Course> findCoursesByName(String name);

    Course saveCourse(Course course);

    Course updateCourse(Course course);

    void deleteCourse(Integer id);

    List<Course> findCoursesByCategory(String category);

    List<Course> findCoursesByDifficulty(String difficulty);

    Integer getCourseCount();
}
