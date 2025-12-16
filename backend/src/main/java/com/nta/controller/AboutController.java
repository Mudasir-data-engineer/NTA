package com.nta.controllers;

import com.nta.dto.AboutResponse;
import com.nta.model.AboutContent;
import com.nta.model.AboutStat;
import com.nta.model.AboutValue;
import com.nta.repository.AboutContentRepository;
import com.nta.repository.AboutStatsRepository;
import com.nta.repository.AboutValuesRepository;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin // allow frontend
@RequestMapping("/api/about")
public class AboutController {

    private final AboutStatsRepository statsRepo;
    private final AboutValuesRepository valuesRepo;
    private final AboutContentRepository contentRepo;

    public AboutController(
            AboutStatsRepository statsRepo,
            AboutValuesRepository valuesRepo,
            AboutContentRepository contentRepo
    ) {
        this.statsRepo = statsRepo;
        this.valuesRepo = valuesRepo;
        this.contentRepo = contentRepo;
    }

    // ✅ 1. FULL ABOUT PAGE DATA
    @GetMapping("")
    public AboutResponse getAboutPageData() {

        List<AboutStat> stats = statsRepo.findAll();
        List<AboutValue> values = valuesRepo.findAll();
        List<AboutContent> content = contentRepo.findAll();

        // Map story/mission fields to section_type + paragraph for frontend
        content.forEach(c -> {
            // Already handled in AboutContent @PostLoad if using that mapping
        });

        return new AboutResponse(stats, values, content);
    }

    // ✅ 2. INDIVIDUAL API — Stats only
    @GetMapping("/stats")
    public List<AboutStat> getStats() {
        return statsRepo.findAll();
    }

    // ✅ 3. INDIVIDUAL API — Values only
    @GetMapping("/values")
    public List<AboutValue> getValues() {
        return valuesRepo.findAll();
    }

    // ✅ 4. INDIVIDUAL API — Story & Mission content
    @GetMapping("/content")
    public List<AboutContent> getContent() {
        return contentRepo.findAll();
    }
}
