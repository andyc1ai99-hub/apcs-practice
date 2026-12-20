(() => {
  let levelIndex = 0;
  let chapterIndex = 0;

  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  function renderMarkdown(markdown) {
    if (!window.marked) return `<pre>${esc(markdown)}</pre>`;
    return window.marked.parse(markdown);
  }

  function renderTutorialV2() {
    const curriculum = window.APCS_CURRICULUM || [];
    const level = curriculum[levelIndex];
    if (!level) return;
    const chapters = level.chapters || [];
    const selected = chapters[chapterIndex] || chapters[0];
    const menu = document.getElementById('tutorial-menu');
    const cards = document.getElementById('tutorial-levels');
    const content = document.getElementById('tutorial-content');
    if (!menu || !cards || !content) return;

    menu.innerHTML = `<button class="tutorial-menu-item syntax-menu-item" data-action="syntax"><strong>語法總覽</strong><small>查詢 Python 指令與寫法</small></button>` +
      curriculum.map((item, index) => `<button class="tutorial-menu-item ${index === levelIndex ? 'active' : ''}" data-level="${index}"><strong>${esc(item.name)}</strong><small>${esc(item.subtitle)}</small></button>`).join('') +
      `<div class="tutorial-chapter-menu"><div class="syntax-menu-category">${esc(level.name)}章節</div>${chapters.map((item, index) => `<button class="tutorial-menu-item chapter-menu-item ${index === chapterIndex ? 'active' : ''}" data-chapter="${index}">${esc(item.title || `第 ${index + 1} 章`)}</button>`).join('') || '<p class="tutorial-empty">教材正在整理中。</p>'}</div>`;
    cards.innerHTML = curriculum.map((item, index) => `<button class="tutorial-level ${index === levelIndex ? 'active' : ''}" data-level="${index}"><strong>${esc(item.name)}</strong><small>${esc(item.subtitle)}</small></button>`).join('');

    const lessons = selected?.lessons || [];
    const sections = selected?.sections || [];
    const sectionContent = sections.map((section, index) => `<section class="tutorial-card tutorial-detail-card tutorial-markdown-card"><span class="chapter-number">${index + 1}</span><div>${renderMarkdown(section)}</div></section>`).join('');
    const lessonContent = lessons.map((lesson, index) => `<section class="tutorial-card tutorial-detail-card"><span class="chapter-number">${String.fromCharCode(65 + index)}</span><div><h3>${esc(lesson.title)}</h3><h4>這是什麼？</h4><p>${esc(lesson.what || lesson.explain)}</p><h4>怎麼寫？</h4><pre><code>${esc(lesson.code)}</code></pre><h4>一步一步想</h4><div class="tutorial-tip">${esc(lesson.walk || lesson.steps).replace(/\n/g, '<br>')}</div><h4>容易犯的錯</h4><div class="tutorial-mistake">${esc(lesson.mistakes)}</div><h4>練習</h4><p class="tutorial-practice">${esc(lesson.practice)}</p></div></section>`).join('');
    const stageBadge = selected?.stage ? `<span class="tutorial-kicker">${esc(selected.stage)}</span>` : '';
    content.innerHTML = selected ? `${stageBadge}<h2>${esc(selected.title)}</h2><section class="chapter-overview"><h3>這一章要學什麼？</h3><p>${esc(selected.goal)}</p><p>建議順序：先理解生活例子與新名詞，再逐行預測程式結果，親手執行並完成練習。看懂範例不等於學會；能自己改寫與解釋，才是真的理解。</p></section><div class="tutorial-chapters">${sectionContent || lessonContent}</div>` : `<h2>${esc(level.name)}</h2><p>這個階段的教材正在整理中。</p>`;

    menu.querySelector('[data-action="syntax"]')?.addEventListener('click', () => {
      document.getElementById('tutorial-section').classList.add('hidden');
      document.getElementById('syntax-section').classList.remove('hidden');
      window.renderSyntax?.();
    });
    [...menu.querySelectorAll('[data-level]'), ...cards.querySelectorAll('[data-level]')].forEach(button => button.addEventListener('click', () => { levelIndex = Number(button.dataset.level); chapterIndex = 0; renderTutorialV2(); }));
    menu.querySelectorAll('[data-chapter]').forEach(button => button.addEventListener('click', () => { chapterIndex = Number(button.dataset.chapter); renderTutorialV2(); }));
  }

  if (!window.renderTutorial) {
    window.renderTutorial = renderTutorialV2;
  }
  document.getElementById('tab-tutorial')?.addEventListener('click', () => {
    document.getElementById('tutorial-menu')?.classList.remove('hidden');
    if (typeof window.renderTutorial === 'function') {
      window.renderTutorial();
    }
  });
})();
