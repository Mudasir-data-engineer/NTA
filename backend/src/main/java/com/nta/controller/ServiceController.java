package com.nta.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;
import java.util.Arrays;
import java.util.stream.Collectors;
import com.nta.model.ServiceEntity;
import com.nta.repository.ServiceRepository;
import com.fasterxml.jackson.databind.ObjectMapper;

@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "*")
public class ServiceController {

    @Autowired
    private ServiceRepository serviceRepository;

    @Autowired
    private ObjectMapper objectMapper;

    @GetMapping
    public List<ServiceDTO> getAllServices() {
        List<ServiceEntity> services = serviceRepository.findAll();

        return services.stream().map(service -> {
            ServiceDTO dto = new ServiceDTO();
            dto.setId(service.getId().toString());
            dto.setTitle(service.getTitle());
            dto.setDescription(service.getDescription());
            dto.setIcon(service.getIconKey());

            // Updated features parsing to avoid JSON.parse errors in frontend
            try {
                String raw = service.getFeatures();
                if (raw != null && raw.startsWith("[") && raw.endsWith("]")) {
                    dto.setFeatures(Arrays.asList(objectMapper.readValue(raw, String[].class)));
                } else {
                    dto.setFeatures(List.of());
                }
            } catch (Exception e) {
                dto.setFeatures(List.of());
            }

            return dto;
        }).collect(Collectors.toList());
    }

    @GetMapping("/test")
    public List<ServiceDTO> testServices() {
        return serviceRepository.findAll().stream().map(s -> {
            ServiceDTO dto = new ServiceDTO();
            dto.setId(s.getId().toString());
            dto.setTitle(s.getTitle());
            dto.setDescription(s.getDescription());
            dto.setIcon(s.getIconKey());
            dto.setFeatures(List.of());
            return dto;
        }).collect(Collectors.toList());
    }

    public static class ServiceDTO {
        private String id;
        private String title;
        private String description;
        private String icon;
        private List<String> features;

        public String getId() { return id; }
        public void setId(String id) { this.id = id; }
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        public String getIcon() { return icon; }
        public void setIcon(String icon) { this.icon = icon; }
        public List<String> getFeatures() { return features; }
        public void setFeatures(List<String> features) { this.features = features; }
    }
}
