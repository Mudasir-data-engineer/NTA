package com.nta.model;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "contact_page_content")
public class ContactPageContent {

    @Id
    @GeneratedValue
    private UUID id;

    private String heading;
    private String subheading;

    // getters & setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getHeading() { return heading; }
    public void setHeading(String heading) { this.heading = heading; }

    public String getSubheading() { return subheading; }
    public void setSubheading(String subheading) { this.subheading = subheading; }
}
