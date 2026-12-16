const messages = [
  { sender: "Google Workspace", initials: "GW", color: "#6c86df", subject: "Your workspace activity report", preview: "A summary of recent changes across your workspace...", time: "10:42 AM", unread: true, starred: true, folder: "inbox" },
  { sender: "Figma", initials: "Fi", color: "#e98569", subject: "Alex mentioned you in a comment", preview: "Can you take a look at the latest dashboard screens?", time: "9:18 AM", unread: true, starred: false, folder: "inbox" },
  { sender: "Linear", initials: "Li", color: "#735fd2", subject: "3 issues completed this week", preview: "Here is a quick update on engineering progress...", time: "8:05 AM", unread: true, starred: false, folder: "inbox" },
  { sender: "Maya Chen", initials: "MC", color: "#56a59d", subject: "Re: Project kickoff", preview: "I've added the agenda and updated the timeline.", time: "Yesterday", unread: false, starred: true, folder: "inbox" },
  { sender: "Stripe", initials: "S", color: "#7a78d1", subject: "Your monthly invoice is ready", preview: "View and download your invoice for August.", time: "Yesterday", unread: false, starred: false, folder: "inbox" },
  { sender: "Noah Williams", initials: "NW", color: "#d18b66", subject: "Coffee next week?", preview: "Would Tuesday afternoon work for you?", time: "Aug 28", unread: false, starred: false, folder: "inbox" },
  { sender: "Notion", initials: "N", color: "#3f4a57", subject: "New comment in Brand Guidelines", preview: "Sofia left 2 comments on the visual identity page.", time: "Aug 28", unread: false, starred: true, folder: "inbox" },
  { sender: "Airtable", initials: "Ai", color: "#e3ad55", subject: "Weekly content calendar", preview: "Your team has 14 scheduled updates this week.", time: "Aug 27", unread: false, starred: false, folder: "inbox" },
  { sender: "Sophie Martin", initials: "SM", color: "#a56899", subject: "Design system feedback", preview: "Thanks for the review. I have shared my notes.", time: "Aug 26", unread: false, starred: false, folder: "inbox" },
  { sender: "Webflow", initials: "W", color: "#5b91ce", subject: "Your site has been published", preview: "The new marketing site is now live.", time: "Aug 25", unread: false, starred: false, folder: "inbox" },
  { sender: "GitHub", initials: "GH", color: "#2f3946", subject: "A pull request was merged", preview: "copilot305/super-umbrella#12 was merged successfully.", time: "Aug 24", unread: false, starred: false, folder: "inbox" },
  { sender: "Olivia Park", initials: "OP", color: "#7283bd", subject: "Team offsite details", preview: "Here are the hotel and travel details for next month.", time: "Aug 23", unread: false, starred: false, folder: "inbox" }
];

let activeFolder = "inbox";
const mailList = document.getElementById("mailList");
const folderTitle = document.getElementById("folderTitle");

function visibleMessages() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  return messages.filter((message) => {
    const folderMatch = activeFolder === "all" || message.folder === activeFolder ||
      (activeFolder === "starred" && message.starred);
    const searchMatch = !query || `${message.sender} ${message.subject} ${message.preview}`.toLowerCase().includes(query);
    return folderMatch && searchMatch;
  });
}

function renderMessages() {
  const visible = visibleMessages();
  mailList.innerHTML = visible.map((message, index) => `
    <article class="mail-row ${message.unread ? "unread" : ""}" data-index="${messages.indexOf(message)}">
      <input class="row-check" type="checkbox" aria-label="Select ${message.sender}">
      <div class="sender-avatar" style="background:${message.color}">${message.initials}</div>
      <div class="sender">${message.sender}</div>
      <div class="subject-wrap">
        <span class="subject">${message.subject}</span>
        <span class="preview">${message.preview}</span>
      </div>
      <time class="time">${message.time}</time>
      <button class="star-button ${message.starred ? "active" : ""}" aria-label="${message.starred ? "Unstar" : "Star"}" title="${message.starred ? "Unstar" : "Star"}">${message.starred ? "★" : "☆"}</button>
    </article>
  `).join("");

  if (!visible.length) {
    mailList.innerHTML = '<div style="padding:40px 34px;color:#9aa2b1">No messages found.</div>';
  }
}

document.querySelectorAll(".folder-item[data-folder]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".folder-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFolder = button.dataset.folder;
    folderTitle.textContent = button.dataset.folder === "all" ? "All mail" : button.querySelector(".folder-name").textContent.trim();
    document.querySelector(".select-control").classList.remove("checked");
    renderMessages();
  });
});

document.getElementById("searchInput").addEventListener("input", renderMessages);

mailList.addEventListener("click", (event) => {
  const row = event.target.closest(".mail-row");
  if (!row) return;
  const message = messages[Number(row.dataset.index)];

  if (event.target.classList.contains("star-button")) {
    event.stopPropagation();
    message.starred = !message.starred;
    renderMessages();
    return;
  }
  if (event.target.classList.contains("row-check")) {
    row.classList.toggle("selected", event.target.checked);
    return;
  }
  message.unread = false;
  row.classList.remove("unread");
});

document.getElementById("selectAll").addEventListener("click", (event) => {
  event.currentTarget.classList.toggle("checked");
  const checked = event.currentTarget.classList.contains("checked");
  document.querySelectorAll(".row-check").forEach((check) => {
    check.checked = checked;
    check.closest(".mail-row").classList.toggle("selected", checked);
  });
});

document.getElementById("refreshButton").addEventListener("click", () => {
  showToast("Inbox refreshed");
});

const composeModal = document.getElementById("composeModal");
document.getElementById("composeButton").addEventListener("click", () => {
  composeModal.hidden = false;
  document.getElementById("recipient").focus();
});
document.getElementById("closeCompose").addEventListener("click", () => { composeModal.hidden = true; });
document.getElementById("minimizeCompose").addEventListener("click", () => { composeModal.hidden = true; });

document.getElementById("composeForm").addEventListener("submit", (event) => {
  event.preventEventDefault?.();
  event.preventDefault();
  composeModal.hidden = true;
  event.currentTarget.reset();
  showToast("Message sent");
});

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.getElementById("searchInput").focus();
  }
  if (event.key === "Escape") composeModal.hidden = true;
});

renderMessages();
