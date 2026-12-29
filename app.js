import { createClient } from "@supabase/supabase-js";
import DOMPurify from "dompurify";

let posts = [
  {
    slug: "the-weight-of-the-past",
    category: "History",
    title: "The weight of the past",
    excerpt: "The past is never as distant as it looks. A closer reading of the histories that continue to shape our choices today.",
    author: "Maya Ellis",
    date: "December 18, 2026",
    readTime: "9 min read",
    status: "published",
    is_featured: true,
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "A large assembly hall seen from above",
    paragraphs: [
      "History rarely stays where we leave it. It settles into the language we use, the institutions we inherit, and the boundaries that seem so ordinary we stop asking how they came to be.",
      "Looking backward is not an exercise in nostalgia. It is a way to see the choices inside what can feel inevitable. Every present moment has a context; every context has its own silences and unfinished arguments.",
      "The work of understanding begins with attention: to whose account was preserved, what was left out, and which old decisions are still doing work in the world around us."
    ],
    heading: "The past is a map, not a verdict",
    more: "A historical lens cannot tell us exactly what to do next. It can show us where familiar patterns came from, whose interests they serve, and where a different choice might begin."
  },
  {
    slug: "music-and-memory",
    category: "Music",
    title: "Music and memory",
    excerpt: "Why a song can carry a whole room, a vanished summer, or a version of ourselves we thought we'd forgotten.",
    author: "Jonah Park",
    date: "December 12, 2026",
    readTime: "6 min read",
    status: "published",
    is_featured: false,
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "A musician performing beneath stage lights",
    paragraphs: [
      "A song can return us to a place more quickly than a photograph. A few notes, and suddenly the room is back: the weather outside, the people around us, the person we were when we first heard it.",
      "That private feeling is also part of a shared culture. Songs travel between people, gathering new meanings each time they are played. They become a kind of informal archive, one made of voices and repetition.",
      "Listening closely can reveal more than a memory. It can show us what a community chose to keep, what it learned to sing together, and what still asks to be heard."
    ],
    heading: "A living archive",
    more: "Memory is never a perfect recording. It is a conversation between then and now. Music gives that conversation a rhythm, letting old feelings change shape without disappearing."
  },
  {
    slug: "the-shape-of-a-border",
    category: "Politics & society",
    title: "The shape of a border",
    excerpt: "Borders are lines on maps, but their effects reach into identity, opportunity, and the daily movement of people.",
    author: "Leah Moreno",
    date: "December 05, 2026",
    readTime: "8 min read",
    status: "published",
    is_featured: false,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "A broad landscape stretching toward a distant horizon",
    paragraphs: [
      "On a map, a border can look like a clean line. On the ground, it is a collection of rules, routines, memories, and practical decisions that shape how people move through a place.",
      "Some borders are visible in fences and checkpoints. Others live in paperwork, prices, accents, or assumptions about who belongs. Each one reflects a history of choices, even when it is presented as simply the way things are.",
      "To understand a border, we have to look beyond its outline and ask how it is experienced from more than one side."
    ],
    heading: "Lines have consequences",
    more: "A map helps us see where a boundary is drawn. Listening to the people who live with it helps us understand what that boundary means, and how its meaning can change."
  },
  {
    slug: "who-gets-to-write-the-future",
    category: "Technology",
    title: "Who gets to write the future?",
    excerpt: "New tools are never just technical. They carry assumptions about whose needs matter and which futures seem possible.",
    author: "Maya Ellis",
    date: "November 27, 2026",
    readTime: "7 min read",
    status: "published",
    is_featured: false,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Close-up of a detailed electronic circuit board",
    paragraphs: [
      "Every technology arrives with a story about what it will make easier. Less often do we hear who gets to define the problem, whose work disappears from view, or who has to live with the unintended result.",
      "Tools shape choices even when they appear neutral. Their defaults, access, and limits reflect the people and institutions that built them. Looking closely at those details is one way to make the future less abstract.",
      "The question is not only what a new tool can do. It is what kind of world becomes more likely when we use it, and who gets to help decide."
    ],
    heading: "The future is a public question",
    more: "The strongest conversations about technology make room for more than technical expertise. They include the people most affected, the histories that inform the present, and the possibility that a better design starts with a different question."
  },
  {
    slug: "the-language-of-public-life",
    category: "Politics & society",
    title: "The language of public life",
    excerpt: "The words used to describe a debate can quietly set its boundaries before the argument even begins.",
    author: "Jonah Park",
    date: "November 19, 2026",
    readTime: "5 min read",
    status: "published",
    is_featured: false,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "A shared meeting space with chairs arranged around a table",
    paragraphs: [
      "Public arguments are shaped not only by what is said, but by the words that make certain positions sound reasonable and others hard to imagine.",
      "A label can compress a long history into a phrase. That can help people find common ground, but it can also hide disagreements about what the problem really is and who has the power to define it.",
      "Paying attention to language does not mean treating every phrase as a puzzle. It means noticing how a debate is framed, and asking what becomes visible once the frame shifts."
    ],
    heading: "Listen for the frame",
    more: "When a public conversation feels stuck, a different question can open it up. Who is being described? Which experiences are missing? What would this issue look like from another point of view?"
  }
];

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const supabaseConfigured = Boolean(
  supabaseUrl &&
  supabasePublishableKey &&
  !supabaseUrl.includes("YOUR_PROJECT_ID") &&
  !supabasePublishableKey.includes("YOUR_SUPABASE")
);
const supabase = supabaseConfigured ? createClient(supabaseUrl, supabasePublishableKey) : null;
const app = document.querySelector("#app");
const homeMarkup = app.innerHTML;
let activeCategory = "All";
let publicLoadError = "";
let editorEssays = [];
let writingEditor = null;
let autosaveTimer = null;
let autosaveInFlight = false;
let queuedAutosaveForm = null;
let openEssayEditor = null;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function paragraphsFor(post) {
  if (Array.isArray(post.paragraphs)) {
    return post.paragraphs;
  }
  const body = String(post.body ?? "");
  const plainText = body.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").trim();
  return plainText.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);
}

function bodyHtmlFor(post) {
  if (Array.isArray(post.paragraphs)) {
    return [
      ...post.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`),
      post.heading ? `<h2>${escapeHtml(post.heading)}</h2>` : "",
      post.more ? `<p>${escapeHtml(post.more)}</p>` : ""
    ].join("");
  }

  const body = String(post.body ?? "").trim();
  if (!body) {
    return "";
  }
  if (!/<(?:p|h[1-6]|blockquote|ul|ol|li|a|strong|em|img|hr)\b/i.test(body)) {
    return body.split(/\n\s*\n/).map((part) => `<p>${escapeHtml(part.trim())}</p>`).join("");
  }

  return DOMPurify.sanitize(body, safeEditorHtmlOptions);
}

function readTimeFor(post) {
  if (post.readTime) {
    return post.readTime;
  }
  const words = paragraphsFor(post).join(" ").trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

function dateFor(post) {
  const value = post.published_at || post.created_at || post.date;
  if (!value) {
    return "Unscheduled";
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime())
    ? String(value)
    : parsed.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function fromDatabase(row) {
  return {
    ...row,
    image: row.image_url,
    date: dateFor(row),
    readTime: readTimeFor(row)
  };
}

function renderFeatured() {
  const section = document.querySelector(".featured-section");
  const link = document.querySelector(".featured-card");
  if (!section || !link) {
    return;
  }

  const post = posts.find((item) => item.is_featured) || posts[0];
  if (!post) {
    section.hidden = true;
    return;
  }

  section.hidden = false;
  const sectionHeading = document.querySelector("#featured-heading");
  const pickLabel = section.querySelector(".muted-label");
  if (sectionHeading) {
    sectionHeading.innerHTML = `<span class="eyebrow-line"></span> The featured essay · ${escapeHtml(post.category)}`;
  }
  if (pickLabel) {
    pickLabel.textContent = `EDITOR'S PICK · ${readTimeFor(post).toUpperCase()}`;
  }
  link.href = `#/post/${encodeURIComponent(post.slug)}`;
  link.innerHTML = `
    <div class="feature-art">
      ${post.image ? `<img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.imageAlt)}" loading="lazy" />` : ""}
    </div>
    <div class="featured-copy">
      <span class="category-label">${escapeHtml(post.category.toUpperCase())}</span>
      <h2>${escapeHtml(post.title)}</h2>
      <p>${escapeHtml(post.excerpt)}</p>
      <span class="article-meta">${escapeHtml(post.author.toUpperCase())}<span>·</span>${escapeHtml(dateFor(post).toUpperCase())}</span>
      <span class="round-arrow" aria-hidden="true">↗</span>
    </div>
  `;
}

function renderCards() {
  const searchInput = document.querySelector("#search");
  const grid = document.querySelector("#article-grid");
  const emptyState = document.querySelector("#empty-state");
  const query = searchInput.value.trim().toLowerCase();
  const filtered = posts.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const matchesQuery = `${post.title} ${post.excerpt} ${post.category} ${post.author}`
      .toLowerCase()
      .includes(query);
    return matchesCategory && matchesQuery;
  });

  if (publicLoadError) {
    grid.innerHTML = `<p class="public-error" role="alert">${escapeHtml(publicLoadError)}</p>`;
    emptyState.hidden = true;
    return;
  }

  grid.innerHTML = filtered.map((post, index) => `
    <article class="article-card">
      <a class="article-card-link" href="#/post/${encodeURIComponent(post.slug)}">
        <div class="card-art">
          ${post.image ? `<img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.imageAlt)}" loading="lazy" />` : ""}
          <span class="card-index">0${index + 1}</span>
        </div>
        <span class="category-label">${escapeHtml(post.category.toUpperCase())}</span>
        <h3>${escapeHtml(post.title)}</h3>
        <p class="card-excerpt">${escapeHtml(post.excerpt)}</p>
        <span class="card-meta">${escapeHtml(dateFor(post).toUpperCase())}<span>·</span>${escapeHtml(readTimeFor(post).toUpperCase())}</span>
      </a>
    </article>
  `).join("");
  emptyState.textContent = query
    ? "No essays match your search. Try another term or category."
    : "No published essays yet.";
  emptyState.hidden = filtered.length !== 0;
}

function syncFilters() {
  document.querySelectorAll(".filter-chip").forEach((item) => {
    item.classList.toggle("selected", item.dataset.category === activeCategory);
  });
}

function bindHomeControls() {
  document.querySelectorAll(".filter-chip").forEach((filter) => {
    filter.addEventListener("click", () => {
      activeCategory = filter.dataset.category;
      syncFilters();
      renderCards();
    });
  });

  document.querySelector("#search").addEventListener("input", renderCards);

  document.querySelectorAll("[data-nav-category]").forEach((link) => {
    link.addEventListener("click", () => {
      activeCategory = link.dataset.navCategory;
      syncFilters();
      renderCards();
    });
  });
}

function renderArticle(slug) {
  const post = posts.find((item) => item.slug === slug);
  if (!post) {
    app.innerHTML = `
      <section class="reader reader-not-found">
        <p class="eyebrow"><span class="eyebrow-line"></span> The archive</p>
        <h1>Essay not found.</h1>
        <a class="text-link" href="#">Back to the latest <span aria-hidden="true">↗</span></a>
      </section>
    `;
    return;
  }

  app.innerHTML = `
    <article class="reader">
      <a class="reader-back" href="#">← Back to essays</a>
      <p class="eyebrow"><span class="eyebrow-line"></span> ${escapeHtml(post.category)}</p>
      <h1>${escapeHtml(post.title)}</h1>
      <p class="reader-excerpt">${escapeHtml(post.excerpt)}</p>
      <p class="reader-meta">${escapeHtml(post.author.toUpperCase())} <span>·</span> ${escapeHtml(dateFor(post).toUpperCase())} <span>·</span> ${escapeHtml(readTimeFor(post).toUpperCase())}</p>
      <div class="reader-share">
        <button class="share-button" type="button">
          <span aria-hidden="true">↗</span> Share
        </button>
        <p class="share-status" role="status" aria-live="polite"></p>
      </div>
      <figure class="reader-art">
        ${post.image ? `<img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.imageAlt)}" />` : ""}
      </figure>
      <div class="reader-body">${bodyHtmlFor(post)}</div>
    </article>
  `;

  const shareButton = document.querySelector(".share-button");
  const shareStatus = document.querySelector(".share-status");
  shareButton.addEventListener("click", async () => {
    const shareData = {
      title: post.title,
      text: post.excerpt,
      url: window.location.href
    };
    shareStatus.textContent = "";

    if (typeof navigator.share === "function") {
      try {
        await navigator.share(shareData);
        shareStatus.textContent = "Thanks for sharing.";
        return;
      } catch (error) {
        if (error?.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareData.url);
      shareStatus.textContent = "Link copied to clipboard.";
    } catch {
      const link = window.prompt("Copy this link to share the essay:", shareData.url);
      shareStatus.textContent = link === null
        ? "Sharing was cancelled."
        : "Copy the link from the prompt to share this essay.";
    }
  });

  window.scrollTo(0, 0);
}

function adminShell(content) {
  return `
    <section class="admin-page">
      <a class="reader-back" href="#">← Back to the publication</a>
      <p class="eyebrow"><span class="eyebrow-line"></span> Editorial desk</p>
      <h1>Essay desk</h1>
      ${content}
    </section>
  `;
}

function showAdminSetup() {
  app.innerHTML = adminShell(`
    <div class="admin-panel">
      <h2>Connect your Supabase project</h2>
      <p>The editor is not configured yet. Add your project URL and publishable key to a local <code>.env</code> file, then restart the dev server.</p>
      <p>Run <code>supabase/schema.sql</code> in your Supabase SQL Editor and add an editor account to <code>editor_access</code>. Never use a secret key in this site.</p>
    </div>
  `);
}

function showLoginForm(message = "") {
  app.innerHTML = adminShell(`
    <div class="admin-panel admin-login-panel">
      <h2>Editor sign in</h2>
      <p>Sign in with an invited editorial account.</p>
      <form class="admin-form" id="admin-login">
        <label>Email
          <input type="email" name="email" autocomplete="username" required />
        </label>
        <label>Password
          <input type="password" name="password" autocomplete="current-password" required />
        </label>
        <p class="admin-status" id="admin-status" role="status" aria-live="polite"></p>
        <button class="admin-button primary" type="submit">Sign in</button>
      </form>
    </div>
  `);

  const form = document.querySelector("#admin-login");
  if (message) {
    setAdminStatus(message);
  }
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    setAdminStatus("");
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: form.elements.email.value.trim(),
        password: form.elements.password.value
      });
      if (error) {
        throw error;
      }
      await renderAdmin();
    } catch (error) {
      console.error("Editor sign-in failed:", error);
      setAdminStatus(error.message || "Sign-in failed. Check your credentials and try again.", "error");
    } finally {
      submit.disabled = false;
    }
  });
}

function setAdminStatus(message, kind = "") {
  const status = document.querySelector("#admin-status");
  if (!status) {
    return;
  }
  status.textContent = message;
  status.className = `admin-status ${kind}`;
}

function showAdminFailure(error) {
  console.error("Could not load the editorial desk:", error);
  app.innerHTML = adminShell(`
    <div class="admin-panel">
      <h2>Could not load the editor</h2>
      <p class="admin-status error" role="alert">${escapeHtml(error.message || "A backend request failed.")}</p>
      <button class="admin-button" id="retry-admin" type="button">Try again</button>
    </div>
  `);
  document.querySelector("#retry-admin").addEventListener("click", () => renderAdmin());
}

function showNotEditor(session) {
  app.innerHTML = adminShell(`
    <div class="admin-panel">
      <h2>Editor access required</h2>
      <p>${escapeHtml(session.user.email)} is signed in, but is not on the editor allow-list.</p>
      <p>Ask a project administrator to add this account to <code>public.editor_access</code>.</p>
      <button class="admin-button" id="admin-signout" type="button">Sign out</button>
    </div>
  `);
  document.querySelector("#admin-signout").addEventListener("click", async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      showAdminFailure(error);
      return;
    }
    await renderAdmin();
  });
}

const safeEditorHtmlOptions = {
  ALLOWED_TAGS: ["p", "br", "strong", "b", "em", "i", "s", "del", "h2", "h3", "blockquote", "ul", "ol", "li", "a", "hr", "img"],
  ALLOWED_ATTR: ["href", "target", "rel", "src", "alt", "title"]
};

function essayRowsHtml() {
  return editorEssays.length
    ? editorEssays.map((essay) => `
      <article class="essay-row">
        <div>
          <span class="essay-status ${escapeHtml(essay.status)}">${escapeHtml(essay.status)}</span>
          ${essay.is_featured ? '<span class="essay-featured">Featured</span>' : ""}
          <h3>${escapeHtml(essay.title)}</h3>
          <p>${escapeHtml(essay.category)} · Updated ${escapeHtml(dateFor(essay))}</p>
        </div>
        <div class="essay-actions">
          <button class="admin-button" type="button" data-edit="${escapeHtml(essay.id)}">Edit</button>
          <button class="admin-button danger" type="button" data-delete="${escapeHtml(essay.id)}">Delete</button>
        </div>
      </article>
    `).join("")
    : '<p class="admin-empty">No essays yet. Create your first draft.</p>';
}

function renderEssayList() {
  const list = document.querySelector("#essay-list-content");
  const count = document.querySelector("#essay-count");
  if (!list || !count) {
    return;
  }
  list.innerHTML = essayRowsHtml();
  count.textContent = String(editorEssays.length);
  bindEssayRowActions();
}

function setAutosaveStatus(message, kind = "") {
  const status = document.querySelector("#autosave-status");
  if (!status) {
    return;
  }
  status.textContent = message;
  status.className = `autosave-status ${kind}`;
}

function setSaveButtonsDisabled(form, disabled) {
  form.querySelectorAll("[data-save-status]").forEach((button) => {
    button.disabled = disabled;
  });
}

function clearAutosave() {
  window.clearTimeout(autosaveTimer);
  autosaveTimer = null;
  queuedAutosaveForm = null;
}

function destroyWritingEditor() {
  clearAutosave();
  if (writingEditor) {
    writingEditor.destroy();
    writingEditor = null;
  }
  openEssayEditor = null;
}

function setPublishButtonLabels(form) {
  const isPublished = form.elements.status.value === "published";
  form.querySelector('[data-save-status="draft"]').textContent = isPublished
    ? "Move to draft"
    : "Save draft";
  form.querySelector('[data-save-status="published"]').textContent = isPublished
    ? "Save updates"
    : "Publish";
}

function scheduleDraftAutosave(form) {
  if (!form || !document.body.contains(form)) {
    return;
  }
  form.dataset.unsaved = "true";
  if (form.elements.status.value !== "draft") {
    setAutosaveStatus("Published essays are not auto-saved. Choose Save updates when ready.");
    return;
  }

  const title = form.elements.title.value.trim();
  const excerpt = form.elements.excerpt.value.trim();
  const author = form.elements.author.value.trim();
  const bodyText = writingEditor?.getText().trim() ?? "";
  if (!title || !excerpt || !author || !bodyText) {
    setAutosaveStatus("Draft auto-save starts after you add a title, introduction, byline, and text.");
    return;
  }

  window.clearTimeout(autosaveTimer);
  setAutosaveStatus("Unsaved changes");
  autosaveTimer = window.setTimeout(() => {
    if (autosaveInFlight) {
      queuedAutosaveForm = form;
      return;
    }
    void saveEssay(form, "draft", true);
  }, 1200);
}

async function saveEssay(form, status, autosave = false) {
  if (autosaveInFlight) {
    queuedAutosaveForm = form;
    return;
  }
  autosaveInFlight = true;
  setSaveButtonsDisabled(form, true);
  const newEssayButton = document.querySelector("#new-essay");
  if (newEssayButton) {
    newEssayButton.disabled = true;
  }
  if (!autosave) {
    setAdminStatus("");
  }

  try {
    const body = writingEditor?.getHTML() ?? form.elements.body.value;
    const bodyText = writingEditor?.getText().trim() ?? "";
    form.elements.body.value = body;
    const values = Object.fromEntries(new FormData(form).entries());
    const title = String(values.title).trim();
    const excerpt = String(values.excerpt).trim();
    const author = String(values.author).trim();
    const slug = slugify(String(values.slug).trim() || title);
    const imageUrl = String(values.image_url).trim();

    if (!title || !excerpt || !author || !bodyText) {
      if (autosave) {
        setAutosaveStatus("Add a title, introduction, byline, and text before this draft can be saved.");
        return;
      }
      setAdminStatus("Add a title, introduction, byline, and essay text before saving.", "error");
      return;
    }
    if (!slug) {
      throw new Error("Enter a title that can be used to create a URL slug.");
    }
    if (imageUrl) {
      const parsedImageUrl = new URL(imageUrl);
      if (parsedImageUrl.protocol !== "https:") {
        throw new Error("Cover image URLs must use HTTPS.");
      }
      if (!String(values.image_alt).trim()) {
        throw new Error("Add an image description for accessibility.");
      }
    }

    const existing = editorEssays.find((item) => item.id === values.id);
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError) {
      throw userError;
    }
    if (!user) {
      throw new Error("Your session has expired. Sign in again to save this essay.");
    }

    const payload = {
      author_id: existing?.author_id ?? user.id,
      slug,
      title,
      category: String(values.category),
      author,
      excerpt,
      image_url: imageUrl,
      image_alt: String(values.image_alt).trim(),
      body,
      status,
      is_featured: form.elements.is_featured.checked,
      published_at: status === "published"
        ? (existing?.published_at ?? new Date().toISOString())
        : null
    };
    const savedSnapshot = JSON.stringify({
      title: payload.title,
      slug: payload.slug,
      category: payload.category,
      author: payload.author,
      excerpt: payload.excerpt,
      image_url: payload.image_url,
      image_alt: payload.image_alt,
      body: payload.body,
      status: payload.status,
      is_featured: payload.is_featured
    });

    const result = values.id
      ? await supabase.from("essays").update(payload).eq("id", values.id).select("*").single()
      : await supabase.from("essays").insert(payload).select("*").single();
    if (result.error) {
      throw result.error;
    }

    const savedEssay = result.data;
    editorEssays = [
      savedEssay,
      ...editorEssays.filter((item) => item.id !== savedEssay.id)
    ].sort((left, right) => new Date(right.updated_at) - new Date(left.updated_at));
    posts = editorEssays
      .filter((essay) => essay.status === "published")
      .map(fromDatabase)
      .sort((left, right) => new Date(right.published_at) - new Date(left.published_at));
    form.elements.id.value = savedEssay.id;
    form.elements.status.value = savedEssay.status;
    form.elements.slug.value = savedEssay.slug;
    const currentSnapshot = JSON.stringify({
      title: form.elements.title.value.trim(),
      slug: form.elements.slug.value.trim(),
      category: form.elements.category.value,
      author: form.elements.author.value.trim(),
      excerpt: form.elements.excerpt.value.trim(),
      image_url: form.elements.image_url.value.trim(),
      image_alt: form.elements.image_alt.value.trim(),
      body: writingEditor?.getHTML() ?? form.elements.body.value,
      status: form.elements.status.value,
      is_featured: form.elements.is_featured.checked
    });
    form.dataset.unsaved = String(currentSnapshot !== savedSnapshot);
    setPublishButtonLabels(form);
    renderEssayList();

    if (autosave) {
      setAutosaveStatus(`Draft saved at ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}.`, "saved");
      return;
    }

    const notice = status === "published"
      ? "Essay published."
      : existing?.status === "published"
        ? "Essay moved to drafts and is no longer public."
        : "Draft saved.";
    setAdminStatus(notice, "success");
    setAutosaveStatus(notice, "saved");
  } catch (error) {
    console.error("Could not save essay:", error);
    if (autosave) {
      setAutosaveStatus(error.message || "Draft auto-save failed.", "error");
    } else {
      setAdminStatus(error.message || "Could not save essay.", "error");
    }
  } finally {
    setSaveButtonsDisabled(form, false);
    if (newEssayButton) {
      newEssayButton.disabled = false;
    }
    autosaveInFlight = false;
    if (queuedAutosaveForm) {
      const queuedForm = queuedAutosaveForm;
      queuedAutosaveForm = null;
      scheduleDraftAutosave(queuedForm);
    }
  }
}

function bindEssayRowActions() {
  document.querySelectorAll("[data-edit]").forEach((button) => {
    button.addEventListener("click", () => {
      const essay = editorEssays.find((item) => item.id === button.dataset.edit);
      const form = document.querySelector("#essay-form");
      if (!essay || !form || !openEssayEditor) {
        setAdminStatus("That essay could not be found. Refresh the list and try again.", "error");
        return;
      }
      if (form.dataset.unsaved === "true" && !window.confirm("Discard unsaved changes and open another essay?")) {
        return;
      }
      openEssayEditor(essay);
    });
  });

  document.querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", async () => {
      const essay = editorEssays.find((item) => item.id === button.dataset.delete);
      if (!essay || !window.confirm(`Delete "${essay.title}"? This cannot be undone.`)) {
        return;
      }
      button.disabled = true;
      try {
        const { error } = await supabase.from("essays").delete().eq("id", essay.id);
        if (error) {
          throw error;
        }
        await renderAdmin("Essay deleted.");
      } catch (error) {
        console.error("Could not delete essay:", error);
        setAdminStatus(error.message || "Could not delete essay.", "error");
      } finally {
        button.disabled = false;
      }
    });
  });
}

async function renderEditorDashboard(session, notice = "") {
  const [{ Editor }, { default: Image }, { default: StarterKit }] = await Promise.all([
    import("@tiptap/core"),
    import("@tiptap/extension-image"),
    import("@tiptap/starter-kit")
  ]);
  destroyWritingEditor();
  app.innerHTML = adminShell(`
    <div class="admin-toolbar">
      <p>Signed in as <strong>${escapeHtml(session.user.email)}</strong></p>
      <div>
        <button class="admin-button primary" id="new-essay" type="button">New essay</button>
        <button class="admin-button" id="admin-signout" type="button">Sign out</button>
      </div>
    </div>
    <p class="admin-status success" id="admin-status" role="status" aria-live="polite">${escapeHtml(notice)}</p>
    <section class="admin-panel essay-editor-panel" id="essay-editor-panel" hidden>
      <div class="editor-heading-row">
        <h2 id="essay-form-heading">New essay</h2>
        <span class="autosave-status" id="autosave-status" role="status" aria-live="polite">Draft auto-save is on.</span>
      </div>
      <form class="admin-form" id="essay-form">
        <input type="hidden" name="id" />
        <input type="hidden" name="status" value="draft" />
        <input type="hidden" name="body" />
        <div class="admin-form-grid">
          <label>Title
            <input name="title" maxlength="180" required placeholder="Give your essay a title" />
          </label>
          <label>URL slug
            <input name="slug" pattern="[a-z0-9]+(-[a-z0-9]+)*" required />
          </label>
          <label>Category
            <select name="category" required>
              <option>Politics &amp; society</option>
              <option>Culture</option>
              <option>Music</option>
              <option>History</option>
              <option>Technology</option>
            </select>
          </label>
          <label>Byline
            <input name="author" maxlength="120" required />
          </label>
        </div>
        <label>Subtitle <span class="field-note">A short introduction shown on the homepage</span>
          <textarea name="excerpt" rows="3" maxlength="400" required></textarea>
        </label>
        <div class="admin-form-grid">
          <label>Cover image URL <span class="field-note">Optional; HTTPS image URL</span>
            <input type="url" name="image_url" inputmode="url" />
          </label>
          <label>Image description <span class="field-note">Required when an image is set</span>
            <input name="image_alt" maxlength="240" />
          </label>
        </div>
        <section class="writing-section" aria-label="Essay content editor">
          <div class="writing-toolbar" role="toolbar" aria-label="Text formatting">
            <button type="button" data-format="bold" aria-label="Bold" title="Bold"><strong>B</strong></button>
            <button type="button" data-format="italic" aria-label="Italic" title="Italic"><em>I</em></button>
            <span class="toolbar-divider" aria-hidden="true"></span>
            <button type="button" data-format="heading2" aria-label="Heading 2" title="Heading 2">H2</button>
            <button type="button" data-format="heading3" aria-label="Heading 3" title="Heading 3">H3</button>
            <button type="button" data-format="blockquote" aria-label="Block quote" title="Block quote">“ ”</button>
            <span class="toolbar-divider" aria-hidden="true"></span>
            <button type="button" data-format="bulletList" aria-label="Bulleted list" title="Bulleted list">• List</button>
            <button type="button" data-format="orderedList" aria-label="Numbered list" title="Numbered list">1. List</button>
            <button type="button" data-format="link" aria-label="Add link" title="Add link">Link</button>
            <button type="button" data-format="image" aria-label="Insert image" title="Insert image">Image</button>
            <button type="button" data-format="horizontalRule" aria-label="Insert divider" title="Insert divider">―</button>
            <span class="toolbar-divider" aria-hidden="true"></span>
            <button type="button" data-format="undo" aria-label="Undo" title="Undo">↶</button>
            <button type="button" data-format="redo" aria-label="Redo" title="Redo">↷</button>
          </div>
          <div class="editor-mode-row">
            <div class="editor-mode-tabs" role="tablist" aria-label="Editor mode">
              <button type="button" role="tab" aria-selected="true" data-mode="write">Write</button>
              <button type="button" role="tab" aria-selected="false" data-mode="preview">Preview</button>
            </div>
            <span class="field-note">Use a blank line to start a new paragraph</span>
          </div>
          <div class="writing-frame">
            <div id="body-editor" class="rich-editor"></div>
            <div id="essay-preview" class="essay-preview reader-body" hidden></div>
          </div>
        </section>
        <div class="admin-form-grid admin-options">
          <label class="checkbox-label">
            <input type="checkbox" name="is_featured" />
            Feature on the homepage
          </label>
        </div>
        <div class="form-actions">
          <button class="admin-button" type="submit" data-save-status="draft">Save draft</button>
          <button class="admin-button primary" type="submit" data-save-status="published">Publish</button>
          <button class="admin-button" id="cancel-essay" type="button">Close editor</button>
        </div>
      </form>
    </section>
    <section class="admin-panel essay-list">
      <h2>Essays <span id="essay-count">${editorEssays.length}</span></h2>
      <div id="essay-list-content">${essayRowsHtml()}</div>
    </section>
  `);

  const form = document.querySelector("#essay-form");
  const panel = document.querySelector("#essay-editor-panel");
  const titleInput = form.elements.title;
  const slugInput = form.elements.slug;
  const editorElement = document.querySelector("#body-editor");
  const preview = document.querySelector("#essay-preview");

  writingEditor = new Editor({
    element: editorElement,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, autolink: true, linkOnPaste: true, defaultProtocol: "https" }
      }),
      Image.configure({ allowBase64: false, inline: false })
    ],
    content: "<p></p>",
    editorProps: {
      attributes: {
        class: "tiptap-content",
        role: "textbox",
        "aria-label": "Essay text",
        "aria-multiline": "true"
      }
    },
    onUpdate: ({ editor }) => {
      form.elements.body.value = editor.getHTML();
      scheduleDraftAutosave(form);
    },
    onSelectionUpdate: syncWritingToolbar,
    onTransaction: syncWritingToolbar
  });

  function setWritingMode(mode) {
    const previewMode = mode === "preview";
    editorElement.hidden = previewMode;
    preview.hidden = !previewMode;
    if (previewMode) {
      preview.innerHTML = bodyHtmlFor({ body: writingEditor.getHTML() });
    } else {
      writingEditor.commands.focus();
    }
    document.querySelectorAll("[data-mode]").forEach((button) => {
      const selected = button.dataset.mode === mode;
      button.setAttribute("aria-selected", String(selected));
      button.classList.toggle("selected", selected);
    });
  }

  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => setWritingMode(button.dataset.mode));
  });

  document.querySelectorAll("[data-format]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.format === "link") {
        if (writingEditor.state.selection.empty) {
          setAdminStatus("Select text in the essay before adding a link.", "error");
          return;
        }
        const input = window.prompt("Enter an HTTPS link", writingEditor.getAttributes("link").href || "https://");
        if (input === null) {
          return;
        }
        try {
          const url = new URL(input.trim().includes("://") ? input.trim() : `https://${input.trim()}`);
          if (url.protocol !== "https:" && url.protocol !== "http:") {
            throw new Error("Links must use HTTPS or HTTP.");
          }
          writingEditor.chain().focus().setLink({ href: url.href }).run();
        } catch (error) {
          setAdminStatus(error.message || "Enter a valid link.", "error");
        }
        return;
      }

      if (button.dataset.format === "image") {
        const input = window.prompt("Enter an HTTPS image URL");
        if (input === null) {
          return;
        }
        const alt = window.prompt("Describe this image for readers");
        if (alt === null) {
          return;
        }
        try {
          const url = new URL(input.trim());
          if (url.protocol !== "https:") {
            throw new Error("Inline images must use HTTPS.");
          }
          if (!alt.trim()) {
            throw new Error("An image description is required.");
          }
          writingEditor.chain().focus().setImage({ src: url.href, alt: alt.trim() }).run();
        } catch (error) {
          setAdminStatus(error.message || "Enter a valid image URL.", "error");
        }
        return;
      }

      const chain = writingEditor.chain().focus();
      const commands = {
        bold: () => chain.toggleBold().run(),
        italic: () => chain.toggleItalic().run(),
        heading2: () => chain.toggleHeading({ level: 2 }).run(),
        heading3: () => chain.toggleHeading({ level: 3 }).run(),
        blockquote: () => chain.toggleBlockquote().run(),
        bulletList: () => chain.toggleBulletList().run(),
        orderedList: () => chain.toggleOrderedList().run(),
        horizontalRule: () => chain.setHorizontalRule().run(),
        undo: () => chain.undo().run(),
        redo: () => chain.redo().run()
      };
      commands[button.dataset.format]?.();
      writingEditor.commands.focus();
    });
  });

  function openEditor(essay = null) {
    clearAutosave();
    form.reset();
    if (essay) {
      for (const field of ["id", "title", "slug", "category", "author", "excerpt", "image_url", "image_alt", "status"]) {
        form.elements[field].value = essay[field] ?? "";
      }
      form.elements.is_featured.checked = essay.is_featured;
      form.dataset.initialStatus = essay.status;
      writingEditor.commands.setContent(bodyHtmlFor(essay) || "<p></p>", { emitUpdate: false });
      document.querySelector("#essay-form-heading").textContent = "Edit essay";
    } else {
      form.elements.id.value = "";
      form.elements.status.value = "draft";
      form.elements.author.value = session.user.email.split("@")[0];
      form.dataset.initialStatus = "draft";
      writingEditor.commands.setContent("<p></p>", { emitUpdate: false });
      document.querySelector("#essay-form-heading").textContent = "New essay";
    }
    form.elements.body.value = writingEditor.getHTML();
    form.dataset.unsaved = "false";
    slugInput.dataset.userEdited = essay ? "true" : "false";
    setPublishButtonLabels(form);
    setAutosaveStatus(essay?.status === "published" ? "Published — save updates when ready." : "Draft auto-save is on.");
    setWritingMode("write");
    panel.hidden = false;
    titleInput.focus();
  }

  openEssayEditor = openEditor;
  document.querySelector("#new-essay").addEventListener("click", () => {
    const currentForm = document.querySelector("#essay-form");
    if (currentForm.dataset.unsaved === "true" && !window.confirm("Discard unsaved changes and start a new essay?")) {
      return;
    }
    openEditor();
  });

  document.querySelector("#admin-signout").addEventListener("click", async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      setAdminStatus(error.message, "error");
      return;
    }
    await renderAdmin();
  });

  document.querySelector("#cancel-essay").addEventListener("click", () => {
    if (form.dataset.unsaved === "true" && !window.confirm("Close the editor and discard unsaved changes?")) {
      return;
    }
    clearAutosave();
    panel.hidden = true;
    form.reset();
    writingEditor.commands.setContent("<p></p>", { emitUpdate: false });
  });

  titleInput.addEventListener("input", () => {
    if (slugInput.dataset.userEdited !== "true") {
      slugInput.value = slugify(titleInput.value);
    }
  });
  slugInput.addEventListener("input", () => {
    slugInput.dataset.userEdited = "true";
  });

  form.addEventListener("input", (event) => {
    if (event.target.name === "title" && slugInput.dataset.userEdited !== "true") {
      slugInput.value = slugify(titleInput.value);
    }
    if (event.target.name !== "body") {
      scheduleDraftAutosave(form);
    }
  });
  form.addEventListener("change", () => scheduleDraftAutosave(form));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) {
      return;
    }
    const status = event.submitter?.dataset.saveStatus || "draft";
    form.elements.status.value = status;
    clearAutosave();
    void saveEssay(form, status);
  });

  bindEssayRowActions();
  setPublishButtonLabels(form);
}

function syncWritingToolbar() {
  if (!writingEditor) {
    return;
  }
  const active = {
    bold: writingEditor.isActive("bold"),
    italic: writingEditor.isActive("italic"),
    heading2: writingEditor.isActive("heading", { level: 2 }),
    heading3: writingEditor.isActive("heading", { level: 3 }),
    blockquote: writingEditor.isActive("blockquote"),
    bulletList: writingEditor.isActive("bulletList"),
    orderedList: writingEditor.isActive("orderedList"),
    link: writingEditor.isActive("link")
  };
  document.querySelectorAll("[data-format]").forEach((button) => {
    if (Object.hasOwn(active, button.dataset.format)) {
      button.setAttribute("aria-pressed", String(active[button.dataset.format]));
    }
  });
}

function slugify(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function renderAdmin(notice = "") {
  if (!supabaseConfigured) {
    showAdminSetup();
    return;
  }

  try {
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) {
      throw sessionError;
    }
    if (!session) {
      showLoginForm();
      return;
    }

    const { data: editor, error: accessError } = await supabase
      .from("editor_access")
      .select("user_id")
      .eq("user_id", session.user.id)
      .maybeSingle();
    if (accessError) {
      throw accessError;
    }
    if (!editor) {
      showNotEditor(session);
      return;
    }

    const { data, error: essaysError } = await supabase
      .from("essays")
      .select("*")
      .order("updated_at", { ascending: false });
    if (essaysError) {
      throw essaysError;
    }
    editorEssays = data;
    posts = data
      .filter((essay) => essay.status === "published")
      .map(fromDatabase)
      .sort((left, right) => new Date(right.published_at) - new Date(left.published_at));
    publicLoadError = "";
    await renderEditorDashboard(session, notice);
  } catch (error) {
    showAdminFailure(error);
  }
}

async function loadPublishedEssays() {
  if (!supabaseConfigured) {
    return;
  }

  try {
    const { data, error } = await supabase
      .from("essays")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false });
    if (error) {
      throw error;
    }
    posts = data.map(fromDatabase);
    publicLoadError = "";
  } catch (error) {
    console.error("Could not load published essays:", error);
    posts = [];
    publicLoadError = "Essays could not be loaded. Please try again later.";
  }
}

async function renderRoute() {
  const match = window.location.hash.match(/^#\/post\/([a-z0-9-]+)$/);
  if (match) {
    renderArticle(match[1]);
  } else if (window.location.hash === "#/admin") {
    await renderAdmin();
  } else if (app.querySelector(".reader, .admin-page")) {
    app.innerHTML = homeMarkup;
    activeCategory = "All";
    syncFilters();
    renderFeatured();
    bindHomeControls();
    renderCards();
  }
}

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.querySelector("#search") &&
      !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    document.querySelector("#search")?.focus();
  }
});

window.addEventListener("hashchange", () => {
  void renderRoute();
});

async function initialize() {
  bindHomeControls();
  await loadPublishedEssays();
  renderFeatured();
  renderCards();
  await renderRoute();
}

void initialize();
