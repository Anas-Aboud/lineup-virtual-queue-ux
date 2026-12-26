const queueData = [
  { name: "Pharmacy", location: "Al Rawdah", distance: 0.4, people: 12, wait: 24, icon: "Rx", tone: "blue" },
  { name: "Student Services", location: "University campus", distance: 0.8, people: 7, wait: 14, icon: "SS", tone: "violet" },
  { name: "Library", location: "Central branch", distance: 1.1, people: 4, wait: 8, icon: "Li", tone: "amber" },
  { name: "Cafeteria", location: "North hall", distance: 1.4, people: 15, wait: 18, icon: "Ca", tone: "green" },
  { name: "Restaurant", location: "City center", distance: 2.2, people: 19, wait: 32, icon: "Re", tone: "red" },
  { name: "Cafe", location: "Waterfront", distance: 2.8, people: 6, wait: 11, icon: "Cf", tone: "pink" },
];

const queueList = document.getElementById("queue-list");
const queueCount = document.getElementById("queue-count");
const searchInput = document.getElementById("queue-search");
const dialog = document.getElementById("queue-dialog");
const activeQueueContainer = document.getElementById("active-queue");
const activeBadge = document.getElementById("active-badge");
let activeSort = "near";
let selectedQueue;
let joinedQueue;

function renderQueues() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const filtered = queueData
    .filter((queue) => queue.name.toLowerCase().includes(searchTerm))
    .sort((first, second) => activeSort === "wait" ? first.wait - second.wait : first.distance - second.distance);

  queueList.replaceChildren();
  queueCount.textContent = `${filtered.length} queue${filtered.length === 1 ? "" : "s"}`;

  filtered.forEach((queue) => {
    const card = document.createElement("article");
    card.className = "queue-card";
    card.innerHTML = `
      <span class="queue-icon ${queue.tone}" aria-hidden="true">${queue.icon}</span>
      <div class="queue-copy">
        <h4>${queue.name}</h4>
        <p>${queue.location} · ${queue.distance.toFixed(1)} km</p>
        <div class="queue-meta"><span>${queue.people} ahead</span><span>${queue.wait} min wait</span></div>
      </div>
      <button type="button" aria-label="View ${queue.name} queue">View</button>
    `;
    card.querySelector("button").addEventListener("click", () => openQueue(queue));
    queueList.appendChild(card);
  });

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "search-empty";
    empty.textContent = "No queues match that search.";
    queueList.appendChild(empty);
  }
}

function openQueue(queue) {
  selectedQueue = queue;
  const join = document.getElementById("confirm-join");
  join.disabled = Boolean(joinedQueue);
  join.textContent = joinedQueue === queue ? "Already joined" : joinedQueue ? "Leave your current queue first" : "Join this queue";
  document.getElementById("dialog-name").textContent = queue.name;
  document.getElementById("dialog-location").textContent = `${queue.location} · ${queue.distance.toFixed(1)} km away`;
  document.getElementById("dialog-people").textContent = queue.people;
  document.getElementById("dialog-wait").textContent = `${queue.wait} min`;
  const icon = document.getElementById("dialog-icon");
  icon.textContent = queue.icon;
  icon.className = `dialog-icon ${queue.tone}`;
  dialog.showModal();
}

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach((screen) => screen.classList.toggle("active", screen.id === screenId));
  document.querySelectorAll(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.screen === screenId));
}

document.querySelectorAll(".sort-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeSort = button.dataset.sort;
    document.querySelectorAll(".sort-chip").forEach((chip) => chip.classList.remove("active"));
    button.classList.add("active");
    renderQueues();
  });
});

document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => showScreen(button.dataset.screen));
});

document.querySelector(".browse-button").addEventListener("click", () => showScreen("queues-screen"));
document.querySelector(".mobile-brand").addEventListener("click", (event) => {
  event.preventDefault();
  showScreen("queues-screen");
});
searchInput.addEventListener("input", renderQueues);

document.getElementById("confirm-join").addEventListener("click", () => {
  joinedQueue = selectedQueue;
  dialog.close();
  activeBadge.hidden = false;
  renderActiveQueue();
  showScreen("my-queues-screen");
});

function renderActiveQueue() {
  activeQueueContainer.className = "active-queue-card";
  activeQueueContainer.innerHTML = `
    <div class="active-card-top">
      <span class="queue-icon ${joinedQueue.tone}" aria-hidden="true">${joinedQueue.icon}</span>
      <div><p>YOU ARE IN LINE FOR</p><h3>${joinedQueue.name}</h3><span>${joinedQueue.location}</span></div>
    </div>
    <div class="position-ring"><span>Position</span><strong>${joinedQueue.people + 1}</strong><small>of ${joinedQueue.people + 8}</small></div>
    <div class="progress-copy"><span>Estimated wait</span><strong>${joinedQueue.wait} minutes</strong></div>
    <div class="progress-track"><span style="width: 38%"></span></div>
    <p class="update-note"><span></span> Position updates are simulated</p>
    <button type="button" class="leave-button">Leave queue</button>
  `;
  activeQueueContainer.querySelector(".leave-button").addEventListener("click", () => {
    joinedQueue = undefined;
    activeBadge.hidden = true;
    activeQueueContainer.className = "active-queue-empty";
    activeQueueContainer.innerHTML = `
      <span class="empty-icon" aria-hidden="true">✓</span>
      <h3>Queue left</h3>
      <p>The simulated queue was removed. Browse available queues to try another flow.</p>
      <button type="button" class="browse-button">Browse queues</button>
    `;
    activeQueueContainer.querySelector(".browse-button").addEventListener("click", () => showScreen("queues-screen"));
  });
}

renderQueues();
