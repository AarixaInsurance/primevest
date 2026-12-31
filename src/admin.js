import {
  BLOG_CATEGORIES,
  getBlogs,
  saveBlog,
  deleteBlog,
  toggleBlogStatus,
  estimateReadTime,
  exportBlogsJson,
  importBlogsJson,
  escapeHtml
} from './blog-store.js';

const PASSCODE_HASH_KEY = 'primevest_admin_hash_v1';
const SESSION_KEY = 'primevest_admin_unlocked';

async function sha256(text) {
  if (window.crypto && window.crypto.subtle) {
    const data = new TextEncoder().encode(text);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic hash for non-HTTPS preview contexts
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

function compressImageToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (file.type === 'image/svg+xml') {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Failed to read SVG image.'));
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 920;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const authGate = document.getElementById('adminAuthGate');
  const workspace = document.getElementById('adminWorkspace');
  const lockBtn = document.getElementById('lockAdminBtn');
  const authForm = document.getElementById('adminAuthForm');
  const authGateTitle = document.getElementById('authGateTitle');
  const authGateDesc = document.getElementById('authGateDesc');
  const authSubmitBtn = document.getElementById('authSubmitBtn');
  const confirmGroup = document.getElementById('confirmPasscodeGroup');
  const confirmInput = document.getElementById('adminPasscodeConfirm');
  const authAlert = document.getElementById('authGateAlert');

  const statusAlert = document.getElementById('adminStatusAlert');
  const form = document.getElementById('blogUploadForm');
  const editIdInput = document.getElementById('editBlogId');
  const editorHeading = document.getElementById('editorHeading');
  const cancelEditBtn = document.getElementById('cancelEditBtn');
  const saveBlogBtn = document.getElementById('saveBlogBtn');
  const resetFormBtn = document.getElementById('resetBlogFormBtn');

  const titleInput = document.getElementById('blogTitleInput');
  const descInput = document.getElementById('blogDescInput');
  const catInput = document.getElementById('blogCategoryInput');
  const authorInput = document.getElementById('blogAuthorInput');
  const dateInput = document.getElementById('blogDateInput');
  const readTimeInput = document.getElementById('blogReadTimeInput');
  const statusInput = document.getElementById('blogStatusInput');
  const featuredInput = document.getElementById('blogFeaturedInput');
  const contentInput = document.getElementById('blogContentInput');

  const dropzone = document.getElementById('thumbDropzone');
  const fileInput = document.getElementById('blogThumbFile');
  const thumbUrlInput = document.getElementById('blogThumbUrlInput');
  const previewBox = document.getElementById('thumbPreviewBox');
  const previewImg = document.getElementById('thumbPreviewImg');

  const tbody = document.getElementById('adminBlogsTbody');
  const searchInput = document.getElementById('adminSearchInput');
  const exportBtn = document.getElementById('exportJsonBtn');
  const importInput = document.getElementById('importJsonInput');

  let currentThumbData = '';

  BLOG_CATEGORIES.forEach((c) => {
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    catInput.appendChild(opt);
  });

  function showStatus(msg, type = 'success') {
    statusAlert.className = `alert ${type === 'error' ? 'alert-error' : 'alert-success'}`;
    statusAlert.textContent = msg;
    statusAlert.classList.remove('hidden');
    setTimeout(() => statusAlert.classList.add('hidden'), 4500);
  }

  function updateAuthUI() {
    const hasHash = Boolean(localStorage.getItem(PASSCODE_HASH_KEY));
    const unlocked = sessionStorage.getItem(SESSION_KEY) === '1';

    if (unlocked && hasHash) {
      authGate.classList.add('hidden');
      workspace.classList.remove('hidden');
      lockBtn.classList.remove('hidden');
      renderTable();
      return;
    }

    authGate.classList.remove('hidden');
    workspace.classList.add('hidden');
    lockBtn.classList.add('hidden');

    if (!hasHash) {
      authGateTitle.textContent = 'Set Up Admin Passcode';
      authGateDesc.textContent = 'First-time setup: create a local admin passcode (stored securely as a SHA-256 hash in this browser) to protect the Blog Studio.';
      confirmGroup.classList.remove('hidden');
      confirmInput.required = true;
      authSubmitBtn.innerHTML = '<i class="bi bi-shield-check"></i> Save Passcode &amp; Open Studio';
    } else {
      authGateTitle.textContent = 'Unlock Blog Studio';
      authGateDesc.textContent = 'Enter your admin passcode to upload, edit, or publish blog articles.';
      confirmGroup.classList.add('hidden');
      confirmInput.required = false;
      authSubmitBtn.innerHTML = '<i class="bi bi-unlock"></i> Unlock Admin Studio';
    }
  }

  authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const pass = document.getElementById('adminPasscode').value;
    const existingHash = localStorage.getItem(PASSCODE_HASH_KEY);

    if (!existingHash) {
      if (pass !== confirmInput.value) {
        authAlert.className = 'alert alert-error';
        authAlert.textContent = 'Passcodes do not match. Please re-enter.';
        authAlert.classList.remove('hidden');
        return;
      }
      const hash = await sha256(pass);
      localStorage.setItem(PASSCODE_HASH_KEY, hash);
      sessionStorage.setItem(SESSION_KEY, '1');
      authAlert.classList.add('hidden');
      authForm.reset();
      updateAuthUI();
      return;
    }

    const enteredHash = await sha256(pass);
    if (enteredHash !== existingHash) {
      authAlert.className = 'alert alert-error';
      authAlert.textContent = 'Incorrect passcode. Please try again.';
      authAlert.classList.remove('hidden');
      return;
    }

    sessionStorage.setItem(SESSION_KEY, '1');
    authAlert.classList.add('hidden');
    authForm.reset();
    updateAuthUI();
  });

  lockBtn.addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_KEY);
    updateAuthUI();
  });

  function setPreview(src) {
    currentThumbData = src || '';
    if (currentThumbData) {
      previewImg.src = currentThumbData;
      previewBox.style.display = 'block';
    } else {
      previewImg.src = '';
      previewBox.style.display = 'none';
    }
  }

  async function handleFile(file) {
    if (!file) return;
    try {
      const compressed = await compressImageToDataUrl(file);
      thumbUrlInput.value = '';
      setPreview(compressed);
    } catch (err) {
      showStatus(err.message || 'Could not process selected image.', 'error');
    }
  }

  dropzone.addEventListener('click', () => fileInput.click());
  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  });
  fileInput.addEventListener('change', () => {
    if (fileInput.files && fileInput.files[0]) {
      handleFile(fileInput.files[0]);
    }
  });

  thumbUrlInput.addEventListener('input', () => {
    const val = thumbUrlInput.value.trim();
    if (val) setPreview(val);
  });

  contentInput.addEventListener('input', () => {
    if (!editIdInput.value) {
      readTimeInput.placeholder = estimateReadTime(contentInput.value);
    }
  });

  function resetEditor() {
    form.reset();
    editIdInput.value = '';
    editorHeading.textContent = 'Upload New Blog Article';
    saveBlogBtn.innerHTML = '<i class="bi bi-cloud-arrow-up"></i> Publish Blog Article';
    cancelEditBtn.classList.add('hidden');
    authorInput.value = 'Pushpendra Kr Verma';
    dateInput.value = new Date().toISOString().slice(0, 10);
    setPreview('');
  }

  cancelEditBtn.addEventListener('click', resetEditor);
  resetFormBtn.addEventListener('click', resetEditor);
  dateInput.value = new Date().toISOString().slice(0, 10);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    try {
      const thumb = currentThumbData || thumbUrlInput.value.trim() || '/blog-thumbs/sip-compounding.svg';
      const saved = saveBlog({
        id: editIdInput.value || undefined,
        title: titleInput.value,
        description: descInput.value,
        thumbnail: thumb,
        category: catInput.value,
        author: authorInput.value,
        publishedDate: dateInput.value,
        readTime: readTimeInput.value.trim() || estimateReadTime(contentInput.value),
        status: statusInput.value,
        featured: featuredInput.checked,
        content: contentInput.value
      });
      showStatus(`Saved "${saved.title}" (${saved.status}).`);
      resetEditor();
      renderTable();
    } catch (err) {
      showStatus(err.message || 'Unable to save blog post.', 'error');
    }
  });

  function renderTable() {
    const all = getBlogs({ includeDrafts: true });
    const q = (searchInput.value || '').trim().toLowerCase();

    document.getElementById('kpiTotalBlogs').textContent = String(all.length);
    document.getElementById('kpiPublishedBlogs').textContent = String(all.filter((b) => b.status === 'published').length);
    document.getElementById('kpiDraftBlogs').textContent = String(all.filter((b) => b.status === 'draft').length);

    const list = all.filter((b) => !q || `${b.title} ${b.category} ${b.author}`.toLowerCase().includes(q));
    tbody.innerHTML = '';

    if (list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:var(--text-3); padding:28px;">No articles found.</td></tr>';
      return;
    }

    list.forEach((b) => {
      const tr = document.createElement('tr');
      const statusBadge = b.status === 'published'
        ? '<span class="pill pill-success">Published</span>'
        : '<span class="pill pill-muted">Draft</span>';
      const featBadge = b.featured ? ' <span class="pill pill-gold">Featured</span>' : '';
      tr.innerHTML = `
        <td><img src="${escapeHtml(b.thumbnail)}" alt="" style="width:84px; height:48px; object-fit:cover; border-radius:6px; display:block;"></td>
        <td>
          <strong>${escapeHtml(b.title)}</strong>${featBadge}
          <div style="font-size:12.5px; color:var(--text-3); max-width:340px;">${escapeHtml(b.description)}</div>
        </td>
        <td><span class="pill">${escapeHtml(b.category)}</span></td>
        <td style="white-space:nowrap;">${escapeHtml(b.publishedDate)}</td>
        <td>${statusBadge}</td>
        <td>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn-outline" style="padding:5px 10px; font-size:12px;" data-edit="${escapeHtml(b.id)}">Edit</button>
            <button type="button" class="btn-outline" style="padding:5px 10px; font-size:12px;" data-toggle="${escapeHtml(b.id)}">${b.status === 'published' ? 'Unpublish' : 'Publish'}</button>
            <button type="button" class="btn-danger-outline" style="padding:5px 10px; font-size:12px;" data-delete="${escapeHtml(b.id)}">Delete</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll('[data-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const post = getBlogs({ includeDrafts: true }).find((p) => p.id === btn.getAttribute('data-edit'));
        if (!post) return;
        editIdInput.value = post.id;
        titleInput.value = post.title;
        descInput.value = post.description;
        catInput.value = post.category;
        authorInput.value = post.author;
        dateInput.value = post.publishedDate;
        readTimeInput.value = post.readTime;
        statusInput.value = post.status;
        featuredInput.checked = Boolean(post.featured);
        contentInput.value = post.content;
        thumbUrlInput.value = post.thumbnail.startsWith('data:') ? '' : post.thumbnail;
        setPreview(post.thumbnail);
        editorHeading.textContent = `Editing: ${post.title}`;
        saveBlogBtn.innerHTML = '<i class="bi bi-check2-circle"></i> Update Blog Article';
        cancelEditBtn.classList.remove('hidden');
        window.scrollTo({ top: 180, behavior: 'smooth' });
      });
    });

    tbody.querySelectorAll('[data-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const updated = toggleBlogStatus(btn.getAttribute('data-toggle'));
        if (updated) {
          showStatus(`"${updated.title}" marked as ${updated.status}.`);
          renderTable();
        }
      });
    });

    tbody.querySelectorAll('[data-delete]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-delete');
        if (deleteBlog(id)) {
          showStatus('Blog article deleted.');
          renderTable();
        }
      });
    });
  }

  searchInput.addEventListener('input', renderTable);

  exportBtn.addEventListener('click', () => {
    const blob = new Blob([exportBlogsJson()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `primevest-blogs-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  importInput.addEventListener('change', async () => {
    const file = importInput.files && importInput.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      const count = importBlogsJson(text);
      showStatus(`Imported ${count} blog articles.`);
      renderTable();
    } catch (err) {
      showStatus(err.message || 'Import failed.', 'error');
    } finally {
      importInput.value = '';
    }
  });

  updateAuthUI();
});
