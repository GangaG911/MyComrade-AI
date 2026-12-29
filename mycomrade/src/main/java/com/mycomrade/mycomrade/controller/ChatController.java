
package com.mycomrade.mycomrade.controller;

import com.mycomrade.mycomrade.entity.ChatConversation;
import com.mycomrade.mycomrade.entity.ChatMessage;
import com.mycomrade.mycomrade.service.ChatService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "http://localhost:5173")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    // Create a new conversation
    @PostMapping("/conversations")
    public ResponseEntity<ChatConversation> createConversation(
            @RequestParam String email) {

        return ResponseEntity.ok(
                chatService.createConversation(email)
        );
    }

    // Get all conversations
    @GetMapping("/conversations")
    public ResponseEntity<List<ChatConversation>> getConversations(
            @RequestParam String email) {

        return ResponseEntity.ok(
                chatService.getConversations(email)
        );
    }

    // Get messages from a conversation
    @GetMapping("/conversations/{id}/messages")
    public ResponseEntity<List<ChatMessage>> getMessages(
            @RequestParam String email,
            @PathVariable Long id) {

        return ResponseEntity.ok(
                chatService.getMessages(email, id)
        );
    }

    // Send a message and receive AI response
    @PostMapping("/conversations/{id}/messages")
    public ResponseEntity<Map<String, String>> sendMessage(
            @RequestParam String email,
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        return ResponseEntity.ok(
                chatService.sendMessage(
                        email,
                        id,
                        request.get("content")
                )
        );
    }

    // Delete a conversation and its messages
    @DeleteMapping("/conversations/{id}")
    public ResponseEntity<Void> deleteConversation(
            @RequestParam String email,
            @PathVariable Long id) {

        chatService.deleteConversation(email, id);

        return ResponseEntity.noContent().build();
    }
}
