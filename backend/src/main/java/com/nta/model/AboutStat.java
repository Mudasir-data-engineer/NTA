package com.nta.model;

import jakarta.persistence.*;

@Entity
@Table(name = "about_stats")
public class AboutStat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "icon_key") // map DB column icon_name → icon_key
    private String icon_key;

    private String value;
    private String label;

    public AboutStat() {}

    public Long getId() {
        return id;
    }

    public String getIcon_key() {
        return icon_key;
    }

    public void setIcon_key(String icon_key) {
        this.icon_key = icon_key;
    }

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }
}
