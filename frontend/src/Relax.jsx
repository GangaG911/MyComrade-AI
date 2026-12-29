
import { useEffect, useState } from "react";

function Relax({ onBack }) {
    const [running, setRunning] = useState(false);
    const [phase, setPhase] = useState("Ready");
    const [seconds, setSeconds] = useState(0);
    const [phaseTime, setPhaseTime] = useState(4);

    useEffect(() => {
        if (!running) return;

        const timer = setInterval(() => {
            setSeconds((prev) => prev + 1);
            setPhaseTime((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [running]);

    useEffect(() => {
        if (!running || phaseTime > 0) return;

        if (phase === "Inhale") {
            setPhase("Hold");
            setPhaseTime(4);
        } else if (phase === "Hold") {
            setPhase("Exhale");
            setPhaseTime(6);
        } else if (phase === "Exhale") {
            setPhase("Inhale");
            setPhaseTime(4);
        }
    }, [running, phase, phaseTime]);

    function startExercise() {
        setPhase("Inhale");
        setPhaseTime(4);
        setSeconds(0);
        setRunning(true);
    }

    function pauseExercise() {
        setRunning(false);
    }

    function resetExercise() {
        setRunning(false);
        setPhase("Ready");
        setPhaseTime(4);
        setSeconds(0);
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return (
        <div className="dashboard relax-page">
            <header className="dashboard-header">
                <div className="dashboard-brand"><span>♡</span> MyComrade</div>
                <button className="back-button" onClick={onBack}>← Dashboard</button>
            </header>

            <main className="dashboard-main">
                <section className="welcome-banner">
                    <div>
                        <p className="dashboard-eyebrow">YOUR MOMENT OF PEACE</p>
                        <h1>Breathe. Relax. Reset. 🌿</h1>
                        <p className="welcome-description">
                            Let go of the rush. Take a few moments just for yourself.
                        </p>
                    </div>
                    <div className="welcome-decoration">🧘</div>
                </section>

                <section className="breathing-section">
                    <h2>Let's breathe together</h2>
                    <p>Follow the circle and breathe at your own comfortable pace.</p>

                    <div className={`breathing-circle ${running ? phase.toLowerCase() : ""}`}>
                        <div className="breathing-circle-inner">
                            <span>{phase}</span>
                            {running && <strong>{phaseTime}</strong>}
                            {!running && <small>Take a moment</small>}
                        </div>
                    </div>

                    <p className="breathing-instruction">
                        {!running
                            ? "Find a comfortable position and get ready."
                            : phase === "Inhale"
                                ? "Breathe in gently through your nose."
                                : phase === "Hold"
                                    ? "Hold your breath comfortably."
                                    : "Slowly breathe out."}
                    </p>

                    <p className="breathing-timer">
                        Session: {minutes}:{String(remainingSeconds).padStart(2, "0")}
                    </p>

                    <div className="breathing-controls">
                        {!running ? (
                            <button className="submit-button" onClick={startExercise}>
                                {phase === "Ready" ? "Start breathing" : "Resume"}
                            </button>
                        ) : (
                            <button className="submit-button" onClick={pauseExercise}>
                                Pause exercise
                            </button>
                        )}

                        <button className="back-button" onClick={resetExercise}>
                            Reset
                        </button>
                    </div>
                </section>

                <section className="daily-reminder">
                    <span>🌱</span>
                    <div>
                        <h3>A gentle reminder</h3>
                        <p>There is no perfect way to relax. Go at your own pace and stop if you feel uncomfortable.</p>
                    </div>
                </section>
            </main>

            <footer className="dashboard-footer">Made with care ♡ MyComrade AI</footer>
        </div>
    );
}

export default Relax;
