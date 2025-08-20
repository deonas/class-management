package com.classmanagement.controller;

import com.classmanagement.model.Student;
import com.classmanagement.repository.StudentRepository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/students")
public class StudentController extends BaseCrudController<Student, Long> {
    private final StudentRepository repo;
    public StudentController(StudentRepository repo) { this.repo = repo; }
    @Override protected JpaRepository<Student, Long> getRepository() { return repo; }
}
