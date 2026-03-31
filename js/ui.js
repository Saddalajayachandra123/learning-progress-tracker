const UI = {
  categoryClass(cat) {
    const map = { Frontend: 'frontend', Backend: 'backend', DSA: 'dsa', Database: 'database', Other: 'other' };
    return map[cat] || 'other';
  },

  diffClass(diff) {
    const map = { Easy: 'easy', Medium: 'medium', Hard: 'hard' };
    return map[diff] || 'easy';
  },

  statusClass(status) {
    if (status === 'Completed') return 's-completed';
    if (status === 'In Progress') return 's-inprogress';
    return 's-notstarted';
  },

  formatDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  },

  renderTable(topics, filter = 'All', search = '') {
    const tbody = document.getElementById('topicBody');
    const empty = document.getElementById('emptyState');
    const table = document.getElementById('topicTable');

    let filtered = topics;

    if (filter !== 'All') {
      filtered = filtered.filter(t => t.category === filter);
    }

    if (search.trim()) {
      filtered = filtered.filter(t => t.topicName.toLowerCase().includes(search.toLowerCase()));
    }

    tbody.innerHTML = '';

    if (filtered.length === 0) {
      table.classList.add('hidden');
      empty.classList.remove('hidden');
      return;
    }

    table.classList.remove('hidden');
    empty.classList.add('hidden');

    filtered.forEach((topic, index) => {
      const tr = document.createElement('tr');
      tr.classList.add('row-animate');

      const isNear = Progress.isDeadlineNear(topic.deadline);
      const isPassed = Progress.isDeadlinePassed(topic.deadline) && topic.status !== 'Completed';

      if (isNear || isPassed) tr.classList.add('deadline-warn');

      tr.innerHTML = `
        <td>${index + 1}</td>
        <td class="topic-name">${topic.topicName}</td>
        <td><span class="badge badge-${this.categoryClass(topic.category)}">${topic.category}</span></td>
        <td><span class="diff-${this.diffClass(topic.difficulty)}">${topic.difficulty}</span></td>
        <td>${this.formatDate(topic.deadline)}</td>
        <td>
          <select class="status-select ${this.statusClass(topic.status)}" data-id="${topic.id}">
            <option ${topic.status === 'Not Started' ? 'selected' : ''}>Not Started</option>
            <option ${topic.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
            <option ${topic.status === 'Completed' ? 'selected' : ''}>Completed</option>
          </select>
        </td>
        <td>
          <div class="action-btns">
            <button class="btn-edit" data-id="${topic.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button class="btn-delete" data-id="${topic.id}" title="Delete"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      `;

      tbody.appendChild(tr);
    });
  },

  fillEditForm(topic) {
    document.getElementById('editId').value = topic.id;
    document.getElementById('topicName').value = topic.topicName;
    document.getElementById('category').value = topic.category;
    document.getElementById('difficulty').value = topic.difficulty;
    document.getElementById('status').value = topic.status;
    document.getElementById('deadline').value = topic.deadline || '';
    document.getElementById('formTitle').innerHTML = '<i class="fa-solid fa-pen"></i> Edit Topic';
    document.getElementById('submitBtn').innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Save Changes';
    document.getElementById('cancelEdit').classList.remove('hidden');
    document.getElementById('topicForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
  },

  resetForm() {
    document.getElementById('topicForm').reset();
    document.getElementById('editId').value = '';
    document.getElementById('formTitle').innerHTML = '<i class="fa-solid fa-plus"></i> Add New Topic';
    document.getElementById('submitBtn').innerHTML = '<i class="fa-solid fa-plus"></i> Add Topic';
    document.getElementById('cancelEdit').classList.add('hidden');
  },

  launchConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#3b82f6', '#22c55e', '#f97316', '#ef4444', '#a855f7', '#eab308'];

    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('div');
      piece.classList.add('confetti-piece');
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
      piece.style.animationDelay = Math.random() * 0.5 + 's';
      piece.style.width = (Math.random() * 8 + 5) + 'px';
      piece.style.height = (Math.random() * 8 + 5) + 'px';
      container.appendChild(piece);
    }

    setTimeout(() => { container.innerHTML = ''; }, 3500);
  },

  showModal(message, onConfirm) {
    document.getElementById('modalMessage').textContent = message;
    document.getElementById('modalOverlay').classList.remove('hidden');

    const confirmBtn = document.getElementById('confirmDelete');
    const cancelBtn = document.getElementById('cancelDelete');

    const close = () => {
      document.getElementById('modalOverlay').classList.add('hidden');
      confirmBtn.replaceWith(confirmBtn.cloneNode(true));
      cancelBtn.replaceWith(cancelBtn.cloneNode(true));
    };

    document.getElementById('confirmDelete').addEventListener('click', () => {
      onConfirm();
      close();
    });

    document.getElementById('cancelDelete').addEventListener('click', close);
  },

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.querySelector('#themeToggle i');
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
};
