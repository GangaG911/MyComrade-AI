
package com.mycomrade.mycomrade.repository;

import com.mycomrade.mycomrade.entity.Journal;
import com.mycomrade.mycomrade.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JournalRepository extends JpaRepository<Journal, Long> {

    List<Journal> findByUserOrderByCreatedAtDesc(User user);
}
