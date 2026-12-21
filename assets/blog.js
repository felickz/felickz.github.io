const toggle = document.getElementById('theme-toggle');
const root = document.documentElement;

function updateThemeLabel() {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  toggle.title = 'Switch to ' + next + ' mode';
  toggle.setAttribute('aria-label', toggle.title);
}

updateThemeLabel();
toggle.hidden = false;
toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  updateThemeLabel();
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch {
    // Storage may be disabled. Keep the selected theme for this page.
  }
});

const filters = document.querySelector('.filters');
if (filters) {
  const posts = document.querySelectorAll('.post-list li');
  const buttons = filters.querySelectorAll('button');
  filters.hidden = false;
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const item of buttons) item.setAttribute('aria-pressed', item === button);
      let count = 0;
      for (const post of posts) {
        post.hidden = !!button.value && !JSON.parse(post.dataset.categories).includes(button.value);
        if (!post.hidden) count++;
      }
      document.getElementById('post-count').textContent = count + (count === 1 ? ' post' : ' posts');
    });
  }
}
