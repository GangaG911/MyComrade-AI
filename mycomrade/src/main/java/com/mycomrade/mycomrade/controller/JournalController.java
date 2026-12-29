
package com.mycomrade.mycomrade.controller;

import com.mycomrade.mycomrade.entity.Journal;
import com.mycomrade.mycomrade.service.JournalService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/journals")
@CrossOrigin(origins = "http://localhost:5173")
public class JournalController {

    private final JournalService journalService;

    public JournalController(JournalService journalService) {
        this.journalService = journalService;
    }

    @PostMapping
    public ResponseEntity<Journal> saveJournal(
            @RequestParam String email,
            @RequestBody Journal journal) {

        return ResponseEntity.ok(
                journalService.saveJournal(email, journal)
        );
    }

    @GetMapping
    public ResponseEntity<List<Journal>> getJournals(
            @RequestParam String email) {

        return ResponseEntity.ok(
                journalService.getJournals(email)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<Journal> updateJournal(
            @RequestParam String email,
            @PathVariable Long id,
            @RequestBody Journal journal) {

        return ResponseEntity.ok(
                journalService.updateJournal(email, id, journal)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJournal(
            @RequestParam String email,
            @PathVariable Long id) {

        journalService.deleteJournal(email, id);

        return ResponseEntity.noContent().build();
    }
}
