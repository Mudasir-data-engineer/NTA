package com.nta.services;

import com.nta.model.ContactMessage;
import com.nta.model.ContactPageContent;
import com.nta.repository.ContactMessageRepository;
import com.nta.repository.ContactPageContentRepository;

import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class ContactServiceImpl implements ContactService {

    private final ContactMessageRepository messageRepo;
    private final ContactPageContentRepository contentRepo;

    public ContactServiceImpl(ContactMessageRepository messageRepo,
                              ContactPageContentRepository contentRepo) {
        this.messageRepo = messageRepo;
        this.contentRepo = contentRepo;
    }

    @Override
    public ContactPageContent getPageContent() {
        return contentRepo.findAll().stream().findFirst().orElse(null);
    }

    @Override
    public ContactMessage saveMessage(ContactMessage message) {
        message.setCreatedAt(Instant.now());
        return messageRepo.save(message);
    }

    @Override
    public List<ContactMessage> getAllMessages() {
        return messageRepo.findAll();
    }
}
