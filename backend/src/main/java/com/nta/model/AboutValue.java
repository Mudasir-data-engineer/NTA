package com.nta.model;

import jakarta.persistence.*;

@Entity
@Table(name = "about_values")
public class AboutValue {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "icon_key") // map DB column icon_name → icon_key
    private String icon_key;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    public AboutValue() {}

    public Long getId() {
        return id;
    }

    public String getIcon_key() {
        return icon_key;
    }

    public void setIcon_key(String icon_key) {
        this.icon_key = icon_key;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
