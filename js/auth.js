"use strict";

document.addEventListener("DOMContentLoaded", function () {
    const storage = window.SkillMeshStorage;

    if (!storage) {
        console.error("storage.js must be loaded before auth.js.");
        return;
    }

    // If user is already logged in, redirect directly to dashboard
    const current = storage.getCurrentStudent();
    if (current && !window.location.search.includes("switch=true")) {
        window.location.replace("dashboard.html");
        return;
    }

    // Tabs
    const tabLogin = document.getElementById("tab-login");
    const tabRegister = document.getElementById("tab-register");
    const contentLogin = document.getElementById("content-login");
    const contentRegister = document.getElementById("content-register");

    // Alerts
    const alertBox = document.getElementById("auth-alert");
    const alertText = document.getElementById("auth-alert-text");

    function showAlert(message, type = "error") {
        alertText.textContent = message;
        alertBox.className = "auth-alert " + type;
        alertBox.hidden = false;
        alertBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function hideAlert() {
        alertBox.hidden = true;
    }

    function switchTab(tabName) {
        hideAlert();
        if (tabName === "register") {
            tabRegister.classList.add("active");
            tabRegister.setAttribute("aria-selected", "true");
            tabLogin.classList.remove("active");
            tabLogin.setAttribute("aria-selected", "false");
            contentRegister.hidden = false;
            contentLogin.hidden = true;
            window.location.hash = "signup";
        } else {
            tabLogin.classList.add("active");
            tabLogin.setAttribute("aria-selected", "true");
            tabRegister.classList.remove("active");
            tabRegister.setAttribute("aria-selected", "false");
            contentLogin.hidden = false;
            contentRegister.hidden = true;
            window.location.hash = "signin";
        }
    }

    tabLogin.addEventListener("click", () => switchTab("login"));
    tabRegister.addEventListener("click", () => switchTab("register"));

    // Check URL hash for initial tab
    if (window.location.hash === "#signup" || window.location.search.includes("mode=signup")) {
        switchTab("register");
    }

    // 1. SIGN IN FORM HANDLER
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            hideAlert();

            const email = document.getElementById("login-email").value.trim();
            const password = document.getElementById("login-password").value;

            const res = storage.loginUser(email, password);
            if (res.success) {
                showAlert("Success! Redirecting to your dashboard...", "success");
                setTimeout(function () {
                    window.location.href = "dashboard.html";
                }, 400);
            } else {
                showAlert(res.message, "error");
            }
        });
    }

    // 2. CREATE ACCOUNT FORM HANDLER
    const registerForm = document.getElementById("register-form");
    if (registerForm) {
        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();
            hideAlert();

            const password = document.getElementById("reg-password").value;
            const confirmPassword = document.getElementById("reg-confirm-password").value;

            if (password !== confirmPassword) {
                showAlert("Passwords do not match. Please verify and retype your password.", "error");
                return;
            }

            const userData = {
                name: document.getElementById("reg-name").value.trim(),
                email: document.getElementById("reg-email").value.trim(),
                password: password,
                course: document.getElementById("reg-course").value,
                year: document.getElementById("reg-year").value,
                teachSkill: document.getElementById("reg-teach").value.trim(),
                learnSkill: document.getElementById("reg-learn").value.trim(),
                availability: document.getElementById("reg-availability").value,
                bio: ""
            };

            const res = storage.registerUser(userData);
            if (res.success) {
                showAlert("Account created! Redirecting to your dashboard...", "success");
                setTimeout(function () {
                    window.location.href = "dashboard.html";
                }, 500);
            } else {
                showAlert(res.message, "error");
            }
        });
    }

    // Quick Test Account Autofill buttons
    const demoPills = document.querySelectorAll(".demo-pill");
    demoPills.forEach(pill => {
        pill.addEventListener("click", function () {
            const email = this.dataset.email;
            const pass = this.dataset.pass;
            document.getElementById("login-email").value = email;
            document.getElementById("login-password").value = pass;
            switchTab("login");
            showAlert("Credentials filled for " + email + ". Click 'Sign In' to proceed.", "success");
        });
    });
});
