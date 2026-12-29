
package com.mycomrade.mycomrade.service;

import com.mycomrade.mycomrade.entity.Journal;
import com.mycomrade.mycomrade.entity.User;
import com.mycomrade.mycomrade.repository.JournalRepository;
import com.mycomrade.mycomrade.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class JournalService {

    private final JournalRepository journalRepository;
    private final UserRepository userRepository;

    public JournalService(
            JournalRepository journalRepository,
            UserRepository userRepository) {
        this.journalRepository = journalRepository;
        this.userRepository = userRepository;
    }

    private User findUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Transactional
    public Journal saveJournal(String email, Journal journal) {
        User user = findUser(email);
        journal.setId(null);
        journal.setUser(user);
        return journalRepository.save(journal);
    }

    @Transactional(readOnly = true)
    public List<Journal> getJournals(String email) {
        User user = findUser(email);
        return journalRepository.findByUserOrderByCreatedAtDesc(user);
    }

    @Transactional
    public Journal updateJournal(String email, Long id, Journal updatedJournal) {
        User user = findUser(email);

        Journal journal = journalRepository.findById(id)
                .filter(existing -> existing.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new RuntimeException("Journal entry not found"));

        journal.setTitle(updatedJournal.getTitle());
        journal.setContent(updatedJournal.getContent());

        return journalRepository.save(journal);
    }

    @Transactional
    public void deleteJournal(String email, Long id) {
        User user = findUser(email);

        Journal journal = journalRepository.findById(id)
                .filter(existing -> existing.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new RuntimeException("Journal entry not found"));

        journalRepository.delete(journal);
    }
}
