
package com.mycomrade.mycomrade.service;

import com.mycomrade.mycomrade.entity.ChatConversation;
import com.mycomrade.mycomrade.entity.ChatMessage;
import com.mycomrade.mycomrade.entity.User;
import com.mycomrade.mycomrade.repository.ChatConversationRepository;
import com.mycomrade.mycomrade.repository.ChatMessageRepository;
import com.mycomrade.mycomrade.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
public class ChatService {

    private final ChatConversationRepository conversationRepository;
    private final ChatMessageRepository messageRepository;
    private final UserRepository userRepository;
    private final AIService aiService;

    public ChatService(
            ChatConversationRepository conversationRepository,
            ChatMessageRepository messageRepository,
            UserRepository userRepository,
            AIService aiService) {

        this.conversationRepository = conversationRepository;
        this.messageRepository = messageRepository;
        this.userRepository = userRepository;
        this.aiService = aiService;
    }

    private User findUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Transactional
    public ChatConversation createConversation(String email) {
        User user = findUser(email);

        ChatConversation conversation = new ChatConversation();
        conversation.setTitle("New Conversation");
        conversation.setUser(user);

        return conversationRepository.save(conversation);
    }

    @Transactional(readOnly = true)
    public List<ChatConversation> getConversations(String email) {
        User user = findUser(email);

        return conversationRepository
                .findByUserOrderByUpdatedAtDesc(user);
    }

    @Transactional(readOnly = true)
    public List<ChatMessage> getMessages(String email, Long conversationId) {
        User user = findUser(email);

        ChatConversation conversation = conversationRepository
                .findByIdAndUser(conversationId, user)
                .orElseThrow(() -> new RuntimeException("Conversation not found"));

        return messageRepository
                .findByConversationOrderByCreatedAtAsc(conversation);
    }

    @Transactional
    public Map<String, String> sendMessage(
            String email,
            Long conversationId,
            String content) {

        User user = findUser(email);

        ChatConversation conversation = conversationRepository
                .findByIdAndUser(conversationId, user)
                .orElseThrow(() -> new RuntimeException("Conversation not found"));

        if (content == null || content.trim().isEmpty()) {
            throw new IllegalArgumentException("Message cannot be empty");
        }

        ChatMessage userMessage = new ChatMessage();
        userMessage.setRole("user");
        userMessage.setContent(content.trim());
        userMessage.setConversation(conversation);

        messageRepository.save(userMessage);

        List<ChatMessage> savedMessages =
                messageRepository.findByConversationOrderByCreatedAtAsc(conversation);

        List<Map<String, String>> history = savedMessages.stream()
                .map(message -> Map.of(
                        "role", message.getRole(),
                        "content", message.getContent()
                ))
                .toList();

        String reply = aiService.chat(history);

        ChatMessage aiMessage = new ChatMessage();
        aiMessage.setRole("assistant");
        aiMessage.setContent(reply);
        aiMessage.setConversation(conversation);

        messageRepository.save(aiMessage);

        if ("New Conversation".equals(conversation.getTitle())) {
            String title = content.trim();
            conversation.setTitle(
                    title.length() > 40
                            ? title.substring(0, 40) + "..."
                            : title
            );
        }

        conversationRepository.save(conversation);

        return Map.of("reply", reply);
    }

    @Transactional
    public void deleteConversation(String email, Long conversationId) {
        User user = findUser(email);

        ChatConversation conversation = conversationRepository
                .findByIdAndUser(conversationId, user)
                .orElseThrow(() -> new RuntimeException("Conversation not found"));

        conversationRepository.delete(conversation);
    }
}
