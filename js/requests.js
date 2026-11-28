"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const storage = window.SkillMeshStorage;

  if (!storage) {
    console.error("storage.js must be loaded first.");
    return;
  }

  const list = document.getElementById("requests-list");
  const emptyState = document.getElementById("requests-empty");
  const emptyText = document.getElementById("requests-empty-text");
  const tabs = document.querySelectorAll(".request-tab");

  // Modal elements
  const modal = document.getElementById("request-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalCancelBtn = document.getElementById("modal-cancel-btn");
  const modalPartnerName = document.getElementById("modal-partner-name");
  const modalPartnerAvail = document.getElementById("modal-partner-avail");
  const modalSlotSelect = document.getElementById("modal-proposed-slot");
  const modalNote = document.getElementById("modal-note");
  const modalForm = document.getElementById("modal-request-form");

  let activeTab = "received";
  let targetRecipient = null;

  const currentStudent = storage.getCurrentStudent();

  if (!currentStudent) {
    window.location.href = "auth.html";
    return;
  }

  function getStudentName(studentId) {
    const student = storage.findStudent(studentId);
    return student ? student.name : "Student (" + studentId + ")";
  }

  function createRequestCard(request) {
    const card = document.createElement("article");
    card.className = "request-card";

    const otherStudentId =
      activeTab === "received" ? request.fromId : request.toId;

    const title = document.createElement("h2");
    title.textContent =
      activeTab === "received"
        ? "Request from " + getStudentName(otherStudentId)
        : "Request to " + getStudentName(otherStudentId);

    const skill = document.createElement("p");
    skill.className = "request-meta";
    skill.textContent = "Skill Topic: " + request.skill;

    const type = document.createElement("p");
    type.className = "request-meta";
    type.textContent =
      "Exchange Type: " +
      (request.type === "exchange"
        ? "Mutual Skill Exchange"
        : "Direct Peer Tutoring");

    // Proposed Day & Timing Slot badge
    const slotBadge = document.createElement("div");
    slotBadge.className = "request-schedule-pill";
    slotBadge.innerHTML = `Proposed Time: <strong>${request.proposedSlot || "Flexible / To be agreed"}</strong>`;

    const statusBadge = document.createElement("span");
    statusBadge.className = "request-status status-" + request.status;
    statusBadge.textContent = request.status;

    const message = document.createElement("p");
    message.className = "request-message";
    message.textContent = request.message || "No note provided.";

    const date = document.createElement("p");
    date.className = "request-meta";
    date.textContent =
      "Submitted: " + new Date(request.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });

    card.append(title, skill, type, slotBadge, statusBadge, message, date);

    if (activeTab === "received" && request.status === "pending") {
      const actions = document.createElement("div");
      actions.className = "request-actions";

      const acceptButton = document.createElement("button");
      acceptButton.className = "request-button";
      acceptButton.type = "button";
      acceptButton.textContent = "Accept Request";
      acceptButton.addEventListener("click", function () {
        updateRequestStatus(request.id, "accepted");
      });

      const rejectButton = document.createElement("button");
      rejectButton.className = "request-button reject";
      rejectButton.type = "button";
      rejectButton.textContent = "Decline";
      rejectButton.addEventListener("click", function () {
        updateRequestStatus(request.id, "rejected");
      });

      actions.append(acceptButton, rejectButton);
      card.appendChild(actions);
    } else if (request.status === "accepted") {
      const session = storage.findSessionByRequestId(request.id);
      const sessionId = session ? session.id : "";

      const actions = document.createElement("div");
      actions.className = "request-actions";
      actions.style.marginTop = "14px";

      if (sessionId) {
        const chatBtn = document.createElement("a");
        chatBtn.href = "chat.html?session=" + encodeURIComponent(sessionId);
        chatBtn.className = "btn btn-primary btn-sm";
        chatBtn.textContent = "Open Peer Chat";
        actions.appendChild(chatBtn);
      }

      const sessionBtn = document.createElement("a");
      sessionBtn.href = "sessions.html";
      sessionBtn.className = "btn btn-secondary btn-sm";
      sessionBtn.textContent = "View in Sessions";
      actions.appendChild(sessionBtn);

      card.appendChild(actions);
    }

    return card;
  }

  function updateRequestStatus(requestId, newStatus) {
    const requests = storage.getRequests();
    const request = requests.find(item => item.id === requestId);

    if (!request || request.toId !== currentStudent.id) {
      return;
    }

    request.status = newStatus;

    if (storage.saveRequests(requests)) {
      if (newStatus === "accepted") {
        // Automatically schedule session using the proposed day and timing
        const newSession = storage.createSession({
          requestId: request.id,
          teacherId: currentStudent.id,
          learnerId: request.fromId,
          skill: request.skill,
          topic: "Peer Session: " + request.skill,
          date: request.proposedSlot || "Upcoming (Schedule to be coordinated)",
          location: "Central Library Study Room / Online",
          status: "scheduled"
        });

        // Initialize welcome chat message
        storage.sendMessage(
          newSession.id,
          currentStudent.id,
          currentStudent.name,
          `Hi! I accepted your request for ${request.skill}. Let's connect during: ${request.proposedSlot || "our agreed time"}!`
        );

        // Notify requester
        storage.addNotification(request.fromId, {
          title: "Request Accepted!",
          message: `${currentStudent.name} accepted your request for ${request.skill}. Peer chat is now open!`,
          link: `chat.html?session=${newSession.id}`
        });
      } else if (newStatus === "rejected") {
        storage.addNotification(request.fromId, {
          title: "Request Update",
          message: `${currentStudent.name} was unable to accept your request for ${request.skill} at this time.`,
          link: "explore.html"
        });
      }

      renderRequests();
    }
  }

  function renderRequests() {
    const requests = storage.getRequests();
    const visibleRequests = requests.filter(request => {
      return activeTab === "received"
        ? request.toId === currentStudent.id
        : request.fromId === currentStudent.id;
    });

    list.replaceChildren();

    if (visibleRequests.length === 0) {
      emptyState.hidden = false;
      list.hidden = true;

      emptyText.textContent =
        activeTab === "received"
          ? "No received requests yet. Other students will contact you when they discover your skills on the Explore page."
          : "You haven't sent any learning requests yet. Find a student on the Explore page and click 'Request a Session'.";

      return;
    }

    emptyState.hidden = true;
    list.hidden = false;

    visibleRequests
      .slice()
      .reverse()
      .forEach(request => {
        list.appendChild(createRequestCard(request));
      });
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", function () {
      activeTab = tab.dataset.tab;
      tabs.forEach(item => {
        item.classList.toggle("active", item === tab);
      });
      renderRequests();
    });
  });

  // Modal open & close logic
  function openRequestModal(recipient) {
    if (!recipient) return;
    targetRecipient = recipient;
    modalPartnerName.textContent = recipient.name || "Student";
    modalPartnerAvail.textContent = recipient.availability || "Flexible";

    // Populate day & timing slots matching recipient's availability
    let slots = storage.getAvailabilitySlots(recipient.availability);
    if (!slots || slots.length === 0) {
      slots = [
        "Weekday Evening (6:00 PM - 8:00 PM)",
        "Weekend Morning (10:00 AM - 12:00 PM)",
        "Weekend Afternoon (2:00 PM - 4:00 PM)",
        "Flexible Timing (Coordinate via Chat)"
      ];
    }
    modalSlotSelect.replaceChildren();
    slots.forEach(slot => {
      const opt = document.createElement("option");
      opt.value = slot;
      opt.textContent = slot;
      modalSlotSelect.appendChild(opt);
    });

    const firstName = recipient.name ? recipient.name.split(" ")[0] : "there";
    modalNote.value = `Hi ${firstName}! I would like to learn ${recipient.teachSkill || "this skill"} from you. Does this proposed day and time work for you?`;
    
    modal.removeAttribute("hidden");
    modal.hidden = false;
    modal.style.display = "flex";
  }

  function closeRequestModal() {
    modal.setAttribute("hidden", "");
    modal.hidden = true;
    modal.style.display = "none";
    targetRecipient = null;
  }

  modalCloseBtn.addEventListener("click", function (e) {
    e.preventDefault();
    closeRequestModal();
  });

  modalCancelBtn.addEventListener("click", function (e) {
    e.preventDefault();
    closeRequestModal();
  });

  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      closeRequestModal();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden && modal.style.display !== "none") {
      closeRequestModal();
    }
  });

  modalForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!targetRecipient) {
      closeRequestModal();
      return;
    }

    // Capture recipient details before closing modal sets targetRecipient to null!
    const recipient = targetRecipient;
    const recipientName = recipient.name;
    const recipientId = recipient.id;
    const recipientSkill = recipient.teachSkill || "Peer Learning";
    const chosenSlot = modalSlotSelect.value || "Flexible Timing";
    const note = modalNote.value.trim();

    storage.addRequest({
      fromId: currentStudent.id,
      toId: recipientId,
      skill: recipientSkill,
      type: currentStudent.teachSkill ? "exchange" : "tutoring",
      proposedSlot: chosenSlot,
      message: note || `I would like to learn ${recipientSkill} at ${chosenSlot}.`
    });

    // Notify recipient
    storage.addNotification(recipientId, {
      title: "New Learning Request",
      message: `${currentStudent.name} proposed a session for ${recipientSkill} (${chosenSlot}).`,
      link: "requests.html"
    });

    closeRequestModal();
    alert(`Request sent to ${recipientName} with proposed time: ${chosenSlot}!`);

    // Switch to sent tab
    activeTab = "sent";
    tabs.forEach(tab => {
      tab.classList.toggle("active", tab.dataset.tab === "sent");
    });
    renderRequests();
  });

  // Check URL parameter `?to=<id>`
  const params = new URLSearchParams(window.location.search);
  const recipientId = params.get("to");

  if (recipientId) {
    const recipient = storage.findStudent(recipientId);

    if (!recipient) {
      alert("That student profile could not be found.");
    } else if (recipient.id === currentStudent.id) {
      alert("You cannot send a learning request to yourself.");
    } else {
      const requests = storage.getRequests();
      const alreadyPending = requests.some(r => {
        return r.fromId === currentStudent.id && r.toId === recipient.id && r.status === "pending";
      });

      if (!alreadyPending) {
        openRequestModal(recipient);
      } else {
        alert("You already have an active pending request sent to " + recipient.name + ".");
        activeTab = "sent";
        tabs.forEach(tab => {
          tab.classList.toggle("active", tab.dataset.tab === "sent");
        });
      }

      window.history.replaceState({}, "", window.location.pathname);
    }
  }

  renderRequests();
});
