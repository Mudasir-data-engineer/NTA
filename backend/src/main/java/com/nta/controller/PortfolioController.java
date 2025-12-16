package com.nta.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;
import java.util.stream.Collectors;
import com.nta.model.ProjectEntity;
import com.nta.repository.ProjectRepository;

@RestController
@RequestMapping("/api/portfolio")
@CrossOrigin(origins = "*")
public class PortfolioController {

    @Autowired
    private ProjectRepository projectRepository;

    @GetMapping
    public List<ProjectDTO> getAllProjects() {
        List<ProjectEntity> projects = projectRepository.findAll();

        return projects.stream().map(p -> {
            ProjectDTO dto = new ProjectDTO();
            dto.setId(p.getId().toString());
            dto.setTitle(p.getTitle());
            dto.setClient(p.getClient());
            dto.setDescription(p.getDescription());
            return dto;
        }).collect(Collectors.toList());
    }

    // DTO class
    public static class ProjectDTO {
        private String id;
        private String title;
        private String client;
        private String description;

        public String getId() { return id; }
        public void setId(String id) { this.id = id; }

        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }

        public String getClient() { return client; }
        public void setClient(String client) { this.client = client; }

        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
    }
}
