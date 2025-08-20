package com.classmanagement.service;

import com.classmanagement.model.Enrollment;
import com.classmanagement.model.Student;
import com.classmanagement.model.Subject;
import com.classmanagement.model.Teacher;
import com.classmanagement.repository.EnrollmentRepository;
import com.classmanagement.repository.StudentRepository;
import com.classmanagement.repository.SubjectRepository;
import com.classmanagement.repository.TeacherRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class EnrollmentService {
    private final EnrollmentRepository enrollmentRepository;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;
    private final TeacherRepository teacherRepository;

    public EnrollmentService(EnrollmentRepository enrollmentRepository, StudentRepository studentRepository, SubjectRepository subjectRepository, TeacherRepository teacherRepository) {
        this.enrollmentRepository = enrollmentRepository;
        this.studentRepository = studentRepository;
        this.subjectRepository = subjectRepository;
        this.teacherRepository = teacherRepository;
    }

    @Transactional
    public Enrollment enroll(Long studentId, Long subjectId, Long teacherId) {
        var student = studentRepository.findById(studentId).orElseThrow();
        var subject = subjectRepository.findById(subjectId).orElseThrow();
        var teacher = teacherRepository.findById(teacherId).orElseThrow();
        var e = new Enrollment();
        e.setStudent(student);
        e.setSubject(subject);
        e.setTeacher(teacher);
        return enrollmentRepository.save(e);
    }
}
