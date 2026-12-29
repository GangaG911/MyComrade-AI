
package com.mycomrade.mycomrade.repository;

import com.mycomrade.mycomrade.entity.ChatConversation;
import com.mycomrade.mycomrade.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ChatConversationRepository
        extends JpaRepository<ChatConversation, Long> {

    List<ChatConversation> findByUserOrderByUpdatedAtDesc(User user);

    Optional<ChatConversation> findByIdAndUser(Long id, User user);
}
