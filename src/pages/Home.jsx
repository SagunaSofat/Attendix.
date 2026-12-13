function Home() {
    return (
        <>
            <nav className="navbar">
                <div className="logo">
                    <div className="logo-box">✓</div>
                    Attendix
                </div>

                <div className="nav-links">
                    <a href="/">Home</a>
                    <a href="/dashboard">Dashboard</a>
                    <a href="/attendance">Records</a>
                    <a href="/about">About</a>
                    <a href="/login" className="login-btn">Login</a>
                </div>
            </nav>

            <section className="main">
                <div className="main-content">
                    <h1>
                        Online <span>Attendance</span> Management System
                    </h1>

                    <div className="tag">
                        Smart | Simple | Reliable
                    </div>

                    <p>
                        A simple and smart way to manage student attendance.
                        Teachers can record attendance and students can
                        easily check their attendance details.
                    </p>

                    <div className="main-buttons">
                        <a href="/login" className="primary-btn">
                            Calculate Attendance →
                        </a>

                        <a href="#features" className="secondary-btn">
                            Explore Features
                        </a>
                    </div>
                </div>

                <div className="right-visual">
                    <div className="glow"></div>

                    <div className="attendance-circle">
                        <div className="circle-inner">
                            <span className="percentage">82%</span>
                            <span className="attendance-text">Attendance</span>
                            <span className="safe">Safe Zone</span>
                        </div>
                    </div>

                    <div className="floating-card-one">
                        <small>Present Today</small>
                        <strong>28 Classes</strong>
                    </div>

                    <div className="floating-card-two">
                        <small>Target</small>
                        <strong>75% Required</strong>
                    </div>

                    <div className="floating-card-three">
                        <small>Attendance Streak</small>
                        <strong>12 Classes</strong>
                    </div>
                </div>
            </section>

            <section className="features" id="features">
                <div className="section-heading">
                    <span>WHAT ATTENDIX OFFERS</span>
                    <h2>
                        Everything You Need to <strong>Stay on Track.</strong>
                    </h2>
                    <p>
                        Manage your attendance without complicated
                        spreadsheets or manual calculations.
                    </p>
                </div>

                <div className="feature-container">
                    <div className="feature-card">
                        <h3>Track Attendance</h3>
                        <p>Easily record and monitor your daily attendance.</p>
                    </div>

                    <div className="feature-card">
                        <h3>Set Your Target</h3>
                        <p>Know exactly how much attendance you need.</p>
                    </div>

                    <div className="feature-card">
                        <h3>Attendance Alerts</h3>
                        <p>Get alerts when attendance approaches the warning zone.</p>
                    </div>
                </div>
            </section>

            <footer>
                <h2>Attendix</h2>
                <p>Smart attendance management for smarter students.</p>
                <p>© 2026 Attendix. All Rights Reserved.</p>
            </footer>
        </>
    );
}

export default Home;