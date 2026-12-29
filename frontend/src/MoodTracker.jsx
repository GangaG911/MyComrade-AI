
import { useState } from "react";

function MoodTracker({ onBack }) {
    const [mood, setMood] = useState("");
    const [note, setNote] = useState("");

    const [entries, setEntries] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("mycomrade-moods") || "[]"
            );
        } catch {
            return [];
        }
    });

    const moods = [
        {
            label: "Happy",
            emoji: "😊",
            message: "That's wonderful! What's making you smile today?",
            placeholder: "Share what's making today special..."
        },
        {
            label: "Calm",
            emoji: "😌",
            message: "It's lovely to feel at peace. What's bringing you calm?",
            placeholder: "Write about your peaceful moments..."
        },
        {
            label: "Sad",
            emoji: "😔",
            message: "It's okay not to feel okay. You don't have to hide your feelings here.",
            placeholder: "Write whatever is on your heart. Take your time..."
        },
        {
            label: "Anxious",
            emoji: "😰",
            message: "Take a gentle breath. You don't have to figure everything out right now.",
            placeholder: "What's making you feel worried or overwhelmed?"
        },
        {
            label: "Angry",
            emoji: "😡",
            message: "Your feelings are valid. Let's give you some space to express them.",
            placeholder: "What's frustrating you right now?"
        },
        {
            label: "Tired",
            emoji: "😴",
            message: "You've made it through today. Remember, resting is productive too.",
            placeholder: "What's been taking your energy lately?"
        }
    ];

    const selectedMood = moods.find((item) => item.label === mood);

    function saveMood() {
        if (!mood) return;

        const newEntry = {
            id: Date.now(),
            mood,
            note: note.trim(),
            date: new Date().toLocaleString()
        };

        const updatedEntries = [newEntry, ...entries];

        setEntries(updatedEntries);

        localStorage.setItem(
            "mycomrade-moods",
            JSON.stringify(updatedEntries)
        );

        setMood("");
        setNote("");
    }

    return (
        <div className="dashboard mood-tracker-page">
            <header className="dashboard-header">
                <div className="dashboard-brand">
                    <span>♡</span> MyComrade
                </div>

                <button
                    className="back-button"
                    onClick={onBack}
                >
                    ← Dashboard
                </button>
            </header>

            <main className="dashboard-main">
                <section className="welcome-banner">
                    <div>
                        <p className="dashboard-eyebrow">
                            YOUR EMOTIONAL SPACE
                        </p>

                        <h1>Understand your feelings 💚</h1>

                        <p className="welcome-description">
                            Every emotion deserves to be acknowledged.
                            Take a moment for yourself.
                        </p>
                    </div>

                    <div className="welcome-decoration">🌿</div>
                </section>

                <section className="mood-section">
                    <h2>How are you feeling right now?</h2>
                    <p>Choose the emotion that best describes your moment.</p>

                    <div className="mood-options">
                        {moods.map((item) => (
                            <button
                                type="button"
                                key={item.label}
                                className={
                                    mood === item.label
                                        ? "mood-chip selected"
                                        : "mood-chip"
                                }
                                onClick={() => {
                                    setMood(item.label);
                                    setNote("");
                                }}
                            >
                                {item.emoji} {item.label}
                            </button>
                        ))}
                    </div>

                    {selectedMood && (
                        <div className="mood-note">
                            <div className="mood-note-heading">
                                <span className="mood-note-emoji">
                                    {selectedMood.emoji}
                                </span>

                                <div>
                                    <h3>
                                        You're feeling {selectedMood.label.toLowerCase()}
                                    </h3>
                                    <p>{selectedMood.message}</p>
                                </div>
                            </div>

                            <label htmlFor="mood-note-input">
                                Would you like to share more?
                            </label>

                            <textarea
                                id="mood-note-input"
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                placeholder={selectedMood.placeholder}
                                rows="4"
                            />

                            <button
                                type="button"
                                className="submit-button"
                                onClick={saveMood}
                            >
                                Save my mood 💚
                            </button>

                            <button
                                type="button"
                                className="mood-change-button"
                                onClick={() => {
                                    setMood("");
                                    setNote("");
                                }}
                            >
                                Choose another mood
                            </button>
                        </div>
                    )}
                </section>

                <section className="features-section">
                    <div className="section-heading">
                        <h2>Your mood history</h2>
                        <p>Your personal emotional check-ins.</p>
                    </div>

                    {entries.length === 0 ? (
                        <p className="empty-moods">
                            Your mood journey starts here. Choose how you're
                            feeling and save your first check-in. 🌱
                        </p>
                    ) : (
                        <div className="mood-history">
                            {entries.map((entry) => {
                                const selected = moods.find(
                                    (item) => item.label === entry.mood
                                );

                                return (
                                    <div
                                        className="mood-history-card"
                                        key={entry.id}
                                    >
                                        <span>
                                            {selected?.emoji || "💚"}
                                        </span>

                                        <div>
                                            <h3>{entry.mood}</h3>
                                            <p>
                                                {entry.note || "No note added."}
                                            </p>
                                            <small>{entry.date}</small>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default MoodTracker;
