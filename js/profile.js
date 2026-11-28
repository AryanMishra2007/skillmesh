
document.addEventListener("DOMContentLoaded", function () {
  const storage = window.SkillMeshStorage;

  const profileCard = document.getElementById("profile-card");
  const profileMessage = document.getElementById("profile-message");
  const profileError = document.getElementById("profile-error");
  const profileAction = document.getElementById("profile-action");

  // Read the student's ID from the URL.
  const params = new URLSearchParams(window.location.search);
  const studentId = params.get("id");

  // Find the requested student's profile.
  const student = studentId
    ? storage.findStudent(studentId)
    : null;

  // Show an error if the profile does not exist.
  if (!student) {
    profileCard.hidden = true;
    profileMessage.hidden = false;
    profileError.textContent =
      "This profile may not exist or may no longer be available.";
    return;
  }

  // Display the student's information.
  document.getElementById("profile-avatar").textContent =
    student.name.charAt(0).toUpperCase();

  document.getElementById("profile-name").textContent =
    student.name;

  document.getElementById("profile-subtitle").textContent =
    `${student.course} · Year ${student.year}`;

  document.getElementById("profile-bio").textContent =
    student.bio || "This student has not added an introduction yet.";

  document.getElementById("profile-teach-skill").textContent =
    student.teachSkill || "Not provided";

  document.getElementById("profile-learn-skill").textContent =
    student.learnSkill || "Not provided";

  document.getElementById("profile-availability").textContent =
    student.availability || "Not provided";

  // Decide which action the viewer should see.
  const currentStudent = storage.getCurrentStudent();

  if (currentStudent && currentStudent.id === student.id) {
    profileAction.textContent = "View My Dashboard";
    profileAction.href = "dashboard.html";
  } else if (currentStudent) {
    profileAction.textContent = "Request a Session";
    profileAction.href =
      "requests.html?to=" + encodeURIComponent(student.id);
  } else {
    profileAction.textContent = "Log in to request a session";
    profileAction.href = "auth.html";
  }

  // Show the completed profile.
  profileMessage.hidden = true;
  profileCard.hidden = false;
});
