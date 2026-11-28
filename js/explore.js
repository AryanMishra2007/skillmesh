
"use strict";

document.addEventListener("DOMContentLoaded", function () {
    const storage = window.SkillMeshStorage;

    if (!storage) {
        console.error("Load storage.js before explore.js.");
        return;
    }

    const searchInput = document.getElementById("student-search");
    const skillFilter = document.getElementById("skill-filter");
    const availabilityFilter = document.getElementById("availability-filter");

    const resultsContainer = document.getElementById("student-results");
    const emptyState = document.getElementById("empty-state");
    const filterSummary = document.getElementById("filter-summary");

    const clearButton = document.getElementById("clear-filters");
    const emptyClearButton = document.getElementById("empty-clear-filters");

    const params = new URLSearchParams(window.location.search);

    // Load initial search term from query parameters (?skill= or ?q= or ?search=).
    const initialQuery = params.get("skill") || params.get("q") || params.get("search") || "";
    searchInput.value = initialQuery;

    // Add each unique teaching skill to the dropdown.
    function populateSkillFilter(students) {
        const skills = [
            ...new Set(
                students
                    .map(function (student) {
                        return student.teachSkill.trim();
                    })
                    .filter(Boolean)
            )
        ];

        skills.sort(function (a, b) {
            return a.localeCompare(b);
        });

        skills.forEach(function (skill) {
            const option = document.createElement("option");
            option.value = skill;
            option.textContent = skill;
            skillFilter.appendChild(option);
        });
    }

    // Create a student card without inserting untrusted HTML strings.
    function createStudentCard(student) {
        const card = document.createElement("article");
        card.className = "explore-card";

        const avatar = document.createElement("div");
        avatar.className = "explore-avatar";
        avatar.setAttribute("aria-hidden", "true");
        avatar.textContent = student.name.trim().charAt(0).toUpperCase();

        const name = document.createElement("h3");
        name.textContent = student.name;

        const course = document.createElement("p");
        course.className = "explore-course";
        course.textContent = student.course + " Â· Year " + student.year;

        const teach = document.createElement("p");
        const teachLabel = document.createElement("strong");
        teachLabel.textContent = "Can teach: ";
        teach.append(teachLabel, document.createTextNode(student.teachSkill));

        const learn = document.createElement("p");
        const learnLabel = document.createElement("strong");
        learnLabel.textContent = "Wants to learn: ";
        learn.append(learnLabel, document.createTextNode(student.learnSkill));

        const availability = document.createElement("p");
        const availabilityLabel = document.createElement("strong");
        availabilityLabel.textContent = "Availability: ";
        availability.append(
            availabilityLabel,
            document.createTextNode(student.availability)
        );

        const bio = document.createElement("p");
        bio.className = "explore-bio";
        bio.textContent = student.bio || "This student is ready to learn and share skills.";

        const actionRow = document.createElement("div");
        actionRow.className = "explore-card-actions";
        actionRow.style.cssText = "display: flex; gap: 8px; width: 100%; margin-top: auto;";

        const profileLink = document.createElement("a");
        profileLink.className = "view-profile";
        profileLink.href =
            "profile.html?id=" + encodeURIComponent(student.id);
        profileLink.textContent = "View Profile";
        profileLink.style.flex = "1";

        const currentStudent = storage.getCurrentStudent();
        if (currentStudent && currentStudent.id !== student.id) {
            const requestBtn = document.createElement("a");
            requestBtn.className = "btn btn-primary";
            requestBtn.href = "requests.html?to=" + encodeURIComponent(student.id);
            requestBtn.textContent = "Request";
            requestBtn.title = "Request a learning session with " + student.name;
            requestBtn.style.cssText = "flex: 1; text-align: center; padding: 11px 12px; font-size: 0.9rem; font-weight: 700; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center;";
            actionRow.append(profileLink, requestBtn);
        } else {
            actionRow.append(profileLink);
        }

        card.append(
            avatar,
            name,
            course,
            teach,
            learn,
            availability,
            bio,
            actionRow
        );

        return card;
    }

    // Match students against all active filters.
    function filterStudents(students) {
        const query = searchInput.value.trim().toLowerCase();
        const selectedSkill = skillFilter.value.toLowerCase();
        const selectedAvailability = availabilityFilter.value.toLowerCase();

        return students.filter(function (student) {
            const searchableText = [
                student.name,
                student.course,
                student.teachSkill,
                student.learnSkill,
                student.availability,
                student.bio
            ].join(" ").toLowerCase();

            const matchesSearch = searchableText.includes(query);

            const matchesSkill =
                !selectedSkill ||
                student.teachSkill.toLowerCase() === selectedSkill;

            const matchesAvailability =
                !selectedAvailability ||
                student.availability.toLowerCase() === selectedAvailability;

            return matchesSearch && matchesSkill && matchesAvailability;
        });
    }

    // Refresh the visible cards and result count.
    function renderStudents() {
        const students = storage.getStudents();
        const filteredStudents = filterStudents(students);

        resultsContainer.replaceChildren();

        filteredStudents.forEach(function (student) {
            resultsContainer.appendChild(createStudentCard(student));
        });

        filterSummary.textContent =
            filteredStudents.length +
            (filteredStudents.length === 1
                ? " student found"
                : " students found");

        emptyState.hidden = filteredStudents.length !== 0;
        resultsContainer.hidden = filteredStudents.length === 0;
    }

    function clearFilters() {
        searchInput.value = "";
        skillFilter.value = "";
        availabilityFilter.value = "";
        renderStudents();
    }

    // Update results whenever a filter changes.
    searchInput.addEventListener("input", renderStudents);
    skillFilter.addEventListener("change", renderStudents);
    availabilityFilter.addEventListener("change", renderStudents);

    clearButton.addEventListener("click", clearFilters);
    emptyClearButton.addEventListener("click", clearFilters);

    const students = storage.getStudents();
    populateSkillFilter(students);
    renderStudents();
});
