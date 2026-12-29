
import { useState } from "react";
import Chat from "./Chat";
import MoodTracker from "./MoodTracker";
import Journal from "./Journal";
import Relax from "./Relax";

function Dashboard({ userName = "Friend", userEmail, onLogout }) {
    const [selectedMood, setSelectedMood] = useState("");
    const [activeFeature, setActiveFeature] = useState(null);

    const moods = ["😊 Happy", "😌 Calm", "😔 Sad", "😰 Anxious", "😡 Angry"];

    const features = [
        { id: "chat", icon: "💬", title: "AI Companion", description: "Talk freely. I'm here to listen." },
        { id: "mood", icon: "💗", title: "Mood Tracker", description: "Understand your emotions." },
        { id: "journal", icon: "📖", title: "My Journal", description: "Put your thoughts into words." },
        { id: "relax", icon: "🌿", title: "Relax & Breathe", description: "Slow down and find a moment of calm." }
    ];

    if (activeFeature?.id === "chat") {
        return (
            <Chat
                userName={userName}
                userEmail={userEmail}
                onBack={() => setActiveFeature(null)}
            />
        );
    }

    if (activeFeature?.id === "mood") {
        return <MoodTracker onBack={() => setActiveFeature(null)} />;
    }
    if (activeFeature?.id === "journal") {
        return (
            <Journal
                userEmail={userEmail}
                onBack={() => setActiveFeature(null)}
            />
        );
    }

    if (activeFeature?.id === "relax") {
        return <Relax onBack={() => setActiveFeature(null)} />;
    }

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <div className="dashboard-brand"><span>♡</span> MyComrade</div>
                <div className="dashboard-header-right">
                    <span className="user-label">Hello, {userName}</span>
                    <button className="logout-button" onClick={onLogout}>Log out ↗</button>
                </div>
            </header>

            <main className="dashboard-main">
                <section className="welcome-banner">
                    <div>
                        <p className="dashboard-eyebrow">YOUR SAFE SPACE</p>
                        <h1>Hello, {userName}! <span>♡</span></h1>
                        <p className="welcome-description">
                            Take a deep breath. You're here, and that's a good start. How are you feeling today?
                        </p>
                    </div>
                    <div className="welcome-decoration">🌱</div>
                </section>

                <section className="mood-section">
                    <h2>How's your heart today?</h2>
                    <p>Take a moment to check in with yourself.</p>
                    <div className="mood-options">
                        {moods.map((mood) => (
                            <button
                                type="button"
                                key={mood}
                                aria-pressed={selectedMood === mood}
                                className={selectedMood === mood ? "mood-chip selected" : "mood-chip"}
                                onClick={() => setSelectedMood(mood)}
                            >
                                {mood}
                            </button>
                        ))}
                    </div>
                    {selectedMood && <p className="mood-feedback">You selected {selectedMood}. Your feelings matter. 💚</p>}
                </section>

                <section className="features-section">
                    <div className="section-heading">
                        <div>
                            <h2>Your little corner</h2>
                            <p>Choose what you need in this moment.</p>
                        </div>
                    </div>
                    <div className="feature-grid">
                        {features.map((feature) => (
                            <button
                                type="button"
                                key={feature.id}
                                className="feature-card"
                                onClick={() => setActiveFeature(feature)}
                            >
                                <span className="feature-icon">{feature.icon}</span>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                                <span className="feature-arrow">Explore →</span>
                            </button>
                        ))}
                    </div>
                </section>

                <section className="daily-reminder">
                    <span>☀️</span>
                    <div>
                        <h3>A little reminder</h3>
                        <p>You don't have to be perfect every day. Just be kind to yourself.</p>
                    </div>
                </section>
            </main>

            <footer className="dashboard-footer">Made with care ♡ MyComrade AI</footer>
        </div>
    );
}

export default Dashboard;
