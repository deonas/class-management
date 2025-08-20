package com.classmanagement.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public abstract class BaseCrudController<T, ID> {

    protected abstract JpaRepository<T, ID> getRepository();

    @GetMapping
    public List<T> all() {
        return getRepository().findAll();
    }

    @PostMapping
    public T create(@RequestBody T entity) {
        return getRepository().save(entity);
    }

    @GetMapping("/{id}")
    public ResponseEntity<T> get(@PathVariable ID id) {
        return getRepository().findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<T> update(@PathVariable ID id, @RequestBody T entity) {
        if (!getRepository().existsById(id)) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(getRepository().save(entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable ID id) {
        if (!getRepository().existsById(id)) return ResponseEntity.notFound().build();
        getRepository().deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
