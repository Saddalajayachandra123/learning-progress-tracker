let topics = Storage.getTopics();
let activeFilter = 'All';
let searchQuery = '';

function refresh() {
  UI.renderTable(topics, activeFilter, searchQuery);
  Progress.update(topics);
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

document.getElementById('topicForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const editId = document.getElementById('editId').value;
  const topicName = document.getElementById('topicName').value.trim();
  const category = document.getElementById('category').value;
  const difficulty = document.getElementById('difficulty').value;
  const status = document.getElementById('status').value;
  const deadline = document.getElementById('deadline').value;

  if (!topicName) return;

  if (editId) {
    const idx = topics.findIndex(t => t.id === editId);
    if (idx !== -1) {
      topics[idx] = { ...topics[idx], topicName, category, difficulty, status, deadline };
    }
  } else {
    topics.push({ id: generateId(), topicName, category, difficulty, status, deadline });
  }

  Storage.saveTopics(topics);
  UI.resetForm();
  refresh();

  if (status === 'Completed') UI.launchConfetti();
});

document.getElementById('cancelEdit').addEventListener('click', function () {
  UI.resetForm();
});

document.getElementById('topicBody').addEventListener('change', function (e) {
  if (!e.target.classList.contains('status-select')) return;

  const id = e.target.dataset.id;
  const newStatus = e.target.value;
  const idx = topics.findIndex(t => t.id === id);

  if (idx !== -1) {
    topics[idx].status = newStatus;
    Storage.saveTopics(topics);
    refresh();
    if (newStatus === 'Completed') UI.launchConfetti();
  }
});

document.getElementById('topicBody').addEventListener('click', function (e) {
  const editBtn = e.target.closest('.btn-edit');
  const deleteBtn = e.target.closest('.btn-delete');

  if (editBtn) {
    const id = editBtn.dataset.id;
    const topic = topics.find(t => t.id === id);
    if (topic) UI.fillEditForm(topic);
  }

  if (deleteBtn) {
    const id = deleteBtn.dataset.id;
    const topic = topics.find(t => t.id === id);
    if (!topic) return;

    UI.showModal(`Delete "${topic.topicName}"? This cannot be undone.`, () => {
      topics = topics.filter(t => t.id !== id);
      Storage.saveTopics(topics);
      refresh();
    });
  }
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    activeFilter = this.dataset.filter;
    refresh();
  });
});

document.getElementById('searchInput').addEventListener('input', function () {
  searchQuery = this.value;
  refresh();
});

document.getElementById('themeToggle').addEventListener('click', function () {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  UI.applyTheme(next);
  Storage.saveTheme(next);
});

(function init() {
  const savedTheme = Storage.getTheme();
  UI.applyTheme(savedTheme);
  refresh();
})();
