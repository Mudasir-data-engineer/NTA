package com.nta.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.nta.model.ServiceEntity;
import java.util.List;
import java.util.UUID;

public interface ServiceRepository extends JpaRepository<ServiceEntity, UUID> {

    // Simple fetch + sorted by ID (works with your current DB schema)
    List<ServiceEntity> findAllByOrderByIdAsc();
}
