"use strict";

document.addEventListener("DOMContentLoaded", function () {
    const storage = window.SkillMeshStorage;

    if (!storage) {
        console.error("Load storage.js before dashboard.js.");
        return;
    }

    // Get currently authenticated student
    const student = storage.getCurrentStudent();

    // If unauthenticated, redirect to sign in
    if (!student) {
        window.location.replace("auth.html");
        return;
    }

    // 1. Dynamic Time-of-Day Greeting
    const hour = new Date().getHours();
    let timeGreeting = "Good day";
    if (hour < 12) {
        timeGreeting = "Good morning";
    } else if (hour < 17) {
        timeGreeting = "Good afternoon";
    } else {
        timeGreeting = "Good evening";
    }

    // Date & term badge
    const termBadge = document.getElementById("hero-term-badge");
    if (termBadge) {
        const now = new Date();
        const formattedDate = now.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
        termBadge.textContent = `${formattedDate} · Spring Term`;
    }

    // 2. Welcome Title & Skill Badges
    const welcomeHeading = document.getElementById("welcome-heading");
    if (welcomeHeading) {
        welcomeHeading.textContent = `${timeGreeting}, ${student.name}!`;
    }

    const teachBadge = document.getElementById("hero-teach-badge");
    const learnBadge = document.getElementById("hero-learn-badge");

    if (teachBadge) {
        teachBadge.textContent = student.teachSkill || "Peer Mentoring";
    }

    if (learnBadge) {
        learnBadge.textContent = student.learnSkill || "New Skills";
    }

    // 3. Profile Info Card
    document.getElementById("profile-name").textContent = student.name;

    const emailEl = document.getElementById("profile-email");
    if (emailEl) {
        emailEl.textContent = student.email || "student@campus.edu";
    }

    document.getElementById("profile-course").textContent =
        student.course + " · Year " + student.year;

    document.getElementById("profile-teach-skill").textContent =
        student.teachSkill;

    document.getElementById("profile-learn-skill").textContent =
        student.learnSkill;

    document.getElementById("profile-availability").textContent =
        student.availability;

    // Avatar initial
    const avatar = document.getElementById("dashboard-avatar");
    if (avatar) {
        avatar.textContent = student.name
            .trim()
            .charAt(0)
            .toUpperCase();
    }

    // 4. Live Stats Dock Calculation
    // (a) Requests
    const allRequests = storage.getRequests();
    const incomingPending = allRequests.filter(
        r => r.toId === student.id && r.status === "pending"
    );
    const requestsVal = document.getElementById("hero-stat-requests");
    const requestsBadge = document.getElementById("hero-stat-requests-badge");
    if (requestsVal) {
        requestsVal.textContent = incomingPending.length === 1 
            ? "1 Pending" 
            : `${incomingPending.length} Pending`;
    }
    if (requestsBadge) {
        if (incomingPending.length > 0) {
            requestsBadge.textContent = "Action Required";
            requestsBadge.className = "hero-stat-badge badge-alert";
        } else {
            requestsBadge.textContent = "All Caught Up";
            requestsBadge.className = "hero-stat-badge";
        }
    }

    // (b) Active Sessions
    const allSessions = storage.getSessions();
    const activeSessions = allSessions.filter(
        s => (s.teacherId === student.id || s.learnerId === student.id) && s.status === "scheduled"
    );
    const sessionsVal = document.getElementById("hero-stat-sessions");
    if (sessionsVal) {
        sessionsVal.textContent = activeSessions.length === 1 
            ? "1 Upcoming" 
            : `${activeSessions.length} Upcoming`;
    }

    // (c) Peer Reputation / Reviews
    const allReviews = storage.getReviews();
    const myReviews = allReviews.filter(r => r.studentId === student.id);
    const ratingVal = document.getElementById("hero-stat-rating");
    if (ratingVal) {
        if (myReviews.length > 0) {
            const avg = (myReviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) / myReviews.length).toFixed(1);
            ratingVal.textContent = `★ ${avg} (${myReviews.length} ${myReviews.length === 1 ? 'review' : 'reviews'})`;
        } else {
            ratingVal.textContent = "★ 5.0 (Top Peer)";
        }
    }

    // (d) Skill Matches for what student wants to learn
    const allStudents = storage.getStudents();
    const targetSkill = (student.learnSkill || "").trim().toLowerCase();
    const matches = allStudents.filter(st => {
        if (st.id === student.id) return false;
        return (st.teachSkill || "").toLowerCase().includes(targetSkill) ||
               targetSkill.includes((st.teachSkill || "").toLowerCase());
    });
    const matchesVal = document.getElementById("hero-stat-matches");
    const matchCard = document.getElementById("hero-match-card");
    const matchSubtext = document.getElementById("hero-match-subtext");

    if (matchesVal) {
        matchesVal.textContent = `${matches.length} Tutor${matches.length === 1 ? '' : 's'}`;
    }
    if (matchSubtext) {
        matchSubtext.textContent = `For "${student.learnSkill}" →`;
    }
    if (matchCard && student.learnSkill) {
        matchCard.href = `explore.html?skill=${encodeURIComponent(student.learnSkill)}`;
    }

    // 5. Campus Motivation / Study Tip
    const tipContent = document.getElementById("hero-tip-content");
    if (tipContent) {
        tipContent.textContent = "Teaching what you know solidifies your own retention and recall by up to 90%.";
    }

    // 6. Logout Button
    const logoutButton = document.getElementById("logout-button");
    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            const confirmed = window.confirm(
                "Are you sure you want to log out of your account?"
            );

            if (!confirmed) {
                return;
            }

            const loggedOut = storage.logout();
            if (loggedOut) {
                window.location.href = "auth.html";
            } else {
                window.alert("Could not log out. Please try again.");
            }
        });
    }
});
