import { motion } from "framer-motion";

import {
  FaHeart,
  FaRegHeart,
  FaBookmark,
  FaMoon,
  FaSun,
} from "react-icons/fa";

import ReactQuill from "react-quill";

import "react-quill/dist/quill.snow.css";


import { useState, useEffect, useRef, useCallback } from "react";

const GOOGLE_FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Lora:ital,wght@0,400;0,500;1,400&family=JetBrains+Mono:wght@400;500&display=swap');`;

const CATEGORIES = ["Technology", "Lifestyle", "Travel", "Science", "Culture", "Politics", "Art", "Health"];

const initialPosts = [
  {
    id: 1, authorId: "seed", authorName: "Elena Vasquez", authorAvatar: "EV",
    title: "The Renaissance of Long-Form Journalism in the Digital Age",
    excerpt: "How independent writers are reclaiming narrative depth in an era of soundbites and hot takes.",
    content: `The irony is not lost on us. In an age defined by brevity—tweets capped at 280 characters, attention spans measured in seconds—long-form journalism is experiencing something of a quiet renaissance.\n\nIndependent platforms like Substack and Ghost have given writers the infrastructure to build sustainable businesses around in-depth reporting. The audiences following them are smaller, yes, but the engagement is deeper. Readers who pay for thoughtful analysis are more likely to finish a 5,000-word piece than to scroll past a viral headline.\n\nThis shift matters because journalism's credibility crisis is, at its core, a depth crisis. When every story must be compressed to fit a format optimized for sharing rather than understanding, the nuance gets lost. And nuance, it turns out, is where the truth usually lives.\n\nThe writers doing this work are not romantics—they're pragmatists who've recognized that the market for superficial takes is oversaturated, while the market for genuine analysis remains underserved. They charge what their work is worth, build direct relationships with readers, and answer to no algorithm.\n\nPerhaps the most subversive act in modern media is simply taking your time.`,
    category: "Culture", tags: ["journalism", "media", "writing"],
    likes: 47, likedBy: [], bookmarkedBy: [], comments: [],
    coverColor: "#1a0e2e", accentColor: "#c084fc",
    readTime: 5, createdAt: new Date(Date.now() - 86400000 * 3).toISOString(), featured: true
  },
  {
    id: 2, authorId: "seed2", authorName: "Marcus Chen", authorAvatar: "MC",
    title: "Why Your Brain Loves Unfinished Stories",
    excerpt: "The Zeigarnik effect explains why we obsess over cliffhangers—and how storytellers exploit it.",
    content: `In 1927, Soviet psychologist Bluma Zeigarnik noticed something curious about waiters in a Vienna café: they could recall the details of unpaid orders with remarkable precision, but once a bill was settled, the memory seemed to evaporate almost instantly.\n\nThis observation led to one of psychology's most compelling discoveries—what we now call the Zeigarnik effect: uncompleted tasks occupy more cognitive space than completed ones.\n\nStorytellers have understood this intuitively for centuries. The cliffhanger, the narrative loop left deliberately open, the question posed but not answered—these are not lazy devices. They are neurological levers, keeping the reader's mind engaged long after they've set the book down.\n\nModern streaming platforms have industrialized this insight. The "next episode" countdown exploits our inherent discomfort with incompleteness. We don't choose to binge—we're simply finishing what our brains insist remains open.\n\nUnderstanding this has practical applications beyond entertainment. When you leave a task slightly unfinished at the end of a workday, you return to it the next morning already warmed up, already engaged. The gap in completion maintains the thread.`,
    category: "Science", tags: ["psychology", "neuroscience", "storytelling"],
    likes: 83, likedBy: [], bookmarkedBy: [], comments: [],
    coverColor: "#0e1a14", accentColor: "#34d399",
    readTime: 4, createdAt: new Date(Date.now() - 86400000 * 1).toISOString(), featured: true
  },
  {
    id: 3, authorId: "seed3", authorName: "Priya Nair", authorAvatar: "PN",
    title: "Slow Travel in a Fast World: What Taking Three Months to Cross a Country Taught Me",
    excerpt: "A personal account of overland travel through South Asia and the radical act of moving slowly.",
    content: `I had a flight booked. A tight itinerary. A list of must-see places arranged by their TripAdvisor ranking. Then the train broke down somewhere between Jhansi and Bhopal, and everything changed.\n\nThe delay stretched from hours into a day. I met a retired schoolteacher named Ramesh who was heading home after visiting his daughter in Delhi. We talked for six hours straight—about partition, about his students, about the taste of mangoes from his childhood village. I missed nothing on my itinerary. I gained something unmappable.\n\nSlow travel is not a romantic concept. It is a discipline. It requires resisting the tourist's impulse to collect places like stamps, to optimize every hour, to ensure that every moment is photographed before it is felt.\n\nThe paradox is that when you stop trying to see everything, you begin to actually see something. A single neighborhood, properly walked, reveals more than a dozen cities glimpsed from a window.\n\nI eventually crossed the country not in the planned three weeks, but in three months. My camera roll was unremarkable. My notebooks were full. I'm still thinking about that conversation.`,
    category: "Travel", tags: ["travel", "mindfulness", "culture"],
    likes: 62, likedBy: [], bookmarkedBy: [], comments: [],
    coverColor: "#1a0e0e", accentColor: "#fb923c",
    readTime: 6, createdAt: new Date(Date.now() - 86400000 * 5).toISOString(), featured: false
  }
];

const S = {
  bg: "var(--bg)",
  surface: "var(--surface)",
  surface2: "var(--surface2)",
  border: "var(--border)",
  text: "var(--text)",
  muted: "var(--muted)",
  accent: "var(--accent)",
  accentBg: "var(--accentBg)",
};

const avatarColor = (str) => {
  const colors = ["#c084fc","#34d399","#fb923c","#60a5fa","#f472b6","#a78bfa","#38bdf8","#4ade80"];
  let h = 0; for (let c of str) h = ((h << 5) - h) + c.charCodeAt(0);
  return colors[Math.abs(h) % colors.length];
};

const Avatar = ({ name, size = 36, style = {} }) => {
  const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const color = avatarColor(name);
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: color + "22",
      border: `1.5px solid ${color}44`, display: "flex", alignItems: "center",
      justifyContent: "center", fontSize: size * 0.36, fontWeight: 600,
      color: color, fontFamily: "'JetBrains Mono', monospace", flexShrink: 0, ...style
    }}>{initials}</div>
  );
};

const Tag = ({ label, color = "var(--accent)" }) => (
  <span style={{
    fontSize: 11, fontWeight: 500, padding: "3px 10px", borderRadius: 20,
    background: color + "18", color: color, border: `1px solid ${color}33`,
    fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em", textTransform: "uppercase"
  }}>{label}</span>
);

const Input = ({ label, ...props }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    {label && <label style={{ fontSize: 12, fontWeight: 500, color: S.muted, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace" }}>{label}</label>}
    <input {...props} style={{
      background: S.surface2, border: `1px solid ${S.border}`, borderRadius: 8,
      padding: "10px 14px", color: S.text, fontSize: 15, fontFamily: "'Lora', serif",
      outline: "none", transition: "border 0.2s", ...props.style
    }} onFocus={e => e.target.style.borderColor = "var(--accent)"}
       onBlur={e => e.target.style.borderColor = S.border} />
  </div>
);

const Textarea = ({ label, ...props }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    {label && <label style={{ fontSize: 12, fontWeight: 500, color: S.muted, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace" }}>{label}</label>}
    <textarea {...props} style={{
      background: S.surface2, border: `1px solid ${S.border}`, borderRadius: 8,
      padding: "12px 14px", color: S.text, fontSize: 15, fontFamily: "'Lora', serif",
      outline: "none", resize: "vertical", lineHeight: 1.7, ...props.style
    }} onFocus={e => e.target.style.borderColor = "var(--accent)"}
       onBlur={e => e.target.style.borderColor = S.border} />
  </div>
);

const Btn = ({ children, variant = "primary", onClick, disabled, style = {}, small }) => {
  const base = {
    border: "none", borderRadius: 8, cursor: disabled ? "not-allowed" : "pointer",
    fontFamily: "'JetBrains Mono', monospace", fontWeight: 500, transition: "all 0.2s",
    display: "inline-flex", alignItems: "center", gap: 6, opacity: disabled ? 0.5 : 1,
    padding: small ? "6px 14px" : "10px 20px", fontSize: small ? 12 : 14,
  };
  const variants = {
    primary: { background: "var(--accent)", color: "#fff" },
    ghost: { background: "transparent", color: S.muted, border: `1px solid ${S.border}` },
    danger: { background: "#ef444422", color: "#f87171", border: "1px solid #ef444433" },
    outline: { background: "transparent", color: "var(--accent)", border: "1px solid var(--accent)" },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{ ...base, ...variants[variant], ...style }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.opacity = "0.85"; }}
      onMouseLeave={e => { e.currentTarget.style.opacity = disabled ? "0.5" : "1"; }}>
      {children}
    </button>
  );
};

const timeAgo = (iso) => {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000), h = Math.floor(m / 60), d = Math.floor(h / 24);
  if (d > 0) return `${d}d ago`; if (h > 0) return `${h}h ago`; if (m > 0) return `${m}m ago`; return "Just now";
};

export default function BlogPlatform() {
  const [theme, setTheme] = useState("dark");
  const [users, setUsers] = useState([{ id: "seed", name: "Elena Vasquez", email: "elena@ink.pub", password: "pass", bio: "Journalist & essayist. Writing about culture and media.", joinedAt: new Date().toISOString() }, { id: "seed2", name: "Marcus Chen", email: "marcus@ink.pub", password: "pass", bio: "Cognitive science writer.", joinedAt: new Date().toISOString() }, { id: "seed3", name: "Priya Nair", email: "priya@ink.pub", password: "pass", bio: "Slow traveler. Fast reader.", joinedAt: new Date().toISOString() }]);
  const [currentUser, setCurrentUser] = useState(null);
  const [posts, setPosts] = useState(initialPosts);
  const [view, setView] = useState("home");
  const [viewData, setViewData] = useState(null);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [notification, setNotification] = useState(null);

  const isDark = theme === "dark";
  const cssVars = isDark ? {
    "--bg": "#080c14", "--surface": "#0f1420", "--surface2": "#161c2a",
    "--border": "rgba(255,255,255,0.08)", "--text": "#e8e4dc",
    "--muted": "#7a8199", "--accent": "#c084fc", "--accentBg": "rgba(192,132,252,0.1)"
  } : {
    "--bg": "#f8f6f2", "--surface": "#ffffff", "--surface2": "#f0eee9",
    "--border": "rgba(0,0,0,0.08)", "--text": "#1a1612",
    "--muted": "#6b6b6b", "--accent": "#7c3aed", "--accentBg": "rgba(124,58,237,0.08)"
  };

  const notify = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const nav = (v, d = null) => { setView(v); setViewData(d); window.scrollTo(0, 0); };

  const login = (email, password) => {
    const u = users.find(u => u.email === email && u.password === password);
    if (!u) return false;
    setCurrentUser(u); notify("Welcome back, " + u.name.split(" ")[0] + "!"); return true;
  };

  const register = (name, email, password) => {
    if (users.find(u => u.email === email)) return false;
    const nu = { id: Date.now().toString(), name, email, password, bio: "", joinedAt: new Date().toISOString() };
    setUsers(p => [...p, nu]); setCurrentUser(nu); notify("Account created! Welcome, " + name.split(" ")[0] + "!"); return true;
  };

  const logout = () => { setCurrentUser(null); nav("home"); notify("Signed out successfully."); };

  const toggleLike = (postId) => {
    if (!currentUser) { notify("Sign in to like posts.", "info"); return; }
    setPosts(ps => ps.map(p => {
      if (p.id !== postId) return p;
      const liked = p.likedBy.includes(currentUser.id);
      return { ...p, likes: liked ? p.likes - 1 : p.likes + 1, likedBy: liked ? p.likedBy.filter(id => id !== currentUser.id) : [...p.likedBy, currentUser.id] };
    }));
  };

  const toggleBookmark = (postId) => {
    if (!currentUser) { notify("Sign in to bookmark posts.", "info"); return; }
    setPosts(ps => ps.map(p => {
      if (p.id !== postId) return p;
      const bm = p.bookmarkedBy.includes(currentUser.id);
      return { ...p, bookmarkedBy: bm ? p.bookmarkedBy.filter(id => id !== currentUser.id) : [...p.bookmarkedBy, currentUser.id] };
    }));
  };

  const addComment = (postId, text, parentId = null) => {
    if (!currentUser || !text.trim()) return;
    const comment = { id: Date.now(), authorId: currentUser.id, authorName: currentUser.name, text: text.trim(), createdAt: new Date().toISOString(), likes: 0, likedBy: [], parentId };
    setPosts(ps => ps.map(p => p.id === postId ? { ...p, comments: [...p.comments, comment] } : p));
  };

  const deletePost = (postId) => {
    setPosts(ps => ps.filter(p => p.id !== postId));
    nav("home"); notify("Post deleted.");
  };

  const createPost = (data) => {
    const p = {
      id: Date.now(), authorId: currentUser.id, authorName: currentUser.name,
      authorAvatar: currentUser.name.split(" ").map(w => w[0]).join(""),
      ...data, likes: 0, likedBy: [], bookmarkedBy: [], comments: [],
      coverColor: ["#1a0e2e","#0e1a14","#1a0e0e","#0e141a","#1a1a0e"][Math.floor(Math.random()*5)],
      accentColor: ["#c084fc","#34d399","#fb923c","#60a5fa","#f472b6"][Math.floor(Math.random()*5)],
      readTime: Math.ceil(data.content.split(" ").length / 200),
      createdAt: new Date().toISOString(), featured: false
    };
    setPosts(pv => [p, ...pv]); nav("post", p.id); notify("Post published!");
  };

  const editPost = (postId, data) => {
    setPosts(ps => ps.map(p => p.id === postId ? { ...p, ...data, readTime: Math.ceil(data.content.split(" ").length / 200) } : p));
    nav("post", postId); notify("Post updated!");
  };

  const filteredPosts = posts.filter(p => {
    const q = search.toLowerCase();
    const matchSearch = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.authorName.toLowerCase().includes(q);
    const matchCat = filterCat === "All" || p.category === filterCat;
    return matchSearch && matchCat;
  });

  return (
    <div style={{ ...cssVars, background: S.bg, color: S.text, minHeight: "100vh", fontFamily: "'Lora', serif", transition: "background 0.3s, color 0.3s" }}>
      <style>{GOOGLE_FONTS}{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: var(--accent); color: #fff; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
        a { color: inherit; text-decoration: none; }
        textarea:focus, input:focus { outline: none; }
      `}</style>

      {notification && (
        <div style={{
          position: "fixed", top: 20, right: 20, zIndex: 9999, padding: "12px 20px",
          background: notification.type === "success" ? "#065f4611" : "#1e1b4b11",
          border: `1px solid ${notification.type === "success" ? "#34d39944" : "#c084fc44"}`,
          borderRadius: 10, color: notification.type === "success" ? "#34d399" : "var(--accent)",
          fontFamily: "'JetBrains Mono', monospace", fontSize: 13, backdropFilter: "blur(20px)",
          animation: "slideIn 0.3s ease"
        }}>
          {notification.msg}
        </div>
      )}

      <Navbar currentUser={currentUser} nav={nav} theme={theme} setTheme={setTheme} logout={logout} isDark={isDark} />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        {view === "home" && <HomeView posts={filteredPosts} currentUser={currentUser} search={search} setSearch={setSearch} filterCat={filterCat} setFilterCat={setFilterCat} nav={nav} toggleLike={toggleLike} toggleBookmark={toggleBookmark} />}
        {view === "post" && <PostView postId={viewData} posts={posts} currentUser={currentUser} nav={nav} toggleLike={toggleLike} toggleBookmark={toggleBookmark} addComment={addComment} deletePost={deletePost} notify={notify} />}
        {view === "create" && <CreateEditView currentUser={currentUser} onSubmit={createPost} nav={nav} />}
        {view === "edit" && <CreateEditView currentUser={currentUser} post={posts.find(p => p.id === viewData)} onSubmit={(data) => editPost(viewData, data)} nav={nav} isEdit />}
        {view === "login" && <AuthView mode="login" onLogin={login} onSwitch={() => nav("register")} nav={nav} />}
        {view === "register" && <AuthView mode="register" onRegister={register} onSwitch={() => nav("login")} nav={nav} />}
        {view === "profile" && <ProfileView userId={viewData} users={users} currentUser={currentUser} posts={posts} nav={nav} setUsers={setUsers} notify={notify} />}
        {view === "bookmarks" && <BookmarksView currentUser={currentUser} posts={posts} nav={nav} toggleLike={toggleLike} toggleBookmark={toggleBookmark} />}
      </div>

      <Footer nav={nav} />
    </div>
  );
}

function Navbar({ currentUser, nav, theme, setTheme, logout, isDark }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100, borderBottom: `1px solid ${S.border}`,
      background: isDark ? "rgba(8,12,20,0.92)" : "rgba(248,246,242,0.92)",
      backdropFilter: "blur(20px)"
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", height: 64, gap: 16 }}>
        <div onClick={() => nav("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontSize: 16, fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>I</span>
          </div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20, letterSpacing: "-0.02em" }}>Inkwell</span>
        </div>

        <div style={{ flex: 1 }} />

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {currentUser ? (
            <>
              <Btn variant="ghost" small onClick={() => nav("bookmarks")}>Bookmarks</Btn>
              <Btn variant="ghost" small onClick={() => nav("create")}>✦ Write</Btn>
              <div onClick={() => nav("profile", currentUser.id)} style={{ cursor: "pointer" }}>
                <Avatar name={currentUser.name} size={34} />
              </div>
              <Btn variant="ghost" small onClick={logout}>Sign out</Btn>
            </>
          ) : (
            <>
              <Btn variant="ghost" small onClick={() => nav("login")}>Sign in</Btn>
              <Btn variant="primary" small onClick={() => nav("register")}>Join free</Btn>
            </>
          )}
          <button onClick={() => setTheme(t => t === "dark" ? "light" : "dark")} style={{
            background: "transparent", border: `1px solid ${S.border}`, borderRadius: 8,
            padding: "6px 10px", cursor: "pointer", color: S.muted, fontSize: 16
          }}>{isDark ? "☀" : "☽"}</button>
        </div>
      </div>
    </nav>
  );
}

function HomeView({ posts, currentUser, search, setSearch, filterCat, setFilterCat, nav, toggleLike, toggleBookmark }) {
  const featured = posts.filter(p => p.featured).slice(0, 2);
  const rest = posts.filter(p => !p.featured || search || filterCat !== "All");
  const showRest = search || filterCat !== "All" ? posts : rest;

  return (
    <div style={{ paddingTop: 48, paddingBottom: 80 }}>
      {!search && filterCat === "All" && featured.length > 0 && (
        <div style={{ marginBottom: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
            <div style={{ height: 1, flex: 1, background: S.border }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: S.muted, letterSpacing: "0.15em", textTransform: "uppercase" }}>Featured</span>
            <div style={{ height: 1, flex: 1, background: S.border }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            {featured.map(p => <FeaturedCard key={p.id} post={p} currentUser={currentUser} nav={nav} toggleLike={toggleLike} toggleBookmark={toggleBookmark} />)}
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 12, marginBottom: 32, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: "1 1 240px" }}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: S.muted, fontSize: 16 }}>⌕</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search posts…"
            style={{ width: "100%", background: S.surface2, border: `1px solid ${S.border}`, borderRadius: 8, padding: "9px 12px 9px 36px", color: S.text, fontSize: 14, fontFamily: "'Lora', serif", outline: "none" }} />
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["All", ...CATEGORIES].map(c => (
            <button key={c} onClick={() => setFilterCat(c)} style={{
              padding: "6px 14px", borderRadius: 20, border: `1px solid ${filterCat === c ? "var(--accent)" : S.border}`,
              background: filterCat === c ? "var(--accentBg)" : "transparent",
              color: filterCat === c ? "var(--accent)" : S.muted, cursor: "pointer", fontSize: 12,
              fontFamily: "'JetBrains Mono', monospace", fontWeight: 500, transition: "all 0.2s"
            }}>{c}</button>
          ))}
        </div>
      </div>

      {showRest.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 20px", color: S.muted }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>✦</div>
          <p style={{ fontSize: 18, fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}>No stories found</p>
          <p style={{ fontSize: 14, marginTop: 8 }}>Try a different search or category</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {showRest.map(p => <PostRow key={p.id} post={p} currentUser={currentUser} nav={nav} toggleLike={toggleLike} toggleBookmark={toggleBookmark} />)}
        </div>
      )}
    </div>
  );
}

function FeaturedCard({ post: p, currentUser, nav, toggleLike, toggleBookmark }) {
  const liked = currentUser && p.likedBy.includes(currentUser.id);
  const bm = currentUser && p.bookmarkedBy.includes(currentUser.id);
  return (
    <div style={{
      background: p.coverColor, borderRadius: 16, padding: 32, cursor: "pointer",
      border: `1px solid ${p.accentColor}22`, position: "relative", overflow: "hidden",
      minHeight: 280, display: "flex", flexDirection: "column", justifyContent: "flex-end"
    }} onClick={() => nav("post", p.id)}>
      <div style={{ position: "absolute", top: 0, right: 0, width: 200, height: 200, borderRadius: "50%", background: p.accentColor, opacity: 0.07, transform: "translate(40%, -40%)" }} />
      <Tag label={p.category} color={p.accentColor} />
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600, lineHeight: 1.3, marginTop: 12, color: "#f0ece4" }}>{p.title}</h2>
      <p style={{ fontSize: 14, color: "rgba(240,236,228,0.65)", marginTop: 8, lineHeight: 1.6 }}>{p.excerpt}</p>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 20 }}>
        <Avatar name={p.authorName} size={28} />
        <span style={{ fontSize: 13, color: "rgba(240,236,228,0.7)" }}>{p.authorName}</span>
        <span style={{ marginLeft: "auto", fontSize: 12, color: "rgba(240,236,228,0.5)", fontFamily: "'JetBrains Mono', monospace" }}>{p.readTime}m read</span>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 12 }} onClick={e => e.stopPropagation()}>
        <button onClick={() => toggleLike(p.id)} style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 6, padding: "4px 10px", cursor: "pointer", color: liked ? p.accentColor : "rgba(240,236,228,0.5)", fontSize: 13, fontFamily: "'JetBrains Mono', monospace", display: "flex", alignItems: "center", gap: 4 }}>
          {liked ? "♥" : "♡"} {p.likes}
        </button>
        <button onClick={() => toggleBookmark(p.id)} style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 6, padding: "4px 10px", cursor: "pointer", color: bm ? p.accentColor : "rgba(240,236,228,0.5)", fontSize: 13 }}>
          {bm ? "⊛" : "⊕"}
        </button>
      </div>
    </div>
  );
}

function PostRow({ post: p, currentUser, nav, toggleLike, toggleBookmark }) {
  const liked = currentUser && p.likedBy.includes(currentUser.id);
  const bm = currentUser && p.bookmarkedBy.includes(currentUser.id);
  return (
    <div style={{ padding: "24px 0", borderBottom: `1px solid ${S.border}`, display: "flex", gap: 20, alignItems: "flex-start", cursor: "pointer" }}
      onClick={() => nav("post", p.id)}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <Avatar name={p.authorName} size={26} />
          <span style={{ fontSize: 13, color: S.muted }}>{p.authorName}</span>
          <span style={{ color: S.border, fontSize: 12 }}>·</span>
          <span style={{ fontSize: 12, color: S.muted, fontFamily: "'JetBrains Mono', monospace" }}>{timeAgo(p.createdAt)}</span>
          <Tag label={p.category} color={p.accentColor || "var(--accent)"} />
        </div>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, fontWeight: 600, lineHeight: 1.3, marginBottom: 6 }}>{p.title}</h3>
        <p style={{ fontSize: 14, color: S.muted, lineHeight: 1.6 }}>{p.excerpt}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14 }} onClick={e => e.stopPropagation()}>
          <button onClick={() => toggleLike(p.id)} style={{ background: "none", border: "none", cursor: "pointer", color: liked ? "var(--accent)" : S.muted, fontSize: 13, fontFamily: "'JetBrains Mono', monospace", display: "flex", alignItems: "center", gap: 4, padding: 0 }}>
            {liked ? "♥" : "♡"} {p.likes}
          </button>
          <span style={{ fontSize: 13, color: S.muted, fontFamily: "'JetBrains Mono', monospace" }}>💬 {p.comments.length}</span>
          <span style={{ fontSize: 12, color: S.muted, fontFamily: "'JetBrains Mono', monospace", marginLeft: "auto" }}>{p.readTime}m read</span>
          <button onClick={() => toggleBookmark(p.id)} style={{ background: "none", border: "none", cursor: "pointer", color: bm ? "var(--accent)" : S.muted, fontSize: 16, padding: 0 }}>
            {bm ? "⊛" : "⊕"}
          </button>
        </div>
      </div>
      <div style={{ width: 80, height: 80, borderRadius: 8, background: p.coverColor || S.surface2, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, border: `1px solid ${S.border}` }}>
        <span style={{ color: p.accentColor || "var(--accent)", opacity: 0.6 }}>✦</span>
      </div>
    </div>
  );
}

function PostView({ postId, posts, currentUser, nav, toggleLike, toggleBookmark, addComment, deletePost, notify }) {
  const post = posts.find(p => p.id === postId);
  const [commentText, setCommentText] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  if (!post) return <div style={{ padding: 80, textAlign: "center", color: S.muted }}>Post not found.</div>;
  const liked = currentUser && post.likedBy.includes(currentUser.id);
  const bm = currentUser && post.bookmarkedBy.includes(currentUser.id);
  const isAuthor = currentUser && currentUser.id === post.authorId;
  const topComments = post.comments.filter(c => !c.parentId);
  const replies = (parentId) => post.comments.filter(c => c.parentId === parentId);

  const handleComment = () => {
    if (!currentUser) { notify("Sign in to comment.", "info"); return; }
    addComment(post.id, commentText); setCommentText("");
  };
  const handleReply = (parentId) => {
    if (!replyText.trim()) return;
    addComment(post.id, replyText, parentId); setReplyTo(null); setReplyText("");
  };

  return (
    <article style={{ maxWidth: 720, margin: "0 auto", paddingTop: 48, paddingBottom: 80 }}>
      <div style={{ marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
        <button onClick={() => nav("home")} style={{ background: "none", border: "none", cursor: "pointer", color: S.muted, fontSize: 14, fontFamily: "'JetBrains Mono', monospace", padding: 0, display: "flex", alignItems: "center", gap: 6 }}>← Back</button>
        <Tag label={post.category} color={post.accentColor || "var(--accent)"} />
      </div>

      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 700, lineHeight: 1.15, marginBottom: 20, letterSpacing: "-0.02em" }}>{post.title}</h1>

      <p style={{ fontSize: 19, color: S.muted, fontStyle: "italic", lineHeight: 1.6, marginBottom: 28, fontFamily: "'Lora', serif" }}>{post.excerpt}</p>

      <div style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: 24, borderBottom: `1px solid ${S.border}`, marginBottom: 40 }}>
        <div onClick={() => nav("profile", post.authorId)} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar name={post.authorName} size={40} />
          <div>
            <p style={{ fontSize: 14, fontWeight: 500 }}>{post.authorName}</p>
            <p style={{ fontSize: 12, color: S.muted, fontFamily: "'JetBrains Mono', monospace" }}>{timeAgo(post.createdAt)} · {post.readTime}m read</p>
          </div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          {isAuthor && <>
            <Btn variant="ghost" small onClick={() => nav("edit", post.id)}>Edit</Btn>
            <Btn variant="danger" small onClick={() => { if (window.confirm?.("Delete this post?") !== false) deletePost(post.id); }}>Delete</Btn>
          </>}
          <button onClick={() => toggleBookmark(post.id)} style={{ background: bm ? "var(--accentBg)" : "transparent", border: `1px solid ${S.border}`, borderRadius: 8, padding: "6px 12px", cursor: "pointer", color: bm ? "var(--accent)" : S.muted, fontSize: 18 }}>{bm ? "⊛" : "⊕"}</button>
        </div>
      </div>

      <div style={{ lineHeight: 1.9, fontSize: 17 }}>
        {post.content.split("\n\n").map((para, i) => (
          <p key={i} style={{ marginBottom: 22 }}>{para}</p>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 32, flexWrap: "wrap" }}>
        {(post.tags || []).map(t => <Tag key={t} label={t} color={post.accentColor || "var(--accent)"} />)}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 32, padding: "20px 0", borderTop: `1px solid ${S.border}`, borderBottom: `1px solid ${S.border}` }}>
        <button onClick={() => toggleLike(post.id)} style={{ display: "flex", alignItems: "center", gap: 8, background: liked ? "var(--accentBg)" : "transparent", border: `1px solid ${liked ? "var(--accent)" : S.border}`, borderRadius: 8, padding: "8px 16px", cursor: "pointer", color: liked ? "var(--accent)" : S.muted, fontSize: 14, fontFamily: "'JetBrains Mono', monospace", transition: "all 0.2s" }}>
          {liked ? "♥" : "♡"} {post.likes} {post.likes === 1 ? "like" : "likes"}
        </button>
        <span style={{ fontSize: 14, color: S.muted, fontFamily: "'JetBrains Mono', monospace" }}>💬 {post.comments.length} comments</span>
      </div>

      <section style={{ marginTop: 48 }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 600, marginBottom: 28 }}>Discussion</h2>
        {currentUser ? (
          <div style={{ marginBottom: 32 }}>
            <Textarea value={commentText} onChange={e => setCommentText(e.target.value)} placeholder="Share your thoughts…" rows={3} style={{ width: "100%", marginBottom: 10 }} />
            <Btn onClick={handleComment} disabled={!commentText.trim()}>Post comment</Btn>
          </div>
        ) : (
          <div style={{ background: S.surface, border: `1px solid ${S.border}`, borderRadius: 12, padding: "20px 24px", marginBottom: 32, textAlign: "center" }}>
            <p style={{ color: S.muted, marginBottom: 12 }}>Join the conversation</p>
            <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
              <Btn onClick={() => nav("login")} variant="outline" small>Sign in</Btn>
              <Btn onClick={() => nav("register")} small>Create account</Btn>
            </div>
          </div>
        )}

        {topComments.length === 0 ? (
          <p style={{ color: S.muted, fontSize: 14, fontStyle: "italic" }}>No comments yet. Be the first to respond.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {topComments.map(c => (
              <div key={c.id} style={{ paddingBottom: 20, borderBottom: `1px solid ${S.border}`, marginBottom: 20 }}>
                <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                  <Avatar name={c.authorName} size={30} />
                  <div>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{c.authorName}</span>
                    <span style={{ fontSize: 11, color: S.muted, marginLeft: 8, fontFamily: "'JetBrains Mono', monospace" }}>{timeAgo(c.createdAt)}</span>
                  </div>
                </div>
                <p style={{ fontSize: 15, lineHeight: 1.7, paddingLeft: 40 }}>{c.text}</p>
                <div style={{ paddingLeft: 40, marginTop: 8, display: "flex", gap: 12, alignItems: "center" }}>
                  {currentUser && <button onClick={() => setReplyTo(replyTo === c.id ? null : c.id)} style={{ background: "none", border: "none", cursor: "pointer", color: S.muted, fontSize: 12, fontFamily: "'JetBrains Mono', monospace", padding: 0 }}>↩ Reply</button>}
                </div>
                {replyTo === c.id && (
                  <div style={{ paddingLeft: 40, marginTop: 10 }}>
                    <Textarea value={replyText} onChange={e => setReplyText(e.target.value)} placeholder={`Reply to ${c.authorName}…`} rows={2} style={{ width: "100%", marginBottom: 8 }} />
                    <div style={{ display: "flex", gap: 8 }}>
                      <Btn small onClick={() => handleReply(c.id)} disabled={!replyText.trim()}>Post reply</Btn>
                      <Btn small variant="ghost" onClick={() => setReplyTo(null)}>Cancel</Btn>
                    </div>
                  </div>
                )}
                {replies(c.id).map(r => (
                  <div key={r.id} style={{ paddingLeft: 56, marginTop: 14 }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                      <Avatar name={r.authorName} size={24} />
                      <span style={{ fontSize: 12, fontWeight: 500 }}>{r.authorName}</span>
                      <span style={{ fontSize: 11, color: S.muted, fontFamily: "'JetBrains Mono', monospace" }}>{timeAgo(r.createdAt)}</span>
                    </div>
                    <p style={{ fontSize: 14, lineHeight: 1.6, color: S.muted }}>{r.text}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </section>
    </article>
  );
}

function CreateEditView({ currentUser, post, onSubmit, nav, isEdit }) {
  const [title, setTitle] = useState(post?.title || "");
  const [excerpt, setExcerpt] = useState(post?.excerpt || "");
  const [content, setContent] = useState(post?.content || "");
  const [category, setCategory] = useState(post?.category || CATEGORIES[0]);
  const [tags, setTags] = useState(post?.tags?.join(", ") || "");

  if (!currentUser) return (
    <div style={{ textAlign: "center", padding: 80 }}>
      <p style={{ color: S.muted, marginBottom: 16 }}>Sign in to write a story.</p>
      <Btn onClick={() => nav("login")}>Sign in</Btn>
    </div>
  );

  const submit = () => {
    if (!title.trim() || !content.trim()) return;
    onSubmit({ title: title.trim(), excerpt: excerpt.trim() || title.trim(), content: content.trim(), category, tags: tags.split(",").map(t => t.trim()).filter(Boolean) });
  };

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", paddingTop: 48, paddingBottom: 80 }}>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 700, marginBottom: 32 }}>{isEdit ? "Edit story" : "Write a story"}</h1>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <Input label="Title" value={title} onChange={e => setTitle(e.target.value)} placeholder="Your story title…" />
        <Textarea label="Excerpt / Subtitle" value={excerpt} onChange={e => setExcerpt(e.target.value)} placeholder="A brief compelling summary…" rows={2} style={{ width: "100%" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label style={{ fontSize: 12, fontWeight: 500, color: S.muted, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace" }}>Category</label>
          <select value={category} onChange={e => setCategory(e.target.value)} style={{ background: S.surface2, border: `1px solid ${S.border}`, borderRadius: 8, padding: "10px 14px", color: S.text, fontSize: 15, fontFamily: "'Lora', serif", outline: "none" }}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <Input label="Tags (comma-separated)" value={tags} onChange={e => setTags(e.target.value)} placeholder="technology, design, innovation" />
        <Textarea label="Content" value={content} onChange={e => setContent(e.target.value)} placeholder="Tell your story…" rows={18} style={{ width: "100%", fontSize: 16, lineHeight: "1.8" }} />
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Btn onClick={submit} disabled={!title.trim() || !content.trim()}>{isEdit ? "Update story" : "Publish story"}</Btn>
          <Btn variant="ghost" onClick={() => nav("home")}>Cancel</Btn>
          <span style={{ marginLeft: "auto", fontSize: 12, color: S.muted, fontFamily: "'JetBrains Mono', monospace" }}>{content.split(" ").filter(Boolean).length} words · ~{Math.ceil(content.split(" ").filter(Boolean).length / 200)}m read</span>
        </div>
      </div>
    </div>
  );
}

function AuthView({ mode, onLogin, onRegister, onSwitch, nav }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    setError("");
    if (mode === "login") {
      if (!onLogin(email, password)) setError("Invalid email or password.");
      else nav("home");
    } else {
      if (!name.trim()) { setError("Name is required."); return; }
      if (!email.includes("@")) { setError("Enter a valid email."); return; }
      if (password.length < 4) { setError("Password must be 4+ characters."); return; }
      if (!onRegister(name, email, password)) setError("Email already in use.");
      else nav("home");
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "80px auto 80px", padding: 40, background: S.surface, borderRadius: 16, border: `1px solid ${S.border}` }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>✦</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700 }}>{mode === "login" ? "Welcome back" : "Join Inkwell"}</h1>
        <p style={{ color: S.muted, marginTop: 6, fontSize: 14 }}>{mode === "login" ? "Sign in to your account" : "Create your free account"}</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {mode === "register" && <Input label="Full name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" style={{ width: "100%" }} />}
        <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" style={{ width: "100%" }} />
        <Input label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" style={{ width: "100%" }} />
        {error && <p style={{ color: "#f87171", fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>{error}</p>}
        <Btn onClick={submit} style={{ width: "100%", justifyContent: "center", marginTop: 4 }}>{mode === "login" ? "Sign in" : "Create account"}</Btn>
        <p style={{ textAlign: "center", fontSize: 13, color: S.muted }}>
          {mode === "login" ? "New here? " : "Already have an account? "}
          <button onClick={onSwitch} style={{ background: "none", border: "none", color: "var(--accent)", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>{mode === "login" ? "Create an account" : "Sign in"}</button>
        </p>
        {mode === "login" && (
          <div style={{ marginTop: 8, padding: 12, background: S.surface2, borderRadius: 8, fontSize: 12, color: S.muted, fontFamily: "'JetBrains Mono', monospace" }}>
            Demo: elena@ink.pub / pass
          </div>
        )}
      </div>
    </div>
  );
}

function ProfileView({ userId, users, currentUser, posts, nav, setUsers, notify }) {
  const user = users.find(u => u.id === userId);
  const userPosts = posts.filter(p => p.authorId === userId);
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState(user?.bio || "");
  const isOwn = currentUser?.id === userId;
  if (!user) return <div style={{ padding: 80, textAlign: "center", color: S.muted }}>User not found.</div>;
  const saveProfile = () => {
    setUsers(us => us.map(u => u.id === userId ? { ...u, bio } : u));
    setEditing(false); notify("Profile updated!");
  };
  const totalLikes = userPosts.reduce((a, p) => a + p.likes, 0);
  return (
    <div style={{ maxWidth: 720, margin: "0 auto", paddingTop: 48, paddingBottom: 80 }}>
      <div style={{ display: "flex", gap: 24, alignItems: "flex-start", marginBottom: 40, flexWrap: "wrap" }}>
        <Avatar name={user.name} size={80} />
        <div style={{ flex: 1 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 700 }}>{user.name}</h1>
          <p style={{ color: S.muted, fontSize: 13, fontFamily: "'JetBrains Mono', monospace", marginTop: 4 }}>Joined {new Date(user.joinedAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
          {editing ? (
            <div style={{ marginTop: 12 }}>
              <Textarea value={bio} onChange={e => setBio(e.target.value)} rows={3} style={{ width: "100%", marginBottom: 8 }} />
              <div style={{ display: "flex", gap: 8 }}>
                <Btn small onClick={saveProfile}>Save</Btn>
                <Btn small variant="ghost" onClick={() => setEditing(false)}>Cancel</Btn>
              </div>
            </div>
          ) : (
            <p style={{ marginTop: 10, fontSize: 15, color: S.muted, lineHeight: 1.6 }}>{user.bio || "No bio yet."}</p>
          )}
          {isOwn && !editing && <Btn variant="ghost" small onClick={() => setEditing(true)} style={{ marginTop: 10 }}>Edit profile</Btn>}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 40 }}>
        {[["Posts", userPosts.length], ["Total likes", totalLikes], ["Comments", userPosts.reduce((a, p) => a + p.comments.length, 0)]].map(([label, val]) => (
          <div key={label} style={{ background: S.surface, border: `1px solid ${S.border}`, borderRadius: 12, padding: "16px 20px", textAlign: "center" }}>
            <p style={{ fontSize: 28, fontWeight: 600, fontFamily: "'Playfair Display', serif" }}>{val}</p>
            <p style={{ fontSize: 12, color: S.muted, fontFamily: "'JetBrains Mono', monospace", marginTop: 4 }}>{label}</p>
          </div>
        ))}
      </div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600, marginBottom: 20 }}>Stories by {user.name.split(" ")[0]}</h2>
      {userPosts.length === 0 ? <p style={{ color: S.muted, fontStyle: "italic" }}>No stories published yet.</p> : (
        userPosts.map(p => <PostRow key={p.id} post={p} currentUser={currentUser} nav={nav} toggleLike={() => {}} toggleBookmark={() => {}} />)
      )}
    </div>
  );
}

function BookmarksView({ currentUser, posts, nav, toggleLike, toggleBookmark }) {
  if (!currentUser) return (
    <div style={{ textAlign: "center", padding: 80 }}>
      <p style={{ color: S.muted, marginBottom: 16 }}>Sign in to see your bookmarks.</p>
      <Btn onClick={() => nav("login")}>Sign in</Btn>
    </div>
  );
  const bookmarked = posts.filter(p => p.bookmarkedBy.includes(currentUser.id));
  return (
    <div style={{ maxWidth: 720, margin: "0 auto", paddingTop: 48, paddingBottom: 80 }}>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Bookmarks</h1>
      <p style={{ color: S.muted, marginBottom: 32, fontSize: 14 }}>{bookmarked.length} saved {bookmarked.length === 1 ? "story" : "stories"}</p>
      {bookmarked.length === 0 ? <p style={{ color: S.muted, fontStyle: "italic" }}>No bookmarks yet. Save stories to read later.</p> : (
        bookmarked.map(p => <PostRow key={p.id} post={p} currentUser={currentUser} nav={nav} toggleLike={toggleLike} toggleBookmark={toggleBookmark} />)
      )}
    </div>
  );
}

function Footer({ nav }) {
  return (
    <footer style={{ borderTop: `1px solid ${S.border}`, padding: "40px 24px", textAlign: "center" }}>
      <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>✦ Inkwell</p>
      <p style={{ fontSize: 12, color: S.muted, fontFamily: "'JetBrains Mono', monospace" }}>A place for thoughtful writing. © 2026 Inkwell.</p>
    </footer>
  );
}