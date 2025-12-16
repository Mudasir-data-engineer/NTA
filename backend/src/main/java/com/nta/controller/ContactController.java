package com.nta.controller;

import com.nta.model.ContactMessage;
import com.nta.model.ContactPageContent;
import com.nta.services.ContactService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "*")
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    // GET static page text
    @GetMapping("/content")
    public ContactPageContent getPageContent() {
        return contactService.getPageContent();
    }

    // POST save user message
    @PostMapping("/submit")
public ContactMessage submitMessage(@RequestBody ContactMessage message) {
    // agar source null ya empty ho to default "contact_page" set karo
    if (message.getSource() == null || message.getSource().isEmpty()) {
        message.setSource("contact_page");
    }
    return contactService.saveMessage(message);
}


    // GET all messages (optional for admin panel)
    @GetMapping("/messages")
    public List<ContactMessage> getMessages() {
        return contactService.getAllMessages();
    }
}
