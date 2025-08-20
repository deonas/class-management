package com.classmanagement.controller;

import com.classmanagement.model.Subject;
import com.classmanagement.repository.SubjectRepository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/subjects")
public class SubjectController extends BaseCrudController<Subject, Long> {
    private final SubjectRepository repo;
    public SubjectController(SubjectRepository repo) { this.repo = repo; }
    @Override protected JpaRepository<Subject, Long> getRepository() { return repo; }
}
