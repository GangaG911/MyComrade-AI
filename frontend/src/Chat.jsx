
import { useEffect, useState } from "react";

const API = "https://mycomrade-ai-1.onrender.com/api/chat";

function Chat({ userName = "Friend", userEmail, onBack }) {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [conversations, setConversations] = useState([]);
    const [activeConversation, setActiveConversation] = useState(null);

    const [loading, setLoading] = useState(false);
    const [historyLoading, setHistoryLoading] = useState(true);
    const [error, setError] = useState("");

    const greeting = `Hey ${userName}! 💚 I'm happy you're here. How are you feeling today? You can share anything that's on your mind.`;

    // Load previous conversations
    const loadConversations = async () => {
        if (!userEmail) return;

        try {
            const response = await fetch(
                `${API}/conversations?email=${encodeURIComponent(userEmail)}`
            );

            if (!response.ok) {
                throw new Error(`History request failed: ${response.status}`);
            }

            const data = await response.json();
            setConversations(data);
        } catch (err) {
            console.error("History error:", err);
            setError("Unable to load your chat history.");
        } finally {
            setHistoryLoading(false);
        }
    };

    useEffect(() => {
        if (!userEmail) {
            setError("User email is missing. Please log in again.");
            setHistoryLoading(false);
            return;
        }

        loadConversations();
    }, [userEmail]);

    // Start new chat
    const startNewChat = () => {
        setActiveConversation(null);
        setMessages([]);
        setMessage("");
        setError("");
    };

    // Open previous conversation
    const openConversation = async (conversation) => {
        if (loading) return;

        setActiveConversation(conversation);
        setMessages([]);
        setError("");
        setHistoryLoading(true);

        try {
            const response = await fetch(
                `${API}/conversations/${conversation.id}/messages?email=${encodeURIComponent(userEmail)}`
            );

            if (!response.ok) {
                throw new Error(`Unable to open chat: ${response.status}`);
            }

            const data = await response.json();

            setMessages(
                data.map((item) => ({
                    id: item.id,
                    role: item.role,
                    content: item.content
                }))
            );
        } catch (err) {
            console.error("Open conversation error:", err);
            setError("Unable to open this conversation.");
        } finally {
            setHistoryLoading(false);
        }
    };

    // Delete conversation
    const deleteConversation = async (conversationId) => {
        if (loading) return;

        const confirmed = window.confirm(
            "Are you sure you want to delete this conversation?"
        );

        if (!confirmed) return;

        try {
            const response = await fetch(
                `${API}/conversations/${conversationId}?email=${encodeURIComponent(userEmail)}`,
                { method: "DELETE" }
            );

            if (!response.ok) {
                throw new Error(`Delete failed: ${response.status}`);
            }

            setConversations((previous) =>
                previous.filter((item) => item.id !== conversationId)
            );

            if (activeConversation?.id === conversationId) {
                startNewChat();
            }
        } catch (err) {
            console.error("Delete error:", err);
            setError("Unable to delete conversation.");
        }
    };

    // Send message
    const handleSend = async (event) => {
        event.preventDefault();

        const userMessage = message.trim();

        if (!userMessage || loading) return;

        if (!userEmail) {
            setError("User email is missing. Please log in again.");
            console.error("Chat.jsx userEmail:", userEmail);
            return;
        }

        setError("");
        setMessage("");
        setLoading(true);

        const temporaryId = `temp-${Date.now()}`;

        setMessages((previous) => [
            ...previous,
            {
                id: temporaryId,
                role: "user",
                content: userMessage
            }
        ]);

        try {
            let conversationId = activeConversation?.id;

            // Create a new conversation if needed
            if (!conversationId) {
                const createResponse = await fetch(
                    `${API}/conversations?email=${encodeURIComponent(userEmail)}`,
                    { method: "POST" }
                );

                if (!createResponse.ok) {
                    throw new Error(
                        `Conversation creation failed: ${createResponse.status}`
                    );
                }

                const conversation = await createResponse.json();

                if (!conversation.id) {
                    throw new Error("Conversation ID was not returned.");
                }

                conversationId = conversation.id;
                setActiveConversation(conversation);
            }

            // Send message to backend and Ollama
            const response = await fetch(
                `${API}/conversations/${conversationId}/messages?email=${encodeURIComponent(userEmail)}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        content: userMessage
                    })
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(
                    `AI request failed (${response.status}): ${errorText}`
                );
            }

            const data = await response.json();

            setMessages((previous) => [
                ...previous,
                {
                    id: `ai-${Date.now()}`,
                    role: "assistant",
                    content:
                        data.reply ||
                        "I'm here with you. Could you tell me more?"
                }
            ]);

            await loadConversations();

        } catch (err) {
            console.error("Chat sending error:", err);

            setError(
                err.message ||
                "I'm having trouble connecting right now. Please try again. 💚"
            );

            setMessages((previous) =>
                previous.filter((item) => item.id !== temporaryId)
            );

            setMessage(userMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="chat-page">

            <header className="chat-header">
                <button
                    type="button"
                    className="chat-back-button"
                    onClick={onBack}
                >
                    <span>←</span> Back
                </button>

                <div className="chat-brand">
                    <span className="chat-avatar">♡</span>
                    <div>
                        <h2>MyComrade</h2>
                        <p>Your AI companion</p>
                    </div>
                </div>

                <div className="chat-online">
                    <span className="online-dot"></span>
                    Here for you
                </div>
            </header>

            <main className="chat-container">

                <aside className="chat-history-panel">

                    <div className="chat-history-heading">
                        <h3>Your conversations</h3>

                        <button
                            type="button"
                            onClick={startNewChat}
                            className="chat-new-button"
                        >
                            + New chat
                        </button>
                    </div>

                    {historyLoading && conversations.length === 0 ? (
                        <p className="chat-history-empty">
                            Loading history...
                        </p>
                    ) : conversations.length === 0 ? (
                        <p className="chat-history-empty">
                            Your previous conversations will appear here.
                        </p>
                    ) : (
                        <div className="chat-history-list">
                            {conversations.map((conversation) => (
                                <div
                                    key={conversation.id}
                                    className={`chat-history-item ${
                                        activeConversation?.id === conversation.id
                                            ? "active"
                                            : ""
                                    }`}
                                >
                                    <button
                                        type="button"
                                        className="chat-history-title"
                                        onClick={() =>
                                            openConversation(conversation)
                                        }
                                        disabled={loading}
                                    >
                                        <span>♡</span>
                                        {conversation.title || "New Conversation"}
                                    </button>

                                    <button
                                        type="button"
                                        className="chat-delete-button"
                                        title="Delete conversation"
                                        onClick={() =>
                                            deleteConversation(conversation.id)
                                        }
                                        disabled={loading}
                                    >
                                        🗑
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                </aside>

                <section className="chat-main-area">

                    <div className="chat-intro">
                        <span className="chat-intro-icon">🌿</span>
                        <h1>A space just for you.</h1>
                        <p>
                            No judgement. No pressure. Just a friendly space
                            to express yourself.
                        </p>
                    </div>

                    <div className="chat-messages">

                        {messages.length === 0 && !historyLoading && (
                            <div className="message-row ai">
                                <span className="chat-small-avatar">♡</span>
                                <div className="chat-bubble">
                                    {greeting}
                                </div>
                            </div>
                        )}

                        {messages.map((item) => (
                            <div
                                key={item.id}
                                className={`message-row ${
                                    item.role === "assistant" ? "ai" : "user"
                                }`}
                            >
                                {item.role === "assistant" && (
                                    <span className="chat-small-avatar">♡</span>
                                )}

                                <div className="chat-bubble">
                                    {item.content}
                                </div>
                            </div>
                        ))}

                        {loading && (
                            <div className="message-row ai">
                                <span className="chat-small-avatar">♡</span>
                                <div className="chat-bubble typing-indicator">
                                    MyComrade is thinking ...
                                </div>
                            </div>
                        )}

                    </div>

                    {error && (
                        <p className="chat-error-message">
                            {error}
                        </p>
                    )}

                    <form
                        className="chat-input-area"
                        onSubmit={handleSend}
                    >
                        <input
                            type="text"
                            placeholder="Share what's on your mind..."
                            value={message}
                            onChange={(event) => setMessage(event.target.value)}
                            disabled={loading}
                            aria-label="Your message"
                        />

                        <button
                            type="submit"
                            disabled={!message.trim() || loading}
                        >
                            {loading ? "Sending..." : "Send ↑"}
                        </button>
                    </form>

                    <p className="chat-privacy-note">
                        ♡ Take your time. This is your space.
                    </p>

                </section>

            </main>

            <footer className="chat-footer">
                MyComrade AI · A little kindness goes a long way ♡
            </footer>

        </div>
    );
}

export default Chat;
