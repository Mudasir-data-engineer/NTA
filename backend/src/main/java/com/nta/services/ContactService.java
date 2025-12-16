package com.nta.services;

import com.nta.model.ContactMessage;
import com.nta.model.ContactPageContent;
import java.util.List;

public interface ContactService {
    ContactPageContent getPageContent();
    ContactMessage saveMessage(ContactMessage message);
    List<ContactMessage> getAllMessages();
}
