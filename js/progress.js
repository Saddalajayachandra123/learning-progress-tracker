const Progress = {
  calculate(topics) {
    const total = topics.length;
    const completed = topics.filter(t => t.status === 'Completed').length;
    const inprogress = topics.filter(t => t.status === 'In Progress').length;
    const pending = topics.filter(t => t.status === 'Not Started').length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, inprogress, pending, percent };
  },

  update(topics) {
    const { total, completed, inprogress, pending, percent } = this.calculate(topics);

    document.getElementById('totalCount').textContent = total;
    document.getElementById('completedCount').textContent = completed;
    document.getElementById('inprogressCount').textContent = inprogress;
    document.getElementById('pendingCount').textContent = pending;
    document.getElementById('progressPercent').textContent = percent + '%';

    const bar = document.getElementById('progressBar');
    bar.style.width = '0%';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bar.style.width = percent + '%';
      });
    });
  },

  isDeadlineNear(deadline) {
    if (!deadline) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(deadline);
    const diff = (due - today) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 2;
  },

  isDeadlinePassed(deadline) {
    if (!deadline) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(deadline) < today;
  }
};
