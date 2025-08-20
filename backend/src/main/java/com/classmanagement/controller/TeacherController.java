package com.classmanagement.controller;

import com.classmanagement.model.Teacher;
import com.classmanagement.repository.TeacherRepository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/teachers")
public class TeacherController extends BaseCrudController<Teacher, Long> {
    private final TeacherRepository repo;
    public TeacherController(TeacherRepository repo) { this.repo = repo; }
    @Override protected JpaRepository<Teacher, Long> getRepository() { return repo; }
}
