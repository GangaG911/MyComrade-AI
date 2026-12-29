
package com.mycomrade.mycomrade.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
public class AIService {

    private final RestClient restClient;

    public AIService() {

        String apiKey = System.getenv("OPENROUTER_API_KEY");

        if (apiKey == null || apiKey.isBlank()) {
            throw new IllegalStateException(
                    "OPENROUTER_API_KEY environment variable is missing."
            );
        }

        this.restClient = RestClient.builder()
                .baseUrl("https://openrouter.ai/api/v1")
                .defaultHeader(
                        "Authorization",
                        "Bearer " + apiKey
                )
                .defaultHeader(
                        "Content-Type",
                        "application/json"
                )
                .defaultHeader(
                        "HTTP-Referer",
                        "http://localhost:5173"
                )
                .defaultHeader(
                        "X-Title",
                        "MyComrade AI"
                )
                .build();
    }

    public String chat(List<Map<String, String>> messages) {

        Map<String, Object> request = Map.of(
                "model", "openrouter/free",
                "messages", messages
        );

        Map<?, ?> response = restClient.post()
                .uri("/chat/completions")
                .body(request)
                .retrieve()
                .body(Map.class);

        if (response == null || response.get("choices") == null) {
            throw new RuntimeException(
                    "No response received from OpenRouter."
            );
        }

        List<?> choices = (List<?>) response.get("choices");

        if (choices.isEmpty()) {
            throw new RuntimeException(
                    "OpenRouter returned no AI response."
            );
        }

        Map<?, ?> choice = (Map<?, ?>) choices.get(0);
        Map<?, ?> assistantMessage =
                (Map<?, ?>) choice.get("message");

        if (assistantMessage == null ||
                assistantMessage.get("content") == null) {
            throw new RuntimeException(
                    "AI response content is empty."
            );
        }

        return assistantMessage.get("content").toString();
    }
}
