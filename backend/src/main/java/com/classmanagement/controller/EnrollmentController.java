package com.classmanagement.controller;

import com.classmanagement.model.Enrollment;
import com.classmanagement.repository.EnrollmentRepository;
import com.classmanagement.service.EnrollmentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {
    private final EnrollmentRepository repo;
    private final EnrollmentService service;

    public EnrollmentController(EnrollmentRepository repo, EnrollmentService service) {
        this.repo = repo; this.service = service;
    }

    @GetMapping
    public List<Enrollment> all() { return repo.findAll(); }

    @PostMapping
    public Enrollment create(@RequestParam Long studentId, @RequestParam Long subjectId, @RequestParam Long teacherId) {
        return service.enroll(studentId, subjectId, teacherId);
    }
}
