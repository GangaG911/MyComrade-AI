
package com.mycomrade.mycomrade.repository;

import com.mycomrade.mycomrade.entity.ChatMessage;
import com.mycomrade.mycomrade.entity.ChatConversation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChatMessageRepository
        extends JpaRepository<ChatMessage, Long> {

    List<ChatMessage> findByConversationOrderByCreatedAtAsc(
            ChatConversation conversation
    );
}
