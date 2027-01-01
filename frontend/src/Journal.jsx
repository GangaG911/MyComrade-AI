
import { useEffect, useState } from "react";

function Journal({ userEmail, onBack }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const today = new Date();

    const formattedDate = today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    const API_URL = "https://mycomrade-ai-1.onrender.com/api/journals";

    function formatDate(date) {
        if (!date) return "";
        return new Date(date).toLocaleString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    async function loadEntries() {
        if (!userEmail) {
            setError("Please log in again to access your journal.");
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                `${API_URL}?email=${encodeURIComponent(userEmail)}`
            );

            if (!response.ok) {
                throw new Error("Unable to load your journal.");
            }

            const data = await response.json();
            setEntries(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadEntries();
    }, [userEmail]);

    function resetForm() {
        setTitle("");
        setContent("");
        setEditingId(null);
    }

    async function handleSave() {
        if (!title.trim() || !content.trim() || saving) return;

        try {
            setSaving(true);
            setError("");

            const isEditing = editingId !== null;

            const url = isEditing
                ? `${API_URL}/${editingId}?email=${encodeURIComponent(userEmail)}`
                : `${API_URL}?email=${encodeURIComponent(userEmail)}`;

            const response = await fetch(url, {
                method: isEditing ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: title.trim(),
                    content: content.trim()
                })
            });

            if (!response.ok) {
                throw new Error("Unable to save your journal entry.");
            }

            resetForm();
            await loadEntries();
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    }

    function handleEdit(entry) {
        setEditingId(entry.id);
        setTitle(entry.title);
        setContent(entry.content);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    async function handleDelete(id) {
        if (!window.confirm("Are you sure you want to delete this memory?")) {
            return;
        }

        try {
            setError("");

            const response = await fetch(
                `${API_URL}/${id}?email=${encodeURIComponent(userEmail)}`,
                { method: "DELETE" }
            );

            if (!response.ok) {
                throw new Error("Unable to delete this memory.");
            }

            if (editingId === id) {
                resetForm();
            }

            await loadEntries();
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className="dashboard journal-page">
            <header className="dashboard-header">
                <div className="dashboard-brand">
                    <span>♡</span> MyComrade
                </div>

                <button className="back-button" onClick={onBack}>
                    ← Dashboard
                </button>
            </header>

            <main className="dashboard-main journal-main">

                <section className="journal-welcome">
                    <div className="journal-welcome-text">
                        <p className="dashboard-eyebrow">
                            YOUR PRIVATE LITTLE CORNER
                        </p>

                        <h1>My Little Diary <span>♡</span></h1>

                        <p>
                            Some days are stories, some are lessons,
                            and some are just feelings. Every page matters.
                        </p>

                        <div className="journal-date">
                            <span>☀</span> {formattedDate}
                        </div>
                    </div>

                    <div className="journal-welcome-decoration">
                        <span className="journal-book">📖</span>
                        <span className="journal-flower">🌼</span>
                    </div>
                </section>

                <section className="diary-writing-section">
                    <div className="diary-section-heading">
                        <div>
                            <span className="diary-label">
                                {editingId !== null
                                    ? "EDIT YOUR MEMORY"
                                    : "TODAY'S PAGE"}
                            </span>

                            <h2>
                                {editingId !== null
                                    ? "Revisit your thoughts"
                                    : "A moment with yourself"}
                            </h2>
                        </div>

                        <span className="diary-heading-icon">✍️</span>
                    </div>

                    <div className="diary-paper">
                        <div className="diary-paper-date">
                            {formattedDate}
                        </div>

                        <div className="diary-paper-title">
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Give today's story a title..."
                                maxLength={100}
                                aria-label="Diary title"
                            />
                        </div>

                        <div className="diary-greeting">
                            Dear Diary,
                        </div>

                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder={"Today, I feel like...\n\nSomething I want to remember...\n\nSomething I wish I could say..."}
                            rows={9}
                            aria-label="Diary entry"
                        />

                        <div className="diary-paper-footer">
                            <span>Write freely. This page is yours. ♡</span>
                            <span>{content.length} characters</span>
                        </div>
                    </div>

                    <div className="journal-actions">
                        <button
                            className="diary-save-button"
                            onClick={handleSave}
                            disabled={!title.trim() || !content.trim() || saving}
                        >
                            {saving
                                ? "Saving..."
                                : editingId !== null
                                    ? "Update my page"
                                    : "Save this memory"}
                            <span>♡</span>
                        </button>

                        {editingId !== null && (
                            <button
                                className="diary-cancel-button"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </section>

                {error && (
                    <p className="message error" role="alert">
                        {error}
                    </p>
                )}

                <section className="journal-history">
                    <div className="diary-memories-heading">
                        <div>
                            <span className="diary-label">
                                LITTLE PIECES OF YOU
                            </span>

                            <h2>Your Diary Memories</h2>

                            <p>
                                {entries.length === 0
                                    ? "Your story is waiting for its first page."
                                    : `${entries.length} ${entries.length === 1
                                        ? "beautiful memory"
                                        : "memories"} saved here.`}
                            </p>
                        </div>

                        <span className="memories-icon">📚</span>
                    </div>

                    {loading ? (
                        <div className="empty-journal">
                            <span>📖</span>
                            <h3>Opening your diary...</h3>
                        </div>
                    ) : entries.length === 0 ? (
                        <div className="empty-journal">
                            <span>🌱</span>
                            <h3>A new story begins with you.</h3>
                            <p>
                                Write your first diary page above.
                                Your memories will find a home here.
                            </p>
                        </div>
                    ) : (
                        <div className="journal-list">
                            {entries.map((entry, index) => (
                                <article
                                    className="diary-memory-card"
                                    key={entry.id}
                                >
                                    <div className="memory-number">
                                        {String(entries.length - index).padStart(2, "0")}
                                    </div>

                                    <div className="memory-content">
                                        <small>
                                            {formatDate(entry.createdAt)}
                                        </small>

                                        <h3>{entry.title}</h3>

                                        <p>{entry.content}</p>

                                        <div className="journal-card-actions">
                                            <button
                                                onClick={() => handleEdit(entry)}
                                            >
                                                ✏️ Edit page
                                            </button>

                                            <button
                                                onClick={() => handleDelete(entry.id)}
                                            >
                                                🗑️ Delete
                                            </button>
                                        </div>
                                    </div>

                                    <span className="memory-heart">♡</span>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </main>

            <footer className="dashboard-footer">
                Every page holds a piece of your story. ♡ MyComrade AI
            </footer>
        </div>
    );
}

export default Journal;
