"use strict";

/*
 * SkillMesh: Local Browser Storage, Authentication, Sessions & Peer Chat Engine
 * Entirely client-side using localStorage (no external database required).
 */

(function () {
    const STUDENTS_KEY = "skillmesh_students";
    const SESSION_KEY = "skillmesh_active_session";
    const OLD_SESSION_KEY = "skillmesh_demo_session";
    const REQUESTS_KEY = "skillmesh_requests";
    const SESSIONS_KEY = "skillmesh_sessions";
    const REVIEWS_KEY = "skillmesh_reviews";
    const NOTIFICATIONS_KEY = "skillmesh_notifications";
    const CHATS_KEY = "skillmesh_chat_messages";

    const starterStudents = [
        {
            id: "student-1",
            name: "Aarav Sharma",
            email: "aarav@campus.edu",
            password: "password123",
            course: "B.Tech CSE",
            year: "1",
            teachSkill: "Python Basics",
            learnSkill: "Web Development",
            availability: "Weekends",
            bio: "First-year computer science student passionate about Python algorithms, problem solving, and looking to learn front-end web dev."
        },
        {
            id: "student-2",
            name: "Simran Kaur",
            email: "simran@campus.edu",
            password: "password123",
            course: "B.Tech CSE",
            year: "2",
            teachSkill: "UI/UX Design",
            learnSkill: "Programming",
            availability: "Weekday evenings",
            bio: "Designing clean digital products in Figma. Happy to teach design principles in exchange for help with Data Structures in C++."
        },
        {
            id: "student-3",
            name: "Rohan Verma",
            email: "rohan@campus.edu",
            password: "password123",
            course: "B.Tech CSE",
            year: "1",
            teachSkill: "Video Editing",
            learnSkill: "Photography",
            availability: "Flexible",
            bio: "Experienced with Premiere Pro and DaVinci Resolve. Working on multimedia campus projects and eager to learn DSLR photography."
        },
        {
            id: "student-4",
            name: "Priya Patel",
            email: "priya@campus.edu",
            password: "password123",
            course: "BCA",
            year: "3",
            teachSkill: "Database & SQL",
            learnSkill: "React Basics",
            availability: "Weekday mornings",
            bio: "Final year BCA student. Strong command over relational databases, queries, and schema normalization. Learning modern front-end frameworks."
        }
    ];

    const starterRequests = [
        {
            id: "req-101",
            fromId: "student-2",
            toId: "student-1",
            skill: "Python Basics",
            type: "exchange",
            proposedSlot: "Saturday Afternoon (2:00 PM - 4:00 PM)",
            message: "Hey Aarav! Can you teach me Python fundamentals? I can help you with your web interface design in Figma.",
            status: "accepted",
            createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
        },
        {
            id: "req-102",
            fromId: "student-3",
            toId: "student-1",
            skill: "Python Basics",
            type: "tutoring",
            proposedSlot: "Sunday Morning (10:00 AM - 12:00 PM)",
            message: "Hi Aarav, need some guidance with loops and lists for my semester assignment.",
            status: "pending",
            createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
        },
        {
            id: "req-103",
            fromId: "student-1",
            toId: "student-4",
            skill: "Database & SQL",
            type: "tutoring",
            proposedSlot: "Monday Morning (9:00 AM - 11:00 AM)",
            message: "Hello Priya, would love to learn how to write optimized SQL joins from you.",
            status: "pending",
            createdAt: new Date(Date.now() - 3600000 * 12).toISOString()
        }
    ];

    const starterSessions = [
        {
            id: "session-201",
            requestId: "req-101",
            teacherId: "student-1",
            learnerId: "student-2",
            skill: "Python Basics",
            topic: "Control Flow & Functions in Python",
            date: "Saturday Afternoon (2:00 PM - 4:00 PM)",
            location: "Central Library Study Room 3 / Google Meet",
            status: "scheduled",
            createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
            id: "session-202",
            requestId: "req-older",
            teacherId: "student-3",
            learnerId: "student-1",
            skill: "Video Editing",
            topic: "Timeline basics and keyframe cuts",
            date: "Yesterday, 2:30 PM",
            location: "Campus Media Lab",
            status: "completed",
            createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
        }
    ];

    const starterReviews = [
        {
            id: "rev-301",
            sessionId: "session-202",
            reviewerId: "student-1",
            reviewerName: "Aarav Sharma",
            recipientId: "student-3",
            skill: "Video Editing",
            rating: 5,
            feedback: "Rohan demonstrated Premiere Pro timeline shortcuts and export presets very clearly. Super friendly peer mentor!",
            createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
        },
        {
            id: "rev-302",
            sessionId: "session-prior",
            reviewerId: "student-4",
            reviewerName: "Priya Patel",
            recipientId: "student-2",
            skill: "UI/UX Design",
            rating: 5,
            feedback: "Simran provided great feedback on wireframing and responsive grids. Loved how practical the session was.",
            createdAt: new Date(Date.now() - 86400000 * 5).toISOString()
        }
    ];

    const starterNotifications = [
        {
            id: "notif-401",
            studentId: "student-1",
            title: "Request Accepted",
            message: "Simran Kaur accepted your skill exchange for UI/UX Design & Python Basics. Chat is now open!",
            link: "chat.html?session=session-201",
            read: false,
            createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
        },
        {
            id: "notif-402",
            studentId: "student-1",
            title: "New Learning Request",
            message: "Rohan Verma requested a tutoring session for Python Basics.",
            link: "requests.html",
            read: false,
            createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
        },
        {
            id: "notif-403",
            studentId: "student-1",
            title: "Session Completed",
            message: "Your session on Video Editing with Rohan Verma was marked completed. Chat is closed. Leave a review!",
            link: "reviews.html",
            read: true,
            createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
        }
    ];

    const starterMessages = [
        {
            id: "msg-1",
            sessionId: "session-201",
            senderId: "student-2",
            senderName: "Simran Kaur",
            text: "Hi Aarav! Thanks for accepting my request for Python Basics. Looking forward to our session this Saturday!",
            createdAt: new Date(Date.now() - 3600000 * 3).toISOString()
        },
        {
            id: "msg-2",
            sessionId: "session-201",
            senderId: "student-1",
            senderName: "Aarav Sharma",
            text: "Hey Simran! Happy to help out. Have you installed Python and VS Code already, or should we set that up together?",
            createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
        },
        {
            id: "msg-3",
            sessionId: "session-201",
            senderId: "student-2",
            senderName: "Simran Kaur",
            text: "Yes, VS Code and Python 3.12 are ready! We can meet in Central Library Study Room 3 at 2:00 PM.",
            createdAt: new Date(Date.now() - 3600000 * 1).toISOString()
        },
        {
            id: "msg-4",
            sessionId: "session-202",
            senderId: "student-1",
            senderName: "Aarav Sharma",
            text: "Thanks for the video editing tutorial Rohan! The timeline shortcuts make so much more sense now.",
            createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
        },
        {
            id: "msg-5",
            sessionId: "session-202",
            senderId: "student-3",
            senderName: "Rohan Verma",
            text: "Anytime Aarav! Glad it helped with your semester project. Marking this session completed now.",
            createdAt: new Date(Date.now() - 86400000 * 2 + 15000).toISOString()
        }
    ];

    function readJSON(key, fallback) {
        try {
            const storedValue = localStorage.getItem(key);
            if (storedValue === null || storedValue === undefined) {
                return fallback;
            }
            return JSON.parse(storedValue);
        } catch (error) {
            console.error("Could not read SkillMesh data for", key, error);
            return fallback;
        }
    }

    function writeJSON(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error("Could not save SkillMesh data for", key, error);
            return false;
        }
    }

    /* ---------------- STUDENT CRUD & MIGRATION ---------------- */
    function getStudents() {
        let students = readJSON(STUDENTS_KEY, null);
        if (!Array.isArray(students) || students.length === 0) {
            writeJSON(STUDENTS_KEY, starterStudents);
            return starterStudents;
        }

        let hasChanges = false;
        students = students.map((st, i) => {
            if (!st.email) {
                const clean = (st.name || "user").toLowerCase().replace(/[^a-z0-9]/g, "");
                st.email = `${clean || "student" + (i + 1)}@campus.edu`;
                hasChanges = true;
            }
            if (!st.password) {
                st.password = "password123";
                hasChanges = true;
            }
            return st;
        });

        if (hasChanges) {
            writeJSON(STUDENTS_KEY, students);
        }
        return students;
    }

    function findStudent(studentId) {
        return getStudents().find(student => student.id === studentId) || null;
    }

    function findStudentByEmail(email) {
        if (!email) return null;
        const clean = email.trim().toLowerCase();
        return getStudents().find(student => (student.email || "").toLowerCase() === clean) || null;
    }

    function updateStudent(studentId, updatedData) {
        const students = getStudents();
        const index = students.findIndex(s => s.id === studentId);
        if (index === -1) return false;

        students[index] = { ...students[index], ...updatedData };
        return writeJSON(STUDENTS_KEY, students);
    }

    function deleteStudent(studentId) {
        const students = getStudents().filter(s => s.id !== studentId);
        return writeJSON(STUDENTS_KEY, students);
    }

    /* ---------------- PROPOSED SCHEDULE SLOTS HELPER ---------------- */
    function getAvailabilitySlots(availability) {
        const avail = (availability || "").toLowerCase();
        if (avail.includes("weekend")) {
            return [
                "Saturday Morning (10:00 AM - 12:00 PM)",
                "Saturday Afternoon (2:00 PM - 4:00 PM)",
                "Saturday Evening (5:00 PM - 7:00 PM)",
                "Sunday Morning (10:00 AM - 12:00 PM)",
                "Sunday Afternoon (2:00 PM - 4:00 PM)",
                "Sunday Evening (5:00 PM - 7:00 PM)"
            ];
        }
        if (avail.includes("morning")) {
            return [
                "Monday Morning (9:00 AM - 11:00 AM)",
                "Tuesday Morning (9:00 AM - 11:00 AM)",
                "Wednesday Morning (9:00 AM - 11:00 AM)",
                "Thursday Morning (9:00 AM - 11:00 AM)",
                "Friday Morning (9:00 AM - 11:00 AM)"
            ];
        }
        if (avail.includes("evening")) {
            return [
                "Monday Evening (5:30 PM - 7:30 PM)",
                "Tuesday Evening (5:30 PM - 7:30 PM)",
                "Wednesday Evening (5:30 PM - 7:30 PM)",
                "Thursday Evening (5:30 PM - 7:30 PM)",
                "Friday Evening (5:30 PM - 7:30 PM)"
            ];
        }
        // Flexible or Default
        return [
            "Monday Evening (6:00 PM - 8:00 PM)",
            "Tuesday Afternoon (3:00 PM - 5:00 PM)",
            "Wednesday Evening (6:00 PM - 8:00 PM)",
            "Thursday Morning (10:00 AM - 12:00 PM)",
            "Friday Evening (5:30 PM - 7:30 PM)",
            "Saturday Morning (10:00 AM - 12:00 PM)",
            "Saturday Afternoon (3:00 PM - 5:00 PM)",
            "Sunday Afternoon (2:00 PM - 4:00 PM)"
        ];
    }

    /* ---------------- AUTHENTICATION ---------------- */
    function loginUser(email, password) {
        const cleanEmail = (email || "").trim().toLowerCase();
        const cleanPass = (password || "").trim();

        if (!cleanEmail || !cleanPass) {
            return { success: false, message: "Please enter both email and password." };
        }

        const student = findStudentByEmail(cleanEmail);
        if (!student) {
            return { success: false, message: "No account found with this email address." };
        }

        if (student.password !== cleanPass) {
            return { success: false, message: "Incorrect password. Please try again." };
        }

        setCurrentStudent(student.id);
        return { success: true, student };
    }

    function registerUser(userData) {
        const students = getStudents();
        const cleanName = (userData.name || "").trim();
        const cleanEmail = (userData.email || "").trim().toLowerCase();
        const cleanPass = (userData.password || "").trim();
        const teach = (userData.teachSkill || "").trim();
        const learn = (userData.learnSkill || "").trim();

        if (!cleanName || !cleanEmail || !cleanPass || !teach || !learn) {
            return { success: false, message: "Please fill out all required fields." };
        }

        if (!cleanEmail.includes("@") || !cleanEmail.includes(".")) {
            return { success: false, message: "Please enter a valid email address." };
        }

        if (cleanPass.length < 6) {
            return { success: false, message: "Password must be at least 6 characters long." };
        }

        if (teach.toLowerCase() === learn.toLowerCase()) {
            return { success: false, message: "The skill you teach should be different from the skill you want to learn." };
        }

        if (findStudentByEmail(cleanEmail)) {
            return { success: false, message: "An account with this email already exists. Please sign in instead." };
        }

        const newStudent = {
            id: "student-" + Date.now(),
            name: cleanName,
            email: cleanEmail,
            password: cleanPass,
            course: userData.course || "B.Tech CSE",
            year: userData.year || "1",
            teachSkill: teach,
            learnSkill: learn,
            availability: userData.availability || "Flexible",
            bio: (userData.bio || "").trim() || "Student eager to exchange skills on campus."
        };

        students.push(newStudent);
        if (!writeJSON(STUDENTS_KEY, students)) {
            return { success: false, message: "Could not save your profile to browser storage. Please try again." };
        }

        setCurrentStudent(newStudent.id);
        return { success: true, student: newStudent };
    }

    /* ---------------- ACTIVE SESSION AUTH ---------------- */
    function setCurrentStudent(studentId) {
        const student = findStudent(studentId);
        if (!student) return false;
        writeJSON(SESSION_KEY, { studentId: student.id, loggedInAt: new Date().toISOString() });
        writeJSON(OLD_SESSION_KEY, { studentId: student.id });
        return true;
    }

    function getCurrentStudent() {
        let session = readJSON(SESSION_KEY, null);
        if (!session || !session.studentId) {
            session = readJSON(OLD_SESSION_KEY, null);
        }
        if (!session || !session.studentId) return null;

        const student = findStudent(session.studentId);
        if (!student) {
            logout();
            return null;
        }
        return student;
    }

    function logout() {
        try {
            localStorage.removeItem(SESSION_KEY);
            localStorage.removeItem(OLD_SESSION_KEY);
            return true;
        } catch (error) {
            console.error("Could not clear session:", error);
            return false;
        }
    }

    /* ---------------- REQUESTS ---------------- */
    function getRequests() {
        const requests = readJSON(REQUESTS_KEY, null);
        if (Array.isArray(requests)) return requests;
        writeJSON(REQUESTS_KEY, starterRequests);
        return starterRequests;
    }

    function saveRequests(requests) {
        return writeJSON(REQUESTS_KEY, requests);
    }

    function addRequest(requestData) {
        const requests = getRequests();
        const newReq = {
            id: "req-" + Date.now(),
            status: "pending",
            createdAt: new Date().toISOString(),
            ...requestData
        };
        requests.push(newReq);
        saveRequests(requests);
        return newReq;
    }

    function updateRequestStatus(requestId, newStatus) {
        const requests = getRequests();
        const req = requests.find(r => r.id === requestId);
        if (!req) return false;
        req.status = newStatus;
        return saveRequests(requests);
    }

    /* ---------------- SESSIONS ---------------- */
    function getSessions() {
        const sessions = readJSON(SESSIONS_KEY, null);
        if (Array.isArray(sessions)) return sessions;
        writeJSON(SESSIONS_KEY, starterSessions);
        return starterSessions;
    }

    function saveSessions(sessions) {
        return writeJSON(SESSIONS_KEY, sessions);
    }

    function findSession(sessionId) {
        return getSessions().find(s => s.id === sessionId) || null;
    }

    function findSessionByRequestId(requestId) {
        return getSessions().find(s => s.requestId === requestId) || null;
    }

    function createSession(sessionData) {
        const sessions = getSessions();
        const newSession = {
            id: "session-" + Date.now(),
            status: "scheduled",
            createdAt: new Date().toISOString(),
            ...sessionData
        };
        sessions.push(newSession);
        saveSessions(sessions);
        return newSession;
    }

    function updateSessionStatus(sessionId, status) {
        const sessions = getSessions();
        const session = sessions.find(s => s.id === sessionId);
        if (!session) return false;
        session.status = status;
        saveSessions(sessions);
        return true;
    }

    /* ---------------- PEER CHATTING ENGINE ---------------- */
    function getMessages(sessionId) {
        const all = readJSON(CHATS_KEY, null);
        if (!Array.isArray(all)) {
            writeJSON(CHATS_KEY, starterMessages);
            return starterMessages.filter(m => m.sessionId === sessionId);
        }
        return all.filter(m => m.sessionId === sessionId);
    }

    function sendMessage(sessionId, senderId, senderName, text) {
        let all = readJSON(CHATS_KEY, null);
        if (!Array.isArray(all)) {
            all = [...starterMessages];
        }
        const clean = (text || "").trim();
        if (!clean) return null;

        const newMsg = {
            id: "msg-" + Date.now(),
            sessionId,
            senderId,
            senderName,
            text: clean,
            createdAt: new Date().toISOString()
        };
        all.push(newMsg);
        writeJSON(CHATS_KEY, all);
        return newMsg;
    }

    /* ---------------- REVIEWS ---------------- */
    function getReviews() {
        const reviews = readJSON(REVIEWS_KEY, null);
        if (Array.isArray(reviews)) return reviews;
        writeJSON(REVIEWS_KEY, starterReviews);
        return starterReviews;
    }

    function addReview(reviewData) {
        const reviews = getReviews();
        const newReview = {
            id: "rev-" + Date.now(),
            createdAt: new Date().toISOString(),
            ...reviewData
        };
        reviews.push(newReview);
        writeJSON(REVIEWS_KEY, reviews);
        return newReview;
    }

    /* ---------------- NOTIFICATIONS ---------------- */
    function getNotifications(studentId) {
        const allNotifs = readJSON(NOTIFICATIONS_KEY, null) || starterNotifications;
        if (!readJSON(NOTIFICATIONS_KEY, null)) {
            writeJSON(NOTIFICATIONS_KEY, starterNotifications);
        }
        if (!studentId) return allNotifs;
        return allNotifs.filter(n => n.studentId === studentId);
    }

    function addNotification(studentId, notifData) {
        const all = readJSON(NOTIFICATIONS_KEY, null) || starterNotifications;
        const newNotif = {
            id: "notif-" + Date.now(),
            studentId,
            read: false,
            createdAt: new Date().toISOString(),
            ...notifData
        };
        all.unshift(newNotif);
        writeJSON(NOTIFICATIONS_KEY, all);
        return newNotif;
    }

    function markNotificationRead(notifId) {
        const all = readJSON(NOTIFICATIONS_KEY, null) || starterNotifications;
        const notif = all.find(n => n.id === notifId);
        if (notif) {
            notif.read = true;
            writeJSON(NOTIFICATIONS_KEY, all);
            return true;
        }
        return false;
    }

    /* ---------------- DEMO RESET ---------------- */
    function resetAllData() {
        writeJSON(STUDENTS_KEY, starterStudents);
        writeJSON(REQUESTS_KEY, starterRequests);
        writeJSON(SESSIONS_KEY, starterSessions);
        writeJSON(REVIEWS_KEY, starterReviews);
        writeJSON(NOTIFICATIONS_KEY, starterNotifications);
        writeJSON(CHATS_KEY, starterMessages);
        setCurrentStudent("student-1");
        return true;
    }

    // Helper to safely escape HTML
    function escapeHTML(str) {
        if (!str) return "";
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    // Auto-update navigation bar across all pages
    function updateGlobalNavbar() {
        const current = getCurrentStudent();
        const navActions = document.querySelector(".nav-actions");
        if (!navActions) return;

        if (window.location.pathname.endsWith("auth.html")) {
            return;
        }

        if (current) {
            const initial = (current.name ? current.name.trim().charAt(0) : "U").toUpperCase();
            navActions.innerHTML = `
                <div class="user-dropdown-wrapper">
                    <button type="button" class="nav-profile-circle" id="nav-profile-btn" aria-expanded="false" aria-haspopup="true" title="Account Menu">
                        <span class="profile-initial">${initial}</span>
                    </button>
                    <div class="user-dropdown-menu" id="user-dropdown-menu" hidden style="display: none;">
                        <div class="dropdown-user-info">
                            <span class="dropdown-user-name">${escapeHTML(current.name)}</span>
                            <span class="dropdown-user-course">${escapeHTML(current.course || "Student")} · Year ${escapeHTML(current.year || "1")}</span>
                        </div>
                        <div class="dropdown-divider"></div>
                        <a href="profile.html?id=${encodeURIComponent(current.id)}" class="dropdown-item">
                            Your Profile
                        </a>
                        <a href="requests.html" class="dropdown-item">
                            Session Requests
                        </a>
                        <div class="dropdown-divider"></div>
                        <button type="button" id="global-logout-btn" class="dropdown-item dropdown-logout">
                            Log Out
                        </button>
                    </div>
                </div>
            `;

            const profileBtn = document.getElementById("nav-profile-btn");
            const dropdownMenu = document.getElementById("user-dropdown-menu");
            const wrapper = navActions.querySelector(".user-dropdown-wrapper");

            if (profileBtn && dropdownMenu) {
                function toggleDropdown(e) {
                    if (e) e.stopPropagation();
                    const isHidden = dropdownMenu.hasAttribute("hidden") || dropdownMenu.style.display === "none";
                    if (isHidden) {
                        dropdownMenu.removeAttribute("hidden");
                        dropdownMenu.style.display = "block";
                        profileBtn.setAttribute("aria-expanded", "true");
                    } else {
                        dropdownMenu.setAttribute("hidden", "");
                        dropdownMenu.style.display = "none";
                        profileBtn.setAttribute("aria-expanded", "false");
                    }
                }

                function closeDropdown() {
                    dropdownMenu.setAttribute("hidden", "");
                    dropdownMenu.style.display = "none";
                    profileBtn.setAttribute("aria-expanded", "false");
                }

                profileBtn.addEventListener("click", toggleDropdown);

                document.addEventListener("click", function (e) {
                    if (wrapper && !wrapper.contains(e.target)) {
                        closeDropdown();
                    }
                });

                document.addEventListener("keydown", function (e) {
                    if (e.key === "Escape") {
                        closeDropdown();
                    }
                });
            }

            const logoutBtn = document.getElementById("global-logout-btn");
            if (logoutBtn) {
                logoutBtn.addEventListener("click", function () {
                    if (confirm("Are you sure you want to log out?")) {
                        logout();
                        window.location.href = "auth.html";
                    }
                });
            }
        } else {
            navActions.innerHTML = `
                <a href="auth.html" class="btn btn-secondary btn-sm">Log in</a>
                <a href="auth.html#signup" class="btn btn-primary btn-sm">Join</a>
            `;
        }
    }

    // Initialize on page load
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () {
            getStudents();
            getRequests();
            getSessions();
            getReviews();
            updateGlobalNavbar();
        });
    } else {
        getStudents();
        getRequests();
        getSessions();
        getReviews();
        updateGlobalNavbar();
    }

    // Expose public API
    window.SkillMeshStorage = {
        getStudents,
        findStudent,
        findStudentByEmail,
        updateStudent,
        deleteStudent,
        getAvailabilitySlots,
        loginUser,
        registerUser,
        setCurrentStudent,
        getCurrentStudent,
        logout,
        getRequests,
        saveRequests,
        addRequest,
        updateRequestStatus,
        getSessions,
        findSession,
        findSessionByRequestId,
        saveSessions,
        createSession,
        updateSessionStatus,
        getMessages,
        sendMessage,
        getReviews,
        addReview,
        getNotifications,
        addNotification,
        markNotificationRead,
        resetAllData,
        updateGlobalNavbar
    };
})();
