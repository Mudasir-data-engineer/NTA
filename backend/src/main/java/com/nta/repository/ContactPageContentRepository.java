package com.nta.repository;

import com.nta.model.ContactPageContent;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ContactPageContentRepository extends JpaRepository<ContactPageContent, UUID> { }
