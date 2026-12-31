// Shared Blog Store for Primevest (LocalStorage + Curated Seed Articles + JSON Export/Import)

const STORAGE_KEY = 'primevest_blogs_v1';

export const BLOG_CATEGORIES = [
  'Mutual Funds',
  'SIP & Wealth',
  'Tax Planning',
  'Market Insights',
  'Asset Allocation',
  'Investor Awareness'
];

export const SEED_BLOGS = [
  {
    id: 'seed-sip-benefits',
    slug: 'top-benefits-of-sip-in-mutual-funds',
    title: 'Top Benefits of SIP in Mutual Funds for Long-Term Goals',
    description: 'How Systematic Investment Plans help families build wealth steadily through rupee cost averaging, financial discipline, and compounding.',
    thumbnail: '/blog-thumbs/sip-compounding.svg',
    category: 'SIP & Wealth',
    author: 'Pushpendra Kr Verma',
    publishedDate: '2026-11-18',
    readTime: '4 min read',
    featured: true,
    status: 'published',
    content: `Systematic Investment Plans (SIPs) allow investors to allocate a fixed amount into a mutual fund scheme at regular intervals—typically monthly—without needing to time market highs and lows.

## 1. Rupee Cost Averaging
When equity markets dip, a fixed SIP installment automatically buys more units. When markets rise, it buys fewer units. Over multi-year cycles, this helps average out the cost per unit and reduces the stress of guessing market entry points.

## 2. Disciplined Savings Habit
Linking an automated e-NACH mandate right after your monthly salary credit ensures investing happens before discretionary spending. Even modest amounts started early can grow meaningfully over 10 to 20 years.

## 3. Flexibility & Step-Up Power
As income rises, increasing your monthly SIP by 5% to 10% every year accelerates goal readiness for milestones like children's higher education or retirement.

- Start with a realistic monthly amount aligned to your cash flow
- Match the scheme category to your holding horizon
- Review your folio annually rather than reacting to short-term market headlines`
  },
  {
    id: 'seed-growth-vs-value',
    slug: 'growth-vs-value-investing-which-approach-fits',
    title: 'Growth vs. Value Investing: Understanding Both Styles',
    description: 'A clear guide to how growth-oriented and value-oriented mutual fund strategies behave across changing market cycles.',
    thumbnail: '/blog-thumbs/growth-vs-value.svg',
    category: 'Mutual Funds',
    author: 'Pushpendra Kr Verma',
    publishedDate: '2026-11-05',
    readTime: '5 min read',
    featured: false,
    status: 'published',
    content: `Equity mutual fund managers often lean toward growth investing, value investing, or a blend of both styles. Understanding the difference helps investors set realistic expectations during different market phases.

## What Is Growth Investing?
Growth strategies focus on businesses expected to expand revenues and earnings faster than the broader economy. Such companies frequently trade at higher valuation multiples because investors anticipate sustained future profit growth.

## What Is Value Investing?
Value strategies seek fundamentally sound businesses temporarily trading below their estimated intrinsic worth due to cyclical headwinds or short-term sentiment.

## Why Blending Styles Helps
Growth and value rarely outperform in the exact same year. Holding a diversified mix aligned with your risk profile and a 5+ year horizon helps smooth out style-specific cycles.`
  },
  {
    id: 'seed-asset-allocation',
    slug: 'asset-allocation-and-risk-alignment',
    title: 'Asset Allocation: Balancing Growth & Stability Across Life Stages',
    description: 'Why aligning Equity, Hybrid, and Debt categories to your goal timeline matters more than chasing last year’s top performer.',
    thumbnail: '/blog-thumbs/asset-allocation.svg',
    category: 'Asset Allocation',
    author: 'Pushpendra Kr Verma',
    publishedDate: '2026-10-22',
    readTime: '4 min read',
    featured: false,
    status: 'published',
    content: `Every family holds goals with different timelines—an emergency fund needed tomorrow, a car upgrade in three years, and retirement two decades away. Using the same mutual fund category for all three creates unnecessary risk.

## Matching Horizon to Category
- Short-term reserves (under 3 years): Liquid, Overnight, or Short Duration Debt funds prioritize stability and liquidity
- Medium-term milestones (3 to 5 years): Hybrid or Balanced Advantage schemes moderate equity swings
- Long-term wealth (5+ years): Diversified Equity categories benefit from multi-year compounding

## Periodic Rebalancing
Once a year, reviewing whether your equity allocation has drifted far above or below your comfort band keeps portfolio risk aligned with your life stage.`
  },
  {
    id: 'seed-elss-tax',
    slug: 'elss-tax-saving-and-regime-planning',
    title: 'ELSS Tax-Saving Funds & Choosing Your Tax Regime Wisely',
    description: 'Understanding the 3-year statutory lock-in of ELSS schemes and how to evaluate New vs. Old tax regimes before March.',
    thumbnail: '/blog-thumbs/tax-elss.svg',
    category: 'Tax Planning',
    author: 'Pushpendra Kr Verma',
    publishedDate: '2026-10-10',
    readTime: '4 min read',
    featured: false,
    status: 'published',
    content: `Equity Linked Savings Schemes (ELSS) combine diversified equity exposure with Section 80C tax deductions under the Old Tax Regime, carrying the shortest statutory lock-in (3 years) among 80C instruments.

## Key Points to Remember
- Under the Old Tax Regime, investments up to ₹1,50,000 qualify under Section 80C
- If you invest via monthly SIP, each individual SIP installment completes its own 3-year lock-in from its allotment date
- Compare your total deductions (80C, 80D, HRA, Home Loan Interest) against the New Regime slabs using our Tax Calculator before deciding

Even if you opt for the New Tax Regime, maintaining disciplined long-term equity SIPs remains vital for wealth creation.`
  }
];

function cloneSeeds() {
  return SEED_BLOGS.map((b) => ({ ...b }));
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `post-${Date.now()}`;
}

export function estimateReadTime(content) {
  const words = String(content || '').trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 180));
  return `${mins} min read`;
}

export function readAllBlogsRaw() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeds = cloneSeeds();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeds));
      return seeds;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return cloneSeeds();
    return parsed;
  } catch {
    return cloneSeeds();
  }
}

export function writeAllBlogsRaw(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function getBlogs({ includeDrafts = false } = {}) {
  const all = readAllBlogsRaw();
  const filtered = includeDrafts ? all : all.filter((b) => b.status === 'published');
  return filtered.sort((a, b) => new Date(b.publishedDate || 0) - new Date(a.publishedDate || 0));
}

export function getBlogBySlug(slug, { includeDrafts = false } = {}) {
  return getBlogs({ includeDrafts }).find((b) => b.slug === slug) || null;
}

export function saveBlog(post) {
  const all = readAllBlogsRaw();
  const cleanTitle = String(post.title || '').trim();
  const cleanDesc = String(post.description || '').trim();
  const cleanContent = String(post.content || '').trim();

  if (!cleanTitle) throw new Error('Blog title is required.');
  if (!cleanDesc) throw new Error('Short description is required.');
  if (!cleanContent) throw new Error('Article content is required.');

  const nowDate = new Date().toISOString().slice(0, 10);
  const existingIndex = post.id ? all.findIndex((b) => b.id === post.id) : -1;

  let slug = post.slug ? slugify(post.slug) : slugify(cleanTitle);
  const slugConflict = all.find((b, idx) => b.slug === slug && idx !== existingIndex);
  if (slugConflict) {
    slug = `${slug}-${Date.now().toString().slice(-4)}`;
  }

  const record = {
    id: existingIndex >= 0 ? all[existingIndex].id : `blog-${Date.now()}`,
    slug,
    title: cleanTitle,
    description: cleanDesc,
    thumbnail: String(post.thumbnail || '').trim() || '/blog-thumbs/sip-compounding.svg',
    category: String(post.category || 'Mutual Funds').trim(),
    author: String(post.author || 'Pushpendra Kr Verma').trim(),
    publishedDate: String(post.publishedDate || nowDate).trim(),
    readTime: String(post.readTime || estimateReadTime(cleanContent)).trim(),
    featured: Boolean(post.featured),
    status: post.status === 'draft' ? 'draft' : 'published',
    content: cleanContent,
    updatedAt: new Date().toISOString()
  };

  if (record.featured) {
    all.forEach((b) => {
      if (b.id !== record.id) b.featured = false;
    });
  }

  if (existingIndex >= 0) {
    all[existingIndex] = record;
  } else {
    all.unshift(record);
  }

  writeAllBlogsRaw(all);
  return record;
}

export function deleteBlog(id) {
  const all = readAllBlogsRaw();
  const next = all.filter((b) => b.id !== id);
  if (next.length === all.length) return false;
  writeAllBlogsRaw(next);
  return true;
}

export function toggleBlogStatus(id) {
  const all = readAllBlogsRaw();
  const item = all.find((b) => b.id === id);
  if (!item) return null;
  item.status = item.status === 'published' ? 'draft' : 'published';
  writeAllBlogsRaw(all);
  return item;
}

export function exportBlogsJson() {
  return JSON.stringify(readAllBlogsRaw(), null, 2);
}

export function importBlogsJson(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (!Array.isArray(parsed)) {
    throw new Error('Invalid JSON format: expected an array of blog objects.');
  }
  const normalized = parsed
    .filter((b) => b && b.title && b.content)
    .map((b, i) => ({
      id: b.id || `imported-${Date.now()}-${i}`,
      slug: slugify(b.slug || b.title),
      title: String(b.title).trim(),
      description: String(b.description || '').trim() || String(b.content).slice(0, 140),
      thumbnail: String(b.thumbnail || '/blog-thumbs/sip-compounding.svg'),
      category: String(b.category || 'Mutual Funds'),
      author: String(b.author || 'Pushpendra Kr Verma'),
      publishedDate: String(b.publishedDate || new Date().toISOString().slice(0, 10)),
      readTime: String(b.readTime || estimateReadTime(b.content)),
      featured: Boolean(b.featured),
      status: b.status === 'draft' ? 'draft' : 'published',
      content: String(b.content)
    }));
  writeAllBlogsRaw(normalized);
  return normalized.length;
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderArticleMarkup(content) {
  const blocks = String(content || '').split(/\n\s*\n/);
  return blocks
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return '';
      if (trimmed.startsWith('### ')) {
        return `<h4>${escapeHtml(trimmed.slice(4))}</h4>`;
      }
      if (trimmed.startsWith('## ')) {
        return `<h3>${escapeHtml(trimmed.slice(3))}</h3>`;
      }
      const lines = trimmed.split(/\n/).map((l) => l.trim());
      if (lines.every((l) => l.startsWith('- ') || l.startsWith('* '))) {
        const items = lines.map((l) => `<li>${escapeHtml(l.slice(2))}</li>`).join('');
        return `<ul>${items}</ul>`;
      }
      return `<p>${escapeHtml(trimmed).replace(/\n/g, '<br>')}</p>`;
    })
    .join('');
}
