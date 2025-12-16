package com.nta.model;

import jakarta.persistence.*;

@Entity
@Table(name = "about_content")
public class AboutContent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "section_type")
    private String section_type;

    @Column(name = "paragraph", columnDefinition = "TEXT")
    private String paragraph;

    public AboutContent() {}

    public Long getId() {
        return id;
    }

    public String getSection_type() {
        return section_type;
    }

    public void setSection_type(String section_type) {
        this.section_type = section_type;
    }

    public String getParagraph() {
        return paragraph;
    }

    public void setParagraph(String paragraph) {
        this.paragraph = paragraph;
    }
}
