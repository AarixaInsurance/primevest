import { BLOG_CATEGORIES, getBlogs, getBlogBySlug, escapeHtml, renderArticleMarkup } from './blog-store.js';

document.addEventListener('DOMContentLoaded', () => {
  const catBar = document.getElementById('blogCatFilter');
  const searchInput = document.getElementById('blogSearchInput');
  const featuredMount = document.getElementById('featuredBlogMount');
  const grid = document.getElementById('blogGrid');
  const emptyEl = document.getElementById('blogEmpty');

  const modal = document.getElementById('blogReaderModal');
  const closeBtn = document.getElementById('readerCloseBtn');
  const readerCategory = document.getElementById('readerCategory');
  const readerThumb = document.getElementById('readerThumb');
  const readerTitle = document.getElementById('readerTitle');
  const readerMeta = document.getElementById('readerMeta');
  const readerBody = document.getElementById('readerBody');

  let activeCat = 'All';

  BLOG_CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab-btn';
    btn.setAttribute('data-cat', cat);
    btn.textContent = cat;
    catBar.appendChild(btn);
  });

  function formatDate(d) {
    if (!d) return '';
    const dt = new Date(d);
    if (Number.isNaN(dt.getTime())) return d;
    return dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function openArticle(post) {
    if (!post) return;
    readerCategory.textContent = post.category;
    readerThumb.src = post.thumbnail || '/blog-thumbs/sip-compounding.svg';
    readerThumb.alt = post.title;
    readerTitle.textContent = post.title;
    readerMeta.textContent = `By ${post.author}  •  ${formatDate(post.publishedDate)}  •  ${post.readTime}`;
    readerBody.innerHTML = renderArticleMarkup(post.content);
    modal.classList.add('open');

    const url = new URL(window.location.href);
    url.searchParams.set('post', post.slug);
    window.history.replaceState({}, '', url);
  }

  function closeArticle() {
    modal.classList.remove('open');
    const url = new URL(window.location.href);
    url.searchParams.delete('post');
    window.history.replaceState({}, '', url);
  }

  closeBtn.addEventListener('click', closeArticle);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeArticle();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeArticle();
  });

  function render() {
    const posts = getBlogs({ includeDrafts: false });
    const q = (searchInput.value || '').trim().toLowerCase();

    const filtered = posts.filter((p) => {
      if (activeCat !== 'All' && p.category !== activeCat) return false;
      if (!q) return true;
      return `${p.title} ${p.description} ${p.category} ${p.author}`.toLowerCase().includes(q);
    });

    featuredMount.innerHTML = '';
    grid.innerHTML = '';

    if (filtered.length === 0) {
      emptyEl.classList.remove('hidden');
      return;
    }
    emptyEl.classList.add('hidden');

    const showFeatured = activeCat === 'All' && !q;
    let gridPosts = filtered;

    if (showFeatured) {
      const feat = filtered.find((p) => p.featured) || filtered[0];
      gridPosts = filtered.filter((p) => p.id !== feat.id);

      featuredMount.innerHTML = `
        <article class="blog-featured">
          <img src="${escapeHtml(feat.thumbnail)}" alt="${escapeHtml(feat.title)}" class="blog-featured-img">
          <div style="padding:28px; display:flex; flex-direction:column; justify-content:center;">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
              <span class="pill pill-gold">Featured Insight</span>
              <span class="pill">${escapeHtml(feat.category)}</span>
            </div>
            <h2 style="font-size:clamp(22px, 2.4vw, 28px); line-height:1.25; margin-bottom:12px;">${escapeHtml(feat.title)}</h2>
            <p style="color:var(--text-2); font-size:14.5px; margin-bottom:18px;">${escapeHtml(feat.description)}</p>
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">
              <span style="font-size:12.5px; color:var(--text-3);">By ${escapeHtml(feat.author)} &bull; ${formatDate(feat.publishedDate)} &bull; ${escapeHtml(feat.readTime)}</span>
              <button type="button" class="btn-primary" data-read-slug="${escapeHtml(feat.slug)}" style="padding:10px 18px; font-size:13.5px;">Read Full Article &rarr;</button>
            </div>
          </div>
        </article>
      `;
    }

    gridPosts.forEach((p) => {
      const card = document.createElement('article');
      card.className = 'blog-card';
      card.innerHTML = `
        <img src="${escapeHtml(p.thumbnail)}" alt="${escapeHtml(p.title)}" class="blog-thumb">
        <div class="blog-body">
          <div class="blog-meta">
            <span class="pill pill-gold">${escapeHtml(p.category)}</span>
            <span>${formatDate(p.publishedDate)} &bull; ${escapeHtml(p.readTime)}</span>
          </div>
          <h3 class="blog-title">${escapeHtml(p.title)}</h3>
          <p class="blog-desc">${escapeHtml(p.description)}</p>
          <div style="display:flex; align-items:center; justify-content:space-between; padding-top:12px; border-top:1px solid var(--border);">
            <span style="font-size:12px; color:var(--text-3);">${escapeHtml(p.author)}</span>
            <button type="button" class="btn-outline" data-read-slug="${escapeHtml(p.slug)}" style="padding:7px 14px; font-size:13px;">Read More</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    document.querySelectorAll('[data-read-slug]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const post = getBlogBySlug(btn.getAttribute('data-read-slug'), { includeDrafts: false });
        openArticle(post);
      });
    });
  }

  catBar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    activeCat = btn.getAttribute('data-cat');
    catBar.querySelectorAll('[data-cat]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });

  searchInput.addEventListener('input', render);
  render();

  const initialSlug = new URLSearchParams(window.location.search).get('post');
  if (initialSlug) {
    const post = getBlogBySlug(initialSlug, { includeDrafts: false });
    if (post) openArticle(post);
  }
});
