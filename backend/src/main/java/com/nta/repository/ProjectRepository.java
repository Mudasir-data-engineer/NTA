package com.nta.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.nta.model.ProjectEntity;

public interface ProjectRepository extends JpaRepository<ProjectEntity, Long> {
}
