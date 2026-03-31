const Storage = {
  getTopics() {
    return JSON.parse(localStorage.getItem('lpt_topics') || '[]');
  },

  saveTopics(topics) {
    localStorage.setItem('lpt_topics', JSON.stringify(topics));
  },

  getTheme() {
    return localStorage.getItem('lpt_theme') || 'light';
  },

  saveTheme(theme) {
    localStorage.setItem('lpt_theme', theme);
  }
};
