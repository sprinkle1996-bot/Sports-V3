/* ---------- SPORTS V3: GENERATE 180x180 GLASS SCORE-BUG ICON FOR iOS ---------- */
(function generateV3Icon() {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 180;
    canvas.height = 180;
    const ctx = canvas.getContext("2d");

    const bg = ctx.createLinearGradient(0, 0, 180, 180);
    bg.addColorStop(0, "#2b2f77");
    bg.addColorStop(0.55, "#10122e");
    bg.addColorStop(1, "#05060f");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 180, 180);

    ctx.globalAlpha = 0.35;
    ctx.fillStyle = "#0a84ff";
    ctx.beginPath(); ctx.arc(148, 24, 58, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = "#30d158";
    ctx.beginPath(); ctx.arc(18, 164, 52, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;

    const roundRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    const glass = ctx.createLinearGradient(0, 38, 0, 142);
    glass.addColorStop(0, "rgba(255,255,255,0.28)");
    glass.addColorStop(1, "rgba(255,255,255,0.06)");
    roundRect(24, 38, 132, 104, 28);
    ctx.fillStyle = glass;
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#ffd60a";
    ctx.beginPath(); ctx.arc(48, 70, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff";
    roundRect(68, 62, 52, 15, 7.5); ctx.fill();
    const accent = ctx.createLinearGradient(128, 0, 144, 0);
    accent.addColorStop(0, "#64d2ff");
    accent.addColorStop(1, "#30d158");
    ctx.fillStyle = accent;
    roundRect(128, 60, 16, 19, 5); ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.35)";
    roundRect(38, 88, 104, 2.5, 1.25); ctx.fill();

    ctx.fillStyle = "#64d2ff";
    ctx.beginPath(); ctx.arc(48, 113, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    roundRect(68, 105, 42, 15, 7.5); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    roundRect(128, 103, 16, 19, 5); ctx.fill();

    ctx.fillStyle = "#ff453a";
    ctx.beginPath(); ctx.arc(140, 48, 5, 0, Math.PI * 2); ctx.fill();

    const pngUrl = canvas.toDataURL("image/png");
    const link = document.getElementById("apple-icon-link");
    if (link) link.href = pngUrl;
  } catch {}
})();

const STORAGE_KEY = "sportsHubFavorites_v1";
const LEAGUE_ORDER_KEY = "sportsHubLeagueOrder_v1";
const NEWS_WORKER_URL = "https://sportshub-news.sprinkle1996.workers.dev";
const PLAYOFF_LEAGUES = new Set([
  "football/college-football",
  "football/nfl",
  "basketball/nba",
  "hockey/nhl",
  "baseball/mlb",
  "soccer/uefa.champions",
  "cricket/8048",
  "basketball/mens-college-basketball",
  "baseball/college-baseball"
]);

const LEAGUES = [
  {
    path: "football/college-football", label: "CFB", type: "team",
    subreddit: "CFB", queryParams: "groups=80&limit=200", allLabel: "All FBS",
    ytChannels: [
      { name: "CBS Sports", id: "UCja8sZ2T4ylIqjggA1Zuukg" },
      { name: "NBC Sports", id: "UCqZQlzSHbVJrwrn5XvzrzcA" },
      { name: "ESPN", id: "UCiWLfSweyRNmLpgEHekhoAg" }
    ],
    rss: [
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/college-football/" },
      { source: "Yahoo Sports", url: "https://sports.yahoo.com/ncaaf/rss.xml" }
    ]
  },
  {
    path: "basketball/mens-college-basketball", label: "CBB", type: "team",
    subreddit: "CollegeBasketball", queryParams: "groups=50&limit=200", allLabel: "All D1",
    ytChannels: [
      { name: "CBS Sports", id: "UCja8sZ2T4ylIqjggA1Zuukg" },
      { name: "ESPN", id: "UCiWLfSweyRNmLpgEHekhoAg" }
    ],
    rss: [
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/college-basketball/" },
      { source: "Yahoo Sports", url: "https://sports.yahoo.com/ncaab/rss.xml" }
    ]
  },
  {
    path: "football/nfl", label: "NFL", type: "team",
    subreddit: "nfl",
    ytChannels: [
      { name: "NFL", id: "UCDVYQ4Zhbm3S2dlz7P1GBDg" },
      { name: "CBS Sports", id: "UCja8sZ2T4ylIqjggA1Zuukg" },
      { name: "NBC Sports", id: "UCqZQlzSHbVJrwrn5XvzrzcA" }
    ],
    rss: [
      { source: "ProFootballTalk", url: "https://profootballtalk.nbcsports.com/feed/" },
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/nfl/" },
      { source: "Yahoo Sports", url: "https://sports.yahoo.com/nfl/rss.xml" }
    ]
  },
  {
    path: "soccer/eng.1", label: "EPL", type: "team",
    subreddit: "soccer",
    ytChannels: [
      { name: "NBC Sports", id: "UCqZQlzSHbVJrwrn5XvzrzcA" }
    ],
    rss: [
      { source: "The Guardian", url: "https://www.theguardian.com/football/premierleague/rss" },
      { source: "BBC Sport", url: "https://feeds.bbci.co.uk/sport/football/premier-league/rss.xml" },
      { source: "Sky Sports", url: "https://www.skysports.com/rss/0,20514,11095,00.xml" }
    ]
  },
  {
    path: "soccer/uefa.champions", label: "UCL", type: "team",
    subreddit: "soccer",
    ytChannels: [
      { name: "CBS Sports", id: "UCja8sZ2T4ylIqjggA1Zuukg" }
    ],
    rss: [
      { source: "The Guardian", url: "https://www.theguardian.com/football/championsleague/rss" },
      { source: "BBC Sport", url: "https://feeds.bbci.co.uk/sport/football/champions-league/rss.xml" },
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/soccer/" }
    ]
  },
  {
    path: "racing/f1", label: "F1", type: "leaderboard",
    subreddit: "formula1",
    ytChannels: [
      { name: "Formula 1", id: "UCB_qr75-ydFVKSF9Dmo6izg" }
    ],
    rss: [
      { source: "Formula 1", url: "https://www.formula1.com/content/fom-website/en/latest/all.xml" },
      { source: "The Race", url: "https://www.the-race.com/rss" },
      { source: "BBC Sport", url: "https://feeds.bbci.co.uk/sport/formula1/rss.xml" }
    ]
  },
  {
    path: "golf/pga", label: "Golf", type: "leaderboard",
    subTours: [
      { path: "golf/pga", label: "PGA Tour" },
      { path: "golf/eur", label: "DP World Tour" }
    ],
    subreddit: "golf",
    ytChannels: [
      { name: "PGA TOUR", id: "UCKwGZZMrhNYKzucCtTPY2Nw" }
    ],
    rss: [
      { source: "GOLF.com", url: "https://golf.com/feed" },
      { source: "The Guardian", url: "https://www.theguardian.com/sport/golf/rss" },
      { source: "BBC Sport", url: "https://feeds.bbci.co.uk/sport/golf/rss.xml" }
    ]
  },
  {
    path: "hockey/nhl", label: "NHL", type: "team",
    subreddit: "hockey",
    ytChannels: [
      { name: "NHL", id: "UCqFMzb-4AUf6WAIbl132QKA" }
    ],
    rss: [
      { source: "The Guardian", url: "https://www.theguardian.com/sport/nhl/rss" },
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/nhl/" },
      { source: "Yahoo Sports", url: "https://sports.yahoo.com/nhl/rss.xml" }
    ]
  },
  {
    path: "basketball/nba", label: "NBA", type: "team",
    subreddit: "nba",
    ytChannels: [
      { name: "NBA", id: "UCWJ2lWNubArHWmf3FIHbfcQ" }
    ],
    rss: [
      { source: "The Guardian", url: "https://www.theguardian.com/sport/nba/rss" },
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/nba/" },
      { source: "Yahoo Sports", url: "https://sports.yahoo.com/nba/rss.xml" }
    ]
  },
  {
    path: "baseball/mlb", label: "MLB", type: "team",
    subreddit: "baseball",
    ytChannels: [
      { name: "MLB", id: "UCoLrcjPV5PbUrUyXq5mjc_A" }
    ],
    rss: [
      { source: "MLB Trade Rumors", url: "https://www.mlbtraderumors.com/feed" },
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/mlb/" },
      { source: "Yahoo Sports", url: "https://sports.yahoo.com/mlb/rss.xml" }
    ]
  },
  {
    path: "baseball/college-baseball", label: "CBase", type: "team",
    subreddit: "collegebaseball", queryParams: "limit=400", allLabel: "All D1",
    ytChannels: [
      { name: "ESPN", id: "UCiWLfSweyRNmLpgEHekhoAg" }
    ],
    rss: [
      { source: "D1Baseball", url: "https://d1baseball.com/feed/" },
      { source: "Baseball America", url: "https://www.baseballamerica.com/feed/" }
    ]
  },
  {
    path: "cricket/8048", label: "IPL", type: "team",
    subreddit: "IPL",
    ytChannels: [
      { name: "ESPNcricinfo", id: "UCkBY0aHJP9BwjZLDYxAQrKg" }
    ],
    rss: [
      { source: "ESPNcricinfo", url: "https://www.espncricinfo.com/rss/content/story/feeds/6.xml" },
      { source: "The Guardian", url: "https://www.theguardian.com/sport/cricket/rss" },
      { source: "BBC Sport", url: "https://feeds.bbci.co.uk/sport/cricket/rss.xml" }
    ]
  }
];

/* ---------- 2026 F1 DRIVER-TO-TEAM FALLBACK MAP ---------- */
const F1_DRIVER_TEAMS = [
  { match: ["norris", "piastri", "fornaroli"], team: "McLaren" },
  { match: ["russell", "antonelli", "vesti"], team: "Mercedes" },
  { match: ["leclerc", "hamilton", "beganovic"], team: "Ferrari" },
  { match: ["verstappen", "hadjar", "iwasa"], team: "Red Bull" },
  { match: ["lawson", "lindblad", "tsunoda", "tsolov"], team: "Racing Bulls" },
  { match: ["alonso", "stroll", "crawford"], team: "Aston Martin" },
  { match: ["albon", "sainz", "browning"], team: "Williams" },
  { match: ["gasly", "colapinto", "aron", "mini"], team: "Alpine" },
  { match: ["ocon", "bearman", "hirakawa", "camara", "câmara"], team: "Haas" },
  { match: ["bortoleto", "hulkenberg", "hülkenberg", "slater"], team: "Audi" },
  { match: ["perez", "pérez", "bottas", "herta"], team: "Cadillac" }
];

function getF1DriverTeam(compObj, driverName) {
  const apiTeam = compObj?.vehicle?.manufacturer
    || compObj?.team?.shortDisplayName
    || compObj?.team?.displayName
    || compObj?.team?.name
    || compObj?.athlete?.team?.shortDisplayName
    || compObj?.athlete?.team?.displayName
    || compObj?.manufacturer?.name
    || "";
  if (apiTeam) return apiTeam;

  const lower = (driverName || "").toLowerCase();
  for (const entry of F1_DRIVER_TEAMS) {
    if (entry.match.some(m => lower.includes(m))) return entry.team;
  }
  return "";
}

/* ---------- DRAFTKINGS LINKS (restored v22 at Justin's request) ---------- */
const DK_LEAGUE_URLS = {
  "football/college-football": "https://sportsbook.draftkings.com/leagues/football/ncaaf",
  "basketball/mens-college-basketball": "https://sportsbook.draftkings.com/leagues/basketball/ncaab",
  "football/nfl": "https://sportsbook.draftkings.com/leagues/football/nfl",
  "soccer/eng.1": "https://sportsbook.draftkings.com/leagues/soccer/england---premier-league",
  "soccer/uefa.champions": "https://sportsbook.draftkings.com/leagues/soccer/uefa-champions-league",
  "racing/f1": "https://sportsbook.draftkings.com/leagues/motorsports/formula-1",
  "golf/pga": "https://sportsbook.draftkings.com/leagues/golf/pga-tour",
  "golf/eur": "https://sportsbook.draftkings.com/leagues/golf/dp-world-tour",
  "hockey/nhl": "https://sportsbook.draftkings.com/leagues/hockey/nhl",
  "basketball/nba": "https://sportsbook.draftkings.com/leagues/basketball/nba",
  "baseball/mlb": "https://sportsbook.draftkings.com/leagues/baseball/mlb",
  "baseball/college-baseball": "https://sportsbook.draftkings.com/leagues/baseball/ncaa-baseball",
  "cricket/8048": "https://sportsbook.draftkings.com/leagues/cricket/indian-premier-league"
};

function renderDraftKingsPill(comp, leaguePath, state) {
  if (state === "post") return "";
  const odds = comp?.odds?.[0];
  let url = "";
  const candidates = [
    odds?.link?.href,
    typeof odds?.link === "string" ? odds.link : "",
    odds?.url,
    odds?.provider?.url
  ];
  for (const c of candidates) {
    if (c && typeof c === "string" && c.toLowerCase().includes("draftkings.com")) {
      url = c;
      break;
    }
  }
  if (!url) url = DK_LEAGUE_URLS[leaguePath] || "";
  if (!url) return "";
  return `<a class="dk-pill" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">👑 DraftKings</a>`;
}


/* ---------- REDDIT GAME & POST-GAME THREAD LINKS ---------- */
/* ---------- REDDIT GAME THREADS ----------
   Pills start as a precise Reddit operator search, then resolve in
   the background to the actual thread. Reddit blocks unauthenticated
   API reads, so resolution uses the Arctic Shift archive (CORS-open,
   near-real-time): fetch the subreddit's posts in a narrow window
   around tip-off, then match locally on flair/title format + both
   team names + posting time. Only a confident match replaces the
   search link; anything ambiguous keeps the precise search. */
const REDDIT_ARCHIVE_URL = "https://arctic-shift.photon-reddit.com/api/posts/search";
const redditResolveCache = new Map();
const redditGroupInflight = new Map();
let redditPillObserver = null;
let redditQueueTail = Promise.resolve();

function redditThreadLabels(leaguePath) {
  if (leaguePath.startsWith("soccer/") || leaguePath.startsWith("cricket/"))
    return { live: "Match Thread", post: "Post-Match", livePhrase: "Match Thread", postPhrases: ["Post-Match Thread", "Post Match Thread"] };
  if (leaguePath === "racing/f1")
    return { live: "Race Thread", post: "Post-Race", livePhrase: "Race Discussion", postPhrases: ["Post-Race Discussion", "Post Race Discussion"] };
  if (leaguePath === "golf/pga" || leaguePath === "golf/eur")
    return { live: "Event Thread", post: "Post-Round", livePhrase: "Discussion", postPhrases: ["Post-Round", "Post Round"] };
  return { live: "Game Thread", post: "Post Game", livePhrase: "Game Thread", postPhrases: ["Post Game Thread", "Postgame Thread", "[PGT]"] };
}

function redditSearchUrl(sub, kind, labels, awayName, homeName, eventName, eventDate) {
  const ageDays = eventDate ? (Date.now() - new Date(eventDate).getTime()) / 86400000 : 0;
  const t = ageDays > 25 ? "year" : ageDays > 6 ? "month" : "week";
  const title = (v) => `title:"${String(v).replace(/"/g, "")}"`;
  let q;
  if (eventName && !awayName) {
    const phrase = kind === "live" ? labels.livePhrase : labels.postPhrases[0];
    q = `${title(phrase)} ${title(eventName)} self:true`;
  } else if (kind === "live") {
    q = `${title(labels.livePhrase)} ${title(awayName)} ${title(homeName)} self:true`;
  } else {
    const phrases = labels.postPhrases.map(title).join(" OR ");
    q = `(${phrases}) ${title(awayName)} ${title(homeName)} self:true`;
  }
  return `https://www.reddit.com/r/${sub}/search/?restrict_sr=1&sort=new&t=${t}&q=${encodeURIComponent(q)}`;
}

function renderRedditPills(leaguePath, awayName, homeName, eventName = "", opts = {}) {
  const league = leagueMap[leaguePath];
  if (!league?.subreddit) return "";
  const sub = league.subreddit;
  const labels = redditThreadLabels(leaguePath);
  const eventDate = opts.eventDate || "";
  const state = opts.state || "";
  const aliases = (opts.aliases || []).filter(Boolean).join("|");
  const pill = (kind) => {
    const href = redditSearchUrl(sub, kind, labels, awayName, homeName, eventName, eventDate);
    return `<a class="reddit-pill" href="${href}" target="_blank" rel="noopener noreferrer" data-reddit-sub="${escapeHtml(sub)}" data-reddit-kind="${kind}" data-reddit-league="${escapeHtml(leaguePath)}" data-reddit-away="${escapeHtml(awayName)}" data-reddit-home="${escapeHtml(homeName)}" data-reddit-event="${escapeHtml(eventName)}" data-reddit-date="${escapeHtml(eventDate)}" data-reddit-state="${escapeHtml(state)}" data-reddit-aliases="${escapeHtml(aliases)}">💬 ${labels[kind]}</a>`;
  };
  return `\n    ${pill("live")}\n    ${pill("post")}\n  `;
}

function normalizeThreadText(v) {
  return String(v || "").toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/#\d+\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ").trim();
}

const THREAD_NAME_STOP = new Set(["the","fc","cf","sc","afc","united","city","state","university","college","team","club"]);
function teamMatchesTitle(titleNorm, names) {
  for (const name of names) {
    const n = normalizeThreadText(name);
    if (!n) continue;
    if (` ${titleNorm} `.includes(` ${n} `)) return true;
    const words = n.split(" ").filter(w => w.length > 2 && !THREAD_NAME_STOP.has(w));
    if (words.length >= 2 && words.every(w => ` ${titleNorm} `.includes(` ${w} `))) return true;
    if (words.length === 1 && words[0].length >= 4 && ` ${titleNorm} `.includes(` ${words[0]} `)) return true;
  }
  return false;
}

function classifyThreadPost(post) {
  const hay = `${post.link_flair_text || ""} ${post.title || ""}`.toLowerCase();
  if (/preview|index|weekly|daily discussion|prediction|trash talk|pregame|pre-game|pre-match|pre match|highlights?\b/.test(hay)) return "";
  if (/post[-\s]?game|postgame|post[-\s]?match|post[-\s]?race|\[pgt\]|post[-\s]?round/.test(hay)) return "post";
  if (/game thread|match thread|race thread|race discussion|live thread|event thread|discussion thread/.test(hay)) return "live";
  return "";
}

function scoreThreadMatch(post, pill) {
  if (classifyThreadPost(post) !== pill.kind) return -1;
  const titleNorm = normalizeThreadText(post.title);
  let score = 3;
  if (post.link_flair_text && classifyThreadPost({ title: "", link_flair_text: post.link_flair_text }) === pill.kind) score += 2;
  if (/^\s*\[/.test(post.title || "")) score += 1;
  if (/(bot|referee|automoderator|scores|mod)$/i.test(String(post.author || "").replace(/[^a-z]/gi, ""))) score += 1;
  if (pill.away || pill.home) {
    const awayNames = [pill.away, ...pill.aliases.filter(a => a.startsWith("away:")).map(a => a.slice(5))];
    const homeNames = [pill.home, ...pill.aliases.filter(a => a.startsWith("home:")).map(a => a.slice(5))];
    if (!teamMatchesTitle(titleNorm, awayNames)) return -1;
    if (!teamMatchesTitle(titleNorm, homeNames)) return -1;
    score += 6;
  } else if (pill.event) {
    const generic = new Set(["grand","prix","open","championship","tournament","pga","tour","presented","the","cup","classic","invitational","pro","am"]);
    const tokens = normalizeThreadText(pill.event).split(" ").filter(w => w.length > 2 && !generic.has(w));
    const hits = tokens.filter(w => ` ${titleNorm} `.includes(` ${w} `)).length;
    if (!tokens.length || hits < Math.min(2, tokens.length)) return -1;
    score += hits * 2;
  } else return -1;
  const startMs = pill.date ? new Date(pill.date).getTime() : NaN;
  const createdMs = (post.created_utc || 0) * 1000;
  if (!Number.isNaN(startMs) && createdMs) {
    const deltaH = (createdMs - startMs) / 3600000;
    if (pill.kind === "live") {
      if (deltaH < -30 || deltaH > 8) return -1;
      if (deltaH >= -6 && deltaH <= 2) score += 2;
    } else {
      if (deltaH < 0.5 || deltaH > 72) return -1;
      if (deltaH >= 1 && deltaH <= 18) score += 2;
    }
  }
  score += Math.min(2, Math.log10((post.num_comments || 0) + 1) / 2);
  return score;
}

async function fetchArchivePosts(sub, afterMs, beforeMs, maxPages = 4) {
  const posts = [];
  let before = Math.floor(beforeMs / 1000);
  const after = Math.floor(afterMs / 1000);
  for (let page = 0; page < maxPages; page++) {
    const params = new URLSearchParams({
      subreddit: sub, sort: "desc", limit: "100",
      after: String(after), before: String(before),
      fields: "id,created_utc,title,author,link_flair_text,num_comments"
    });
    let data = null;
    for (let attempt = 0; attempt < 3 && !data; attempt++) {
      try {
        const res = await fetch(`${REDDIT_ARCHIVE_URL}?${params}`, { signal: AbortSignal.timeout(15000) });
        if (res.ok) data = await res.json();
        else if (attempt < 2) await new Promise(r => setTimeout(r, 1500 * (attempt + 1)));
      } catch {
        if (attempt < 2) await new Promise(r => setTimeout(r, 1500 * (attempt + 1)));
      }
    }
    if (!data) break;
    const items = Array.isArray(data?.data) ? data.data : [];
    if (!items.length) break;
    posts.push(...items);
    const oldest = Math.min(...items.map(i => i.created_utc || before));
    if (items.length < 100 || oldest <= after + 1) break;
    before = oldest - 1;
  }
  return posts;
}

function redditPillData(el) {
  return {
    el,
    sub: el.dataset.redditSub || "",
    kind: el.dataset.redditKind || "live",
    league: el.dataset.redditLeague || "",
    away: el.dataset.redditAway || "",
    home: el.dataset.redditHome || "",
    event: el.dataset.redditEvent || "",
    date: el.dataset.redditDate || "",
    state: el.dataset.redditState || "",
    aliases: (el.dataset.redditAliases || "").split("|").filter(Boolean)
  };
}

function redditCacheKey(pill) {
  return [pill.sub, pill.kind, pill.away, pill.home, pill.event, (pill.date || "").slice(0, 10)].join("|").toLowerCase();
}

async function resolveRedditGroup(pills) {
  const first = pills[0];
  const starts = pills.map(p => new Date(p.date).getTime()).filter(t => !Number.isNaN(t));
  if (!starts.length) return;
  const isPost = first.kind === "post";
  const afterMs = Math.min(...starts) - (isPost ? 2 : 12) * 3600000;
  const beforeMs = Math.max(...starts) + (isPost ? 72 : 4) * 3600000;
  const posts = await fetchArchivePosts(first.sub, afterMs, Math.min(beforeMs, Date.now()));
  if (!posts.length) return;
  for (const pill of pills) {
    const scored = posts
      .map(post => ({ post, score: scoreThreadMatch(post, pill) }))
      .filter(x => x.score >= 9)
      .sort((a, b) => b.score - a.score);
    let url = null;
    if (scored.length && (scored.length === 1 || scored[0].score - scored[1].score >= 1.5)) {
      url = `https://www.reddit.com/r/${first.sub}/comments/${scored[0].post.id}/`;
    }
    redditResolveCache.set(redditCacheKey(pill), { url, ts: Date.now() });
    if (url && pill.el.isConnected) {
      pill.el.href = url;
      pill.el.classList.add("reddit-pill-direct");
      pill.el.title = scored[0].post.title || "";
    }
  }
}

function queueRedditResolution(els) {
  const groups = new Map();
  for (const el of els) {
    if (!el.isConnected || el.dataset.redditResolved) continue;
    const pill = redditPillData(el);
    const startMs = pill.date ? new Date(pill.date).getTime() : NaN;
    if (Number.isNaN(startMs)) continue;
    if (pill.kind === "live" && pill.state === "pre" && startMs - Date.now() > 2 * 3600000) continue;
    if (pill.kind === "post" && pill.state !== "post") continue;
    const cached = redditResolveCache.get(redditCacheKey(pill));
    if (cached && (cached.url || Date.now() - cached.ts < 30 * 60000)) {
      el.dataset.redditResolved = "1";
      if (cached.url) { el.href = cached.url; el.classList.add("reddit-pill-direct"); }
      continue;
    }
    el.dataset.redditResolved = "1";
    const groupKey = `${pill.sub}|${pill.kind}|${(pill.date || "").slice(0, 10)}`;
    if (!groups.has(groupKey)) groups.set(groupKey, []);
    groups.get(groupKey).push(pill);
  }
  for (const [groupKey, pills] of groups) {
    if (redditGroupInflight.has(groupKey)) {
      // Same sub/kind/day already queued: append these pills to a follow-up pass
      redditQueueTail = redditQueueTail.then(() => resolveRedditGroup(pills)).catch(() => {});
      continue;
    }
    const run = redditQueueTail
      .then(() => resolveRedditGroup(pills))
      .catch(() => {})
      .finally(() => { if (redditGroupInflight.get(groupKey) === run) redditGroupInflight.delete(groupKey); });
    redditGroupInflight.set(groupKey, run);
    redditQueueTail = run;
  }
}

function hydrateRedditPills() {
  try { hydrateRedditPillsInner(); } catch { /* thread resolution must never break scores */ }
}

function hydrateRedditPillsInner() {
  const els = [...document.querySelectorAll(".reddit-pill[data-reddit-sub]:not([data-reddit-resolved])")];
  if (!els.length) return;
  const urgent = els.filter(el => el.closest(".game-card.pinned, .game-card[data-state='in']"));
  if (urgent.length) queueRedditResolution(urgent);
  const rest = els.filter(el => !urgent.includes(el));
  if (!rest.length) return;
  if (!("IntersectionObserver" in window)) { queueRedditResolution(rest); return; }
  if (!redditPillObserver) {
    redditPillObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter(e => e.isIntersecting).map(e => e.target);
      visible.forEach(el => redditPillObserver.unobserve(el));
      if (visible.length) queueRedditResolution(visible);
    }, { rootMargin: "400px" });
  }
  rest.forEach(el => redditPillObserver.observe(el));
}
/* ---------- GAMBLING AD & PROMO FILTER ---------- */
const GAMBLING_AD_REGEX = /\b(draftkings|fanduel|betmgm|caesars\s*sportsbook|bet365|espn\s*bet|fanatics\s*sportsbook|hard\s*rock\s*bet|betrivers|prizepicks|underdog\s*fantasy|sleeper\s*promo|sportsbook|promo\s*code|bonus\s*bets?|no\s*sweat|deposit\s*match|sign[\s-]?up\s*bonus|bet\s*\$\d+|get\s*\$\d+|best\s*bets?|player\s*props?|prop\s*bets?|same\s*game\s*parlay|parlay\s*picks?|ats\s*picks?|against\s*the\s*spread|moneyline\s*picks?|over\/under\s*picks?|how\s*to\s*bet|betting\s*odds|betting\s*picks?|odds,\s*picks|picks,\s*odds|free\s*picks|wager|gambling|betting)\b/i;

function isGamblingAd(article) {
  const text = `${article.title || ""} ${article.description || ""} ${article.link || ""}`;
  return GAMBLING_AD_REGEX.test(text);
}

/* ---------- HOW TO WATCH MAPPING ---------- */
const YTTV_CHANNELS = [
  "abc", "cbs", "nbc", "fox", "cw", "the cw",
  "espn", "espn2", "espnu", "espnews", "espn deportes",
  "fs1", "fs2", "tnt", "tbs", "trutv", "usa", "usa net", "cnbc",
  "nfl net", "nfl network", "nba tv", "nbatv", "nhl net", "nhl network",
  "golf", "golf channel", "cbssn", "cbs sports network",
  "secn", "sec network", "accn", "acc network", "btn", "big ten network",
  "ion", "pbs", "telemundo", "univision", "tudn"
];

const STREAMING_APPS = [
  { match: ["espn+", "espn plus", "secn+", "accnx"], url: "https://www.espn.com/watch/" },
  { match: ["peacock"], url: "https://www.peacocktv.com/watch/sports" },
  { match: ["paramount+"], url: "https://www.paramountplus.com/live-tv/" },
  { match: ["prime video", "amazon", "tnf"], url: "https://www.amazon.com/gp/video/sports" },
  { match: ["apple tv", "appletv"], url: "https://tv.apple.com/sports" },
  { match: ["max", "hbo max"], url: "https://play.max.com/sports" },
  { match: ["netflix"], url: "https://www.netflix.com/" },
  { match: ["f1 tv", "f1tv"], url: "https://f1tv.formula1.com/" },
  { match: ["mlb.tv", "mlbtv"], url: "https://www.mlb.com/live-stream-games" },
  { match: ["nfl+"], url: "https://www.nfl.com/plus/" },
  { match: ["nba league pass"], url: "https://www.nba.com/watch/league-pass-stream" },
  { match: ["hulu"], url: "https://www.hulu.com/hub/sports" },
  { match: ["roku"], url: "https://therokuchannel.roku.com/" },
  { match: ["willow"], url: "https://www.willow.tv/" }
];

function resolveWatchLink(channelName) {
  const clean = (channelName || "").trim();
  const lower = clean.toLowerCase();
  if (!clean) return null;

  for (const app of STREAMING_APPS) {
    if (app.match.some(m => lower.includes(m))) {
      return { channel: clean, url: app.url, type: "stream", text: `▶ ${clean}` };
    }
  }

  if (YTTV_CHANNELS.some(ch => lower === ch || lower.startsWith(ch + " "))) {
    return { channel: clean, url: "https://tv.youtube.com/live", type: "yttv", text: `▶ ${clean} · YTTV` };
  }

  return { channel: clean, url: null, type: "other", text: clean };
}

function extractBroadcasts(comp) {
  const names = new Set();
  (comp?.broadcasts || []).forEach(b => {
    if (Array.isArray(b.names)) b.names.forEach(n => names.add(n));
    if (b.media?.shortName) names.add(b.media.shortName);
  });
  (comp?.geoBroadcasts || []).forEach(gb => {
    if (gb.media?.shortName) names.add(gb.media.shortName);
  });
  return Array.from(names).map(resolveWatchLink).filter(Boolean);
}

function renderWatchPills(comp) {
  const links = extractBroadcasts(comp);
  if (links.length === 0) return "";
  return links.slice(0, 3).map(item => {
    if (!item.url) return `<span class="watch-pill">${escapeHtml(item.text)}</span>`;
    return `<a class="watch-pill ${item.type}" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.text)}</a>`;
  }).join("");
}

function formatMoneyline(val) {
  if (val === undefined || val === null || val === "") return "";
  const num = Number(val);
  if (Number.isNaN(num)) return String(val);
  return num > 0 ? `+${num}` : `${num}`;
}

function formatOddsParts(odds, awayAbbr = "Away", homeAbbr = "Home") {
  if (!odds) return [];
  const parts = [];
  if (odds.details && odds.details !== "EVEN") parts.push(odds.details);
  else if (odds.details === "EVEN") parts.push("PK");
  if (odds.overUnder !== undefined && odds.overUnder !== null) {
    parts.push(`O/U ${odds.overUnder}`);
  }
  const awayML = formatMoneyline(odds.awayTeamOdds?.moneyLine);
  const homeML = formatMoneyline(odds.homeTeamOdds?.moneyLine);
  const drawML = formatMoneyline(odds.drawTeamOdds?.moneyLine);
  if (awayML && homeML) {
    parts.push(`ML ${awayAbbr} ${awayML}${drawML ? ` / Draw ${drawML}` : ""} / ${homeAbbr} ${homeML}`);
  }
  return parts;
}

function oddsStripHtml(parts, live = false) {
  if (!parts.length) return "";
  return `
    <div class="odds-strip${live ? " odds-strip-live" : ""}">
      <span class="odds-label">${live ? "● Live Odds" : "Odds"}</span>
      <span>${parts.map(escapeHtml).join(' <span class="odds-sep">·</span> ')}</span>
    </div>
  `;
}

function renderOddsStrip(comp, state, away, home, leaguePath = "", eventId = "") {
  if (state === "post") return "";
  const awayAbbr = away?.team?.abbreviation || "Away";
  const homeAbbr = home?.team?.abbreviation || "Home";
  // Live games: NEVER show scoreboard odds (pregame line) as live.
  // Hydrate the real live line from ESPN's core odds endpoint.
  if (state === "in" && leaguePath && eventId) {
    return `
    <div class="odds-strip odds-strip-live" data-live-odds="${escapeHtml(leaguePath)}:${escapeHtml(eventId)}" data-away-abbr="${escapeHtml(awayAbbr)}" data-home-abbr="${escapeHtml(homeAbbr)}">
      <span class="odds-label">● Live Odds</span>
      <span class="live-odds-value">…</span>
    </div>
  `;
  }
  const parts = formatOddsParts(comp?.odds?.[0], awayAbbr, homeAbbr);
  if (parts.length) return oddsStripHtml(parts, false);
  return "";
}

/* Live odds hydration: core odds endpoint per live game, cached 25s,
   refreshed by interval so lines move with the game. Neutral label
   only — no sportsbook branding or links (ad-free). */
const liveOddsCache = new Map();
async function fetchLiveOdds(leaguePath, eventId) {
  const key = `${leaguePath}:${eventId}`;
  const cached = liveOddsCache.get(key);
  if (cached && Date.now() - cached.at < 25000) return cached.odds;
  const [sport, league] = leaguePath.split("/");
  try {
    const res = await fetch(`https://sports.core.api.espn.com/v2/sports/${sport}/leagues/${league}/events/${eventId}/competitions/${eventId}/odds`);
    if (!res.ok) throw new Error("odds fetch failed");
    const data = await res.json();
    // items[0] is the PREGAME line (provider 100); the live line is
    // the "Live Odds" provider (id 200, priority 0). Taking [0]
    // showed closing pregame odds labeled as live.
    const items = data.items || [];
    // No live provider = no live line (some live games, e.g. NHL,
    // only carry the pregame entry). Return null so the strip hides
    // instead of labeling the pregame line as live.
    const odds = items.find(i => String(i.provider?.id) === "200" || /live/i.test(i.provider?.name || "")) || null;
    liveOddsCache.set(key, { at: Date.now(), odds });
    return odds;
  } catch {
    liveOddsCache.set(key, { at: Date.now(), odds: cached?.odds || null });
    return cached?.odds || null;
  }
}
async function hydrateLiveOdds(root = document) {
  const slots = root.querySelectorAll("[data-live-odds]");
  await Promise.allSettled([...slots].map(async slot => {
    const [leaguePath, eventId] = slot.dataset.liveOdds.split(/:(?=[^:]+$)/);
    const odds = await fetchLiveOdds(leaguePath, eventId);
    const parts = formatOddsParts(odds, slot.dataset.awayAbbr, slot.dataset.homeAbbr);
    const valueEl = slot.querySelector(".live-odds-value");
    if (!valueEl) return;
    if (parts.length) {
      valueEl.innerHTML = parts.map(escapeHtml).join(' <span class="odds-sep">·</span> ');
      slot.classList.remove("odds-strip-empty");
    } else {
      slot.classList.add("odds-strip-empty");
    }
  }));
}
setInterval(() => hydrateLiveOdds(), 15000);

/* ---------- X (TWITTER) WIDGET LOADER ---------- */
let xWidgetLoaded = false;
function ensureXWidgetScript(container) {
  if (window.twttr?.widgets) {
    window.twttr.widgets.load(container);
    return;
  }
  if (!xWidgetLoaded) {
    xWidgetLoaded = true;
    const s = document.createElement("script");
    s.src = "https://platform.twitter.com/widgets.js";
    s.async = true;
    s.onload = () => { if (window.twttr?.widgets) window.twttr.widgets.load(container); };
    document.body.appendChild(s);
  }
}

function guessXHandle(team, leaguePath) {
  const name = (team?.shortDisplayName || team?.name || "").toLowerCase();
  const abbr = (team?.abbreviation || "").toLowerCase();
  const map = {
    "clemson": leaguePath.includes("basketball") ? "ClemsonMBB" : "ClemsonFB",
    "south carolina": leaguePath.includes("basketball") ? "GamecockMBB" : "GamecockFB",
    "capitals": "Capitals",
    "commanders": "Commanders",
    "cowboys": "dallascowboys",
    "padres": "Padres",
    "panthers": leaguePath.includes("hockey") ? "FlaPanthers" : "Panthers",
    "chiefs": "Chiefs",
    "eagles": "Eagles",
    "ravens": "Ravens",
    "bills": "BuffaloBills",
    "lions": "Lions",
    "49ers": "49ers",
    "lakers": "Lakers",
    "celtics": "celtics",
    "warriors": "warriors",
    "arsenal": "Arsenal",
    "liverpool": "LFC",
    "man city": "ManCity",
    "chelsea": "ChelseaFC",
    "man utd": "ManUtd",
    "leeds": "LUFC",
    "real madrid": "realmadrid",
    "barcelona": "FCBarcelona",
    "mumbai indians": "mipaltan",
    "chennai super kings": "ChennaiIPL",
    "royal challengers": "RCBTweets",
    "kolkata knight riders": "KKRiders",
    "sunrisers hyderabad": "SunRisers",
    "delhi capitals": "DelhiCapitals",
    "rajasthan royals": "rajasthanroyals",
    "punjab kings": "PunjabKingsIPL",
    "gujarat titans": "gujarat_titans",
    "lucknow super giants": "LucknowIPL"
  };
  for (const [k, handle] of Object.entries(map)) {
    if (name.includes(k)) return handle;
  }
  return (team?.name || team?.shortDisplayName || abbr).replace(/[^a-zA-Z0-9]/g, "");
}

/* ---------- DOM REFERENCES & CACHES ---------- */
const leagueMap = Object.fromEntries(LEAGUES.map(l => [l.path, l]));
const leagueButtonsEl = document.getElementById("league-buttons");
const contentEl = document.getElementById("content");
const viewTabsRowEl = document.getElementById("view-tabs-row");
const favPanelEl = document.getElementById("fav-panel");
const favPanelTitleEl = document.getElementById("fav-panel-title");
const resetOrderBtnEl = document.getElementById("reset-order-btn");
const favChipsEl = document.getElementById("fav-chips");
const favInputEl = document.getElementById("fav-input");
const favLeagueSelectEl = document.getElementById("fav-league-select");
const collegeFilterEl = document.getElementById("college-filter");
const collegeAllLabelEl = document.getElementById("college-all-label");
const golfFilterEl = document.getElementById("golf-filter");
const dateBarEl = document.getElementById("date-bar");
const customDateInputEl = document.getElementById("custom-date-input");
const customDateLabelEl = document.getElementById("custom-date-label");
const statusFilterEl = document.getElementById("status-filter");
const statusAllBtnEl = document.getElementById("status-all-btn");
const statusLiveBtnEl = document.getElementById("status-live-btn");
const statusFinalBtnEl = document.getElementById("status-final-btn");
const standingsModeBarEl = document.getElementById("standings-mode-bar");
const searchInputEl = document.getElementById("search-input");
const searchClearEl = document.getElementById("search-clear");
const searchWrapEl = document.querySelector(".search-wrap");
const refreshBtnEl = document.getElementById("refresh-btn");
const ptrIndicatorEl = document.getElementById("ptr-indicator");

const playerModalBackdropEl = document.getElementById("player-modal-backdrop");
const pmAvatarEl = document.getElementById("pm-avatar");
const pmNameEl = document.getElementById("pm-name");
const pmSubEl = document.getElementById("pm-sub");
const pmBodyEl = document.getElementById("pm-body");

const newsModalBackdropEl = document.getElementById("news-modal-backdrop");
const nmSourceEl = document.getElementById("nm-source");
const nmMetaEl = document.getElementById("nm-meta");
const nmBodyEl = document.getElementById("nm-body");

const teamPageEl = document.getElementById("team-page");
const tpHeroEl = document.getElementById("tp-hero");
const tpWatermarkEl = document.getElementById("tp-watermark");
const tpNameEl = document.getElementById("tp-name");
const tpSubEl = document.getElementById("tp-sub");
const tpFollowBtnEl = document.getElementById("tp-follow-btn");
const tpBodyEl = document.getElementById("tp-body");

const summaryCache = new Map();
const recapCache = new Map();
const espnLeagueNewsCache = new Map();
const teamScheduleCache = new Map();
const teamDetailCache = new Map();
const recentScoreboardCache = new Map();
const standingsCache = new Map();
const standingsRawCache = new Map();
const cfbRankingsCache = new Map();
const ytChannelCache = new Map();
const ytHighlightSearchCache = new Map();
const highlightlyCache = new Map();
const playerStatsCache = new Map();
const articleBodyCache = new Map();
const espnArticleCache = new Map();
const openDrawers = new Map();
const openLeaderboardRecaps = new Set();
const selectedF1Sessions = new Map();
const expandedLeaderboards = new Set();
const golfLeaderboardLookup = new Map();
const golferRoundCache = new Map();

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripHtml(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html || "";
  return (tmp.textContent || tmp.innerText || "").trim();
}

function sanitizeRecapHtml(rawHtml) {
  const wrap = document.createElement("div");
  wrap.innerHTML = rawHtml || "";
  wrap.querySelectorAll("script, style, iframe, aside, figure, img, video, audio, form, button").forEach(el => el.remove());
  wrap.querySelectorAll("a").forEach(a => {
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
  });
  return wrap.innerHTML.trim();
}

function toHttps(url) {
  if (!url || typeof url !== "string") return "";
  return url.replace(/^http:\/\//i, "https://");
}

/* ---------- CUSTOM LEAGUE TAB ORDER (SAVED IN LOCALSTORAGE) ---------- */
function getOrderedLeagues() {
  try {
    const saved = JSON.parse(localStorage.getItem(LEAGUE_ORDER_KEY));
    if (Array.isArray(saved) && saved.length > 0) {
      const valid = saved.map(p => leagueMap[p]).filter(Boolean);
      const seen = new Set(valid.map(l => l.path));
      const missing = LEAGUES.filter(l => !seen.has(l.path));
      return [...valid, ...missing];
    }
  } catch {}
  return LEAGUES.slice();
}

function saveLeagueOrder(paths) {
  try { localStorage.setItem(LEAGUE_ORDER_KEY, JSON.stringify(paths)); } catch {}
}

function resetLeagueOrder() {
  try { localStorage.removeItem(LEAGUE_ORDER_KEY); } catch {}
  buildNavigation();
  if (currentLeague === "live-all") renderAllLiveScoreboard();
}

function loadFavorites() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}

let favorites = loadFavorites();
function saveFavorites() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites)); } catch {}
}

function getLeagueFavs(leaguePath) { return favorites[leaguePath] || []; }
function getActiveFavLeagues() { return getOrderedLeagues().filter(l => getLeagueFavs(l.path).length > 0); }
function hasAnyFavorites() { return getActiveFavLeagues().length > 0; }

let currentLeague = hasAnyFavorites() ? "my-teams" : getOrderedLeagues()[0].path;
let currentView = "scores";
let collegeFilter = "all";
let golfTourFilter = "all";
let statusFilter = "all";
let standingsMode = "tables";
let dateMode = "today";
let customDateStr = "";
let selectedStandingsGroup = "all";
let searchQuery = "";
let lastEvents = [];
let lastCombinedItems = [];
let lastAllLiveData = [];
let lastNewsArticles = [];
let displayedNewsArticles = [];
let displayedTeamNewsArticles = [];
let lastCombinedStandings = [];
let suppressLeagueClick = false;
let activeTeamPage = null;

/* ---------- BACK SWIPE / BACK BUTTON (HISTORY LAYERS) ---------- */
/* Opening a layer (team page, player sheet, news reader) pushes a
   history entry, so the iOS edge-swipe / Android back button closes
   the topmost layer like a native app instead of leaving the app.
   Manual closes (X, back arrow, backdrop, Esc) route through
   history.back() so the stack stays in sync. */
const navLayers = [];
const navRawClosers = {};
function navOpenLayer(name) {
  if (navLayers[navLayers.length - 1] === name) return;
  navLayers.push(name);
  try { history.pushState({ sportsLayer: name, depth: navLayers.length }, ""); } catch {}
}
function navRequestClose(name) {
  const idx = navLayers.lastIndexOf(name);
  if (idx === -1) { navRawClosers[name]?.(); return; }
  if (idx === navLayers.length - 1) {
    history.back(); // popstate handler performs the close
  } else {
    navLayers.splice(idx, 1);
    navRawClosers[name]?.();
  }
}
window.addEventListener("popstate", () => {
  const name = navLayers.pop();
  if (name) navRawClosers[name]?.();
});

/* Installed PWAs get no iOS edge-swipe gesture (that belongs to
   Safari), so recognize it ourselves: a drag starting at the left
   edge pulls the topmost layer with the finger; releasing past the
   threshold (or with a flick) goes back, otherwise it snaps home.
   Works for every layer — team page, player sheet, news reader. */
const navLayerEls = {
  team: () => document.getElementById("team-page"),
  player: () => document.querySelector("#player-modal-backdrop .player-modal"),
  news: () => document.querySelector("#news-modal-backdrop .player-modal"),
};
let edgeSwipe = null;
document.addEventListener("touchstart", (e) => {
  if (!navLayers.length || e.touches.length !== 1) { edgeSwipe = null; return; }
  const t = e.touches[0];
  if (t.clientX > 28) { edgeSwipe = null; return; }
  const name = navLayers[navLayers.length - 1];
  edgeSwipe = { name, el: navLayerEls[name]?.() || null,
    startX: t.clientX, startY: t.clientY, dx: 0, t0: Date.now(), active: false };
}, { passive: true });
document.addEventListener("touchmove", (e) => {
  if (!edgeSwipe || e.touches.length !== 1) return;
  const t = e.touches[0];
  const dx = t.clientX - edgeSwipe.startX;
  const dy = t.clientY - edgeSwipe.startY;
  if (!edgeSwipe.active) {
    if (dx < 8) return;
    if (Math.abs(dy) > dx) { edgeSwipe = null; return; } // vertical scroll wins
    edgeSwipe.active = true;
    if (edgeSwipe.el) {
      edgeSwipe.el.style.transition = "none";
      edgeSwipe.el.style.boxShadow = "-18px 0 42px rgba(0,0,0,0.45)";
    }
  }
  edgeSwipe.dx = Math.max(0, dx);
  if (e.cancelable) e.preventDefault();
  if (edgeSwipe.el) edgeSwipe.el.style.transform = `translateX(${edgeSwipe.dx}px)`;
}, { passive: false });
function endEdgeSwipe() {
  if (!edgeSwipe) return;
  const { name, el, dx, t0, active } = edgeSwipe;
  edgeSwipe = null;
  if (!active) return;
  const flick = dx > 36 && Date.now() - t0 < 260;
  const close = dx > Math.min(110, window.innerWidth * 0.28) || flick;
  if (el) {
    el.style.transition = "transform 0.24s ease";
    el.style.transform = close ? "translateX(105%)" : "translateX(0)";
    setTimeout(() => {
      el.style.transition = ""; el.style.transform = ""; el.style.boxShadow = "";
    }, 260);
  }
  if (close) setTimeout(() => navRequestClose(name), el ? 180 : 0);
}
document.addEventListener("touchend", endEdgeSwipe, { passive: true });
document.addEventListener("touchcancel", endEdgeSwipe, { passive: true });

/* ---------- IN-APP NEWS ARTICLE READER (VERIFIED NATIVE ARTICLES ONLY) ---------- */
navRawClosers.news = function() {
  newsModalBackdropEl.classList.remove("open");
};
window.__closeNewsModal = function() { navRequestClose("news"); };

function extractReadableParagraphs(htmlText) {
  const doc = new DOMParser().parseFromString(htmlText, "text/html");
  doc.querySelectorAll("script, style, nav, header, footer, aside, form, iframe, noscript").forEach(el => el.remove());
  const root = doc.querySelector("article") || doc.querySelector("main") || doc.body;
  const paras = Array.from(root.querySelectorAll("p"))
    .map(p => (p.textContent || "").replace(/\s+/g, " ").trim())
    .filter(t => t.length >= 45 && !/^(subscribe|sign up|cookie|advertisement|copyright|all rights reserved)/i.test(t));

  const unique = [];
  const seen = new Set();
  for (const p of paras) {
    if (!seen.has(p)) {
      seen.add(p);
      unique.push(p);
    }
    if (unique.length >= 20) break;
  }
  return unique;
}

async function openArticleInApp(article, fallbackMeta = "") {
  if (!article) return;

  if (article.espnObj) {
    openEspnArticleInApp(article.espnObj, article.leagueLabel || fallbackMeta || "ESPN");
    return;
  }
  if (isEspnArticleUrl(article.link)) {
    openEspnArticleInApp(article, article.leagueLabel || fallbackMeta || "ESPN");
    return;
  }

  nmSourceEl.textContent = article.source || "News";
  const timeAgo = formatTimeAgo(article.pubDate);
  nmMetaEl.textContent = [article.leagueLabel || fallbackMeta, timeAgo].filter(Boolean).join(" · ");

  const preloadedHtml = sanitizeRecapHtml(article.articleHtml || article.contentHtml || "");
  const preloadedLen = stripHtml(preloadedHtml).length;
  const fallbackText = article.description || "";

  const renderBody = (storyHtml, statusMsg = "", heroOverride = "") => {
    const heroImg = heroOverride || article.image || "";
    return `
      ${heroImg ? `<img class="news-reader-hero" src="${escapeHtml(heroImg)}" alt="" />` : ""}
      <h3 class="news-reader-headline">${escapeHtml(article.title || "Untitled")}</h3>
      <div class="recap-story">${storyHtml || `<p>${escapeHtml(fallbackText)}</p>`}</div>
      ${statusMsg ? `<div class="news-reader-status">${escapeHtml(statusMsg)}</div>` : ""}
    `;
  };

  newsModalBackdropEl.classList.add("open");
  navOpenLayer("news");
  nmBodyEl.scrollTop = 0;

  if (preloadedLen >= 450) {
    nmBodyEl.innerHTML = renderBody(preloadedHtml);
    return;
  }

  if (article.link && articleBodyCache.has(article.link)) {
    const cached = articleBodyCache.get(article.link);
    nmBodyEl.innerHTML = renderBody(cached.html || cached, "", cached.image || "");
    return;
  }

  nmBodyEl.innerHTML = renderBody(preloadedHtml, "Loading full article...");

  try {
    const res = await fetch(`${NEWS_WORKER_URL}/article?url=${encodeURIComponent(article.link)}`);
    if (!res.ok) throw new Error("fetch failed");
    const data = await res.json();
    if (data.status === "ok" && data.readable && data.html) {
      articleBodyCache.set(article.link, { html: data.html, image: data.image || "" });
      if (newsModalBackdropEl.classList.contains("open")) {
        nmBodyEl.innerHTML = renderBody(data.html, "", data.image || "");
      }
    } else if (newsModalBackdropEl.classList.contains("open")) {
      nmBodyEl.innerHTML = renderBody(preloadedHtml);
    }
  } catch {
    if (newsModalBackdropEl.classList.contains("open")) {
      nmBodyEl.innerHTML = renderBody(preloadedHtml);
    }
  }
}

window.__openNewsModal = function(idx) {
  const article = displayedNewsArticles[Number(idx)];
  if (!article) return;
  openArticleInApp(article, article.leagueLabel || "");
};

/* ---------- IN-APP ESPN ARTICLE READER & LINK INTERCEPTOR ---------- */
function extractEspnStoryId(url) {
  if (!url || typeof url !== "string") return "";
  const m = url.match(/espn\.com\/.*?(?:\/id\/|[?&]id=)(\d{6,10})/i);
  return m ? m[1] : "";
}

function isEspnArticleUrl(url) {
  if (!url || typeof url !== "string") return false;
  if (!/(^https?:\/\/)?([a-z0-9-]+\.)?espn\.com\//i.test(url)) return false;
  if (/espn\.com\/(watch|video|clip|scoreboard|game|boxscore|playbyplay|standings|schedule|teams)(\/|$|\?)/i.test(url)) {
    return false;
  }
  return /\/(story|news|recap|preview|insider|blog|columns)\//i.test(url) || Boolean(extractEspnStoryId(url));
}

async function openEspnArticleInApp(articleObj = {}, metaLabel = "") {
  const webUrl = toHttps(articleObj?.links?.web?.href || articleObj?.link || "");
  const storyId = String(articleObj?.id || extractEspnStoryId(webUrl) || "");
  const apiUrl = toHttps(
    articleObj?.links?.api?.news?.href
    || articleObj?.links?.api?.self?.href
    || (storyId ? `https://content.core.api.espn.com/v1/sports/news/${storyId}` : "")
  );

  const cacheKey = webUrl || apiUrl || storyId;
  const initialHeadline = articleObj?.headline || articleObj?.title || "ESPN Article";
  const initialDesc = articleObj?.description || "";
  const initialHero = articleObj?.images?.[0]?.url || articleObj?.image || "";
  const initialTime = formatTimeAgo(articleObj?.published || articleObj?.pubDate || "");

  nmSourceEl.textContent = articleObj?.byline || articleObj?.source || "ESPN";
  nmMetaEl.textContent = [metaLabel, initialTime].filter(Boolean).join(" · ");

  const renderModal = (art, statusMsg = "") => {
    const hero = art?.images?.[0]?.url || initialHero;
    const headline = art?.headline || initialHeadline;
    const storyHtml = sanitizeRecapHtml(art?.story || "");
    const fallback = art?.description || initialDesc;

    nmBodyEl.innerHTML = `
      ${hero ? `<img class="news-reader-hero" src="${escapeHtml(hero)}" alt="" />` : ""}
      <h3 class="news-reader-headline">${escapeHtml(headline)}</h3>
      <div class="recap-story">${storyHtml || (fallback ? `<p>${escapeHtml(fallback)}</p>` : "")}</div>
      ${statusMsg ? `<div class="news-reader-status">${escapeHtml(statusMsg)}</div>` : ""}
    `;
  };

  newsModalBackdropEl.classList.add("open");
  navOpenLayer("news");
  nmBodyEl.scrollTop = 0;

  if (articleObj?.story && stripHtml(articleObj.story).length >= 450) {
    renderModal(articleObj);
    return;
  }

  if (cacheKey && espnArticleCache.has(cacheKey)) {
    const cached = espnArticleCache.get(cacheKey);
    if (cached.byline) nmSourceEl.textContent = cached.byline;
    const pubTime = formatTimeAgo(cached.published || articleObj?.published || "");
    if (pubTime) nmMetaEl.textContent = [metaLabel, pubTime].filter(Boolean).join(" · ");
    renderModal(cached);
    return;
  }

  renderModal(articleObj, "Loading full ESPN article...");

  const merged = {
    ...articleObj,
    links: {
      ...(articleObj?.links || {}),
      api: { ...(articleObj?.links?.api || {}), news: { href: apiUrl } },
      web: { ...(articleObj?.links?.web || {}), href: webUrl }
    }
  };

  const resolved = await fetchFullEspnStory(merged, webUrl);
  if (resolved?.article) {
    if (cacheKey) espnArticleCache.set(cacheKey, resolved.article);
    if (newsModalBackdropEl.classList.contains("open")) {
      if (resolved.article.byline) nmSourceEl.textContent = resolved.article.byline;
      const pubTime = formatTimeAgo(resolved.article.published || articleObj?.published || "");
      if (pubTime) nmMetaEl.textContent = [metaLabel, pubTime].filter(Boolean).join(" · ");
      renderModal(resolved.article);
    }
  } else if (newsModalBackdropEl.classList.contains("open")) {
    renderModal(articleObj);
  }
}

window.__openTeamNewsModal = function(idx) {
  const article = displayedTeamNewsArticles[Number(idx)];
  if (!article) return;
  openArticleInApp(article, activeTeamPage?.name || "");
};

window.__openEspnUrlInApp = function(url, fallbackTitle = "ESPN Article") {
  openEspnArticleInApp({ headline: fallbackTitle, link: url, source: "ESPN" }, "ESPN");
};

/* ---------- F1 SESSION SWITCHER ---------- */
function getF1SessionLabel(comp, idx) {
  const raw = (comp?.type?.abbreviation || comp?.type?.text || "").trim();
  const lower = raw.toLowerCase();
  if (lower === "fp1" || lower.includes("practice 1")) return "FP1";
  if (lower === "fp2" || lower.includes("practice 2")) return "FP2";
  if (lower === "fp3" || lower.includes("practice 3")) return "FP3";
  if (lower.includes("sprint qual") || lower === "sq" || lower === "shootout") return "Sprint Qual";
  if (lower === "sr" || lower === "sprint" || lower.includes("sprint")) return "Sprint";
  if (lower === "qual" || lower.includes("qual")) return "Qual";
  if (lower === "race") return "Race";
  return raw || `S${idx + 1}`;
}

function getDefaultF1SessionIndex(comps) {
  if (!comps || comps.length === 0) return 0;
  const liveIdx = comps.findIndex(c => c.status?.type?.state === "in");
  if (liveIdx !== -1) return liveIdx;
  for (let i = comps.length - 1; i >= 0; i--) {
    if (comps[i].status?.type?.state === "post") return i;
  }
  const raceIdx = comps.findIndex(c => (c.type?.abbreviation || "").toLowerCase() === "race");
  return raceIdx !== -1 ? raceIdx : comps.length - 1;
}

window.__switchF1Session = function(eventId, compIdx) {
  selectedF1Sessions.set(String(eventId), Number(compIdx));
  if (currentLeague === "my-teams") renderCombinedScoreboard();
  else if (currentLeague === "live-all") renderAllLiveScoreboard();
  else renderCurrentScoreboard();
};

/* ---------- GOLF MAJORS, FULL LEADERBOARD TOGGLE & GOLFER ROUND SCORECARD ---------- */
const GOLF_MAJOR_REGEX = /\b(masters tournament|the masters|pga championship|u\.?s\.?\s*open|the open championship|the open|british open)\b/i;

function isGolfMajor(eventName) {
  return GOLF_MAJOR_REGEX.test(String(eventName || ""));
}

function getGolfTourLabel(tourPath) {
  return tourPath === "golf/eur" ? "DP World Tour" : "PGA Tour";
}

function deduplicateGolfEvents(items) {
  const seen = new Set();
  const out = [];
  items.forEach(item => {
    const idKey = item.event?.id ? String(item.event.id) : "";
    const nameKey = (item.event?.name || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    const key = idKey || nameKey;
    if (!key || seen.has(key)) return;
    if (nameKey && seen.has(`name:${nameKey}`)) return;
    seen.add(key);
    if (nameKey) seen.add(`name:${nameKey}`);
    out.push(item);
  });
  return out;
}

window.__toggleLeaderboardExpand = function(cacheKey) {
  if (expandedLeaderboards.has(cacheKey)) expandedLeaderboards.delete(cacheKey);
  else expandedLeaderboards.add(cacheKey);

  if (currentLeague === "my-teams") renderCombinedScoreboard();
  else if (currentLeague === "live-all") renderAllLiveScoreboard();
  else renderCurrentScoreboard();
};

function classifyGolfHole(strokes, par, scoreTypeText = "") {
  const st = String(scoreTypeText || "").toLowerCase();
  if (st.includes("eagle") || st.includes("albatross") || st.includes("double_eagle")) return "eagle";
  if (st.includes("birdie")) return "birdie";
  if (st.includes("double") || st.includes("triple") || st.includes("other")) return "double";
  if (st.includes("bogey")) return "bogey";
  const s = Number(strokes);
  const p = Number(par);
  if (!Number.isNaN(s) && !Number.isNaN(p) && p > 0) {
    const diff = s - p;
    if (diff <= -2) return "eagle";
    if (diff === -1) return "birdie";
    if (diff === 1) return "bogey";
    if (diff >= 2) return "double";
  }
  return "";
}

function normalizeGolfRounds(competitor, apiSummary = null) {
  const sourceRounds = (Array.isArray(apiSummary?.rounds) && apiSummary.rounds.length)
    ? apiSummary.rounds
    : (Array.isArray(competitor?.linescores) ? competitor.linescores : []);

  return sourceRounds
    .map((r, idx) => {
      const roundNum = r.period || r.round || (idx + 1);
      const rawHoles = r.linescores || r.holes || [];
      const holes = rawHoles.map((h, hIdx) => {
        const holeNum = Number(h.period || h.hole || (hIdx + 1));
        const strokes = h.value ?? h.score ?? h.displayValue ?? "-";
        const par = h.par ?? h.parValue ?? null;
        const scoreType = h.scoreType?.displayValue || h.scoreType?.name || h.scoreType || "";
        return { holeNum, strokes, par, scoreType };
      }).sort((a, b) => a.holeNum - b.holeNum);

      const strokesVal = r.value ?? r.score ?? r.strokes ?? "";
      const toParVal = r.displayValue ?? r.toPar ?? "";
      return { roundNum, strokes: strokesVal, toPar: toParVal, holes };
    })
    .filter(r => r.strokes !== "" || r.toPar !== "" || r.holes.length > 0);
}

function renderNineHoleTable(title, holes) {
  if (!holes.length) return "";
  const hasPar = holes.some(h => h.par !== null && h.par !== undefined);
  const totalStrokes = holes.reduce((sum, h) => sum + (Number(h.strokes) || 0), 0);
  const totalPar = hasPar ? holes.reduce((sum, h) => sum + (Number(h.par) || 0), 0) : null;

  return `
    <div class="scorecard-wrap">
      <div class="scorecard-label">${escapeHtml(title)}</div>
      <table class="scorecard-table">
        <thead>
          <tr>
            <th>Hole</th>
            ${holes.map(h => `<th>${escapeHtml(h.holeNum)}</th>`).join("")}
            <th>Tot</th>
          </tr>
        </thead>
        <tbody>
          ${hasPar ? `
            <tr>
              <td>Par</td>
              ${holes.map(h => `<td style="color:var(--text-sec);">${escapeHtml(h.par ?? "-")}</td>`).join("")}
              <td style="color:var(--text-sec);font-weight:700;">${totalPar || "-"}</td>
            </tr>
          ` : ""}
          <tr>
            <td>Score</td>
            ${holes.map(h => {
              const cls = classifyGolfHole(h.strokes, h.par, h.scoreType);
              return `<td><span class="hole-badge ${cls}">${escapeHtml(h.strokes)}</span></td>`;
            }).join("")}
            <td style="font-weight:800;color:#fff;">${totalStrokes || "-"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderGolferModalBody(entry, rounds, activeRoundIdx) {
  const c = entry.competitor || {};
  const pos = c.status?.position?.displayName || entry.pos || "-";
  const total = typeof c.score === "object" ? (c.score?.displayValue || "-") : (c.score ?? "-");
  const thru = c.status?.thru ? `Thru ${c.status.thru}` : (c.status?.displayValue || "");

  const summaryTiles = [
    { lbl: "Pos", val: pos },
    { lbl: "Total", val: total },
    ...rounds.map(r => ({
      lbl: `R${r.roundNum}`,
      val: r.strokes ? `${r.strokes}${r.toPar && String(r.toPar) !== String(r.strokes) ? ` (${r.toPar})` : ""}` : (r.toPar || "-")
    }))
  ];

  const tilesHtml = `
    <div class="pstat-section-title">Tournament Summary${thru ? ` · ${escapeHtml(thru)}` : ""}</div>
    <div class="pstat-grid">
      ${summaryTiles.map(t => `
        <div class="pstat-tile">
          <div class="pstat-val">${escapeHtml(t.val)}</div>
          <div class="pstat-lbl">${escapeHtml(t.lbl)}</div>
        </div>
      `).join("")}
    </div>
  `;

  if (rounds.length === 0) {
    return tilesHtml + `<div class="empty" style="padding:18px 8px;">Round-by-round scorecard is not posted yet.</div>`;
  }

  const idx = Math.max(0, Math.min(activeRoundIdx, rounds.length - 1));
  const round = rounds[idx];

  const tabsHtml = `
    <div class="golf-round-tabs">
      ${rounds.map((r, i) => `
        <button
          type="button"
          class="${i === idx ? "active" : ""}"
          onclick="window.__switchGolferRound('${escapeHtml(entry.lookupKey)}', ${i})"
        >R${escapeHtml(r.roundNum)}</button>
      `).join("")}
    </div>
  `;

  let holeHtml = "";
  if (round.holes.length > 0) {
    const front9 = round.holes.filter(h => h.holeNum <= 9);
    const back9 = round.holes.filter(h => h.holeNum >= 10);
    holeHtml = `
      ${renderNineHoleTable("Front 9 (Out)", front9)}
      ${renderNineHoleTable("Back 9 (In)", back9)}
      <div class="scorecard-legend">
        <span><span class="hole-badge eagle" style="width:16px;height:16px;font-size:0.6rem;">E</span> Eagle+</span>
        <span><span class="hole-badge birdie" style="width:16px;height:16px;font-size:0.6rem;">B</span> Birdie</span>
        <span><span class="hole-badge bogey" style="width:16px;height:16px;font-size:0.6rem;">+</span> Bogey</span>
        <span><span class="hole-badge double" style="width:16px;height:16px;font-size:0.6rem;">2</span> Double+</span>
      </div>
    `;
  } else {
    holeHtml = `<div class="empty" style="padding:16px 8px;">Hole-by-hole breakdown for Round ${escapeHtml(round.roundNum)} is not available from ESPN yet.</div>`;
  }

  return tilesHtml + tabsHtml + holeHtml;
}

window.__switchGolferRound = function(lookupKey, roundIdx) {
  const entry = golfLeaderboardLookup.get(lookupKey);
  if (!entry) return;
  const rounds = golferRoundCache.get(lookupKey) || normalizeGolfRounds(entry.competitor);
  pmBodyEl.innerHTML = renderGolferModalBody(entry, rounds, Number(roundIdx));
};


/* Player profile photo: always show one. Chain: headshot handed to us ->
   ESPN CDN pattern -> athlete endpoint -> initials monogram. */
function playerInitialsAvatar(name) {
  const initials = (name || "?").split(/\s+/).filter(Boolean).slice(0, 2)
    .map(w => w[0].toUpperCase()).join("") || "?";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="112" height="112">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="#5e5ce6"/><stop offset="1" stop-color="#0a84ff"/></linearGradient></defs>` +
    `<rect width="112" height="112" fill="url(#g)"/>` +
    `<text x="56" y="70" font-family="-apple-system,Helvetica,Arial" font-size="42" font-weight="700" fill="#fff" text-anchor="middle">${initials}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
function espnHeadshotPattern(leaguePath, athleteId) {
  if (!leaguePath || !athleteId) return "";
  const seg = leaguePath.split("/")[1] || "";
  const slug = { "pga": "golf", "eng.1": "soccer", "uefa.champions": "soccer", "ipl": "cricket" }[seg] || seg;
  return slug ? `https://a.espncdn.com/i/headshots/${slug}/players/full/${athleteId}.png` : "";
}
function setPlayerAvatar({ headshot = "", leaguePath = "", athleteId = "", name = "" }) {
  const candidates = [];
  if (headshot) candidates.push(headshot);
  const pattern = espnHeadshotPattern(leaguePath, athleteId);
  if (pattern && !candidates.includes(pattern)) candidates.push(pattern);
  pmAvatarEl.alt = name;
  pmAvatarEl.style.display = "block";
  let idx = 0;
  const token = name + "|" + athleteId;
  pmAvatarEl.dataset.avatarToken = token;
  const tryNext = () => {
    if (pmAvatarEl.dataset.avatarToken !== token) return; // modal moved on
    if (idx < candidates.length) { pmAvatarEl.src = candidates[idx++]; return; }
    if (leaguePath && athleteId && !pmAvatarEl.dataset.avatarFetched) {
      pmAvatarEl.dataset.avatarFetched = token;
      fetch(`https://site.web.api.espn.com/apis/common/v3/sports/${leaguePath}/athletes/${athleteId}`)
        .then(r => r.ok ? r.json() : null)
        .then(d => {
          if (pmAvatarEl.dataset.avatarToken !== token) return;
          const href = d?.athlete?.headshot?.href;
          if (href && !candidates.includes(href)) { candidates.push(href); tryNext(); }
          else pmAvatarEl.src = playerInitialsAvatar(name);
        })
        .catch(() => { if (pmAvatarEl.dataset.avatarToken === token) pmAvatarEl.src = playerInitialsAvatar(name); });
      return;
    }
    pmAvatarEl.src = playerInitialsAvatar(name);
  };
  delete pmAvatarEl.dataset.avatarFetched;
  pmAvatarEl.onerror = tryNext;
  tryNext();
}

window.__openGolferRoundModal = async function(lookupKey) {
  const entry = golfLeaderboardLookup.get(lookupKey);
  if (!entry) return;

  const c = entry.competitor || {};
  const name = c.athlete?.displayName || c.athlete?.shortName || "Golfer";
  const headshot = c.athlete?.headshot?.href || c.athlete?.flag?.href || "";
  const tourLabel = isGolfMajor(entry.eventTitle) ? "🏆 Major" : getGolfTourLabel(entry.tourPath);

  pmNameEl.textContent = name;
  pmSubEl.textContent = `${entry.eventTitle} · ${tourLabel}`;
  setPlayerAvatar({ headshot, leaguePath: entry.tourPath, athleteId: entry.athleteId, name });

  playerModalBackdropEl.classList.add("open");
  navOpenLayer("player");

  let rounds = golferRoundCache.get(lookupKey) || normalizeGolfRounds(c);
  const hasHoles = rounds.some(r => r.holes.length > 0);
  pmBodyEl.innerHTML = renderGolferModalBody(entry, rounds, Math.max(0, rounds.length - 1));

  if (!hasHoles && entry.eventId && entry.athleteId) {
    const seasonYear = new Date(entry.eventDate || Date.now()).getFullYear();
    try {
      const url = `https://site.web.api.espn.com/apis/site/v2/sports/${entry.tourPath}/leaderboard/${entry.eventId}/playersummary?season=${seasonYear}&player=${entry.athleteId}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const enriched = normalizeGolfRounds(c, data);
        if (enriched.length > 0) {
          golferRoundCache.set(lookupKey, enriched);
          if (playerModalBackdropEl.classList.contains("open")) {
            pmBodyEl.innerHTML = renderGolferModalBody(entry, enriched, Math.max(0, enriched.length - 1));
          }
        }
      }
    } catch {}
  }
};

/* ---------- IN-APP PLAYER SEASON STATS MODAL ---------- */
navRawClosers.player = function() {
  playerModalBackdropEl.classList.remove("open");
};
window.__closePlayerModal = function() { navRequestClose("player"); };

function renderPlayerSeasonStatsHtml(overviewData, statsData) {
  const blocks = [];

  const ovStats = overviewData?.statistics;
  const ovLabels = ovStats?.labels || ovStats?.names || [];
  const ovSplits = ovStats?.splits || [];

  if (ovLabels.length > 0 && ovSplits.length > 0) {
    ovSplits.forEach(split => {
      const vals = split.stats || [];
      if (vals.length === 0) return;
      const tiles = ovLabels.map((lbl, idx) => {
        const v = vals[idx];
        if (v === undefined || v === null || v === "") return "";
        return `
          <div class="pstat-tile">
            <div class="pstat-val">${escapeHtml(v)}</div>
            <div class="pstat-lbl">${escapeHtml(lbl)}</div>
          </div>
        `;
      }).filter(Boolean).join("");

      if (tiles) {
        const title = split.displayName || ovStats.displayName || "Season Stats";
        blocks.push(`<div class="pstat-section-title">${escapeHtml(title)}</div><div class="pstat-grid">${tiles}</div>`);
      }
    });
  }

  if (blocks.length === 0 && Array.isArray(statsData?.categories)) {
    statsData.categories.forEach(cat => {
      const labels = cat.labels || cat.names || [];
      const rows = cat.statistics || [];
      if (labels.length === 0 || rows.length === 0) return;
      const latest = rows[rows.length - 1];
      const vals = latest?.stats || [];
      if (vals.length === 0) return;

      const tiles = labels.map((lbl, idx) => {
        const v = vals[idx];
        if (v === undefined || v === null || v === "") return "";
        return `
          <div class="pstat-tile">
            <div class="pstat-val">${escapeHtml(v)}</div>
            <div class="pstat-lbl">${escapeHtml(lbl)}</div>
          </div>
        `;
      }).filter(Boolean).join("");

      if (tiles) {
        const yr = latest.season?.displayName || latest.season?.year || "";
        const title = [yr, cat.displayName || cat.name || "Season Stats"].filter(Boolean).join(" · ");
        blocks.push(`<div class="pstat-section-title">${escapeHtml(title)}</div><div class="pstat-grid">${tiles}</div>`);
      }
    });
  }

  if (blocks.length === 0) {
    return `<div class="empty" style="padding:24px 8px;">Season stats are not available for this player yet.</div>`;
  }

  return blocks.join("");
}

window.__openPlayerModal = async function(btn) {
  const leaguePath = btn.dataset.league;
  const athleteId = btn.dataset.athleteId;
  const name = btn.dataset.athleteName || "Player";
  const pos = btn.dataset.athletePos || "";
  const teamName = btn.dataset.teamName || "";
  const headshot = btn.dataset.headshot || "";

  if (!leaguePath || !athleteId) return;

  pmNameEl.textContent = name;
  pmSubEl.textContent = [teamName, pos].filter(Boolean).join(" · ");
  setPlayerAvatar({ headshot, leaguePath, athleteId, name });

  playerModalBackdropEl.classList.add("open");
  navOpenLayer("player");

  const cacheKey = `${leaguePath}:${athleteId}`;
  if (playerStatsCache.has(cacheKey)) {
    pmBodyEl.innerHTML = playerStatsCache.get(cacheKey);
    return;
  }

  pmBodyEl.innerHTML = `<div class="empty" style="padding:28px 0;">Loading season stats...</div>`;

  try {
    const base = `https://site.web.api.espn.com/apis/common/v3/sports/${leaguePath}/athletes/${athleteId}`;
    const ovRes = await fetch(`${base}/overview`);
    const ovData = ovRes.ok ? await ovRes.json() : null;

    let statsData = null;
    if (!ovData?.statistics?.splits?.length) {
      const stRes = await fetch(`${base}/stats`);
      if (stRes.ok) statsData = await stRes.json();
    }

    const html = renderPlayerSeasonStatsHtml(ovData, statsData);
    playerStatsCache.set(cacheKey, html);
    pmBodyEl.innerHTML = html;
  } catch {
    pmBodyEl.innerHTML = `<div class="empty" style="padding:28px 0;">Could not load season stats right now.</div>`;
  }
};/* ---------- HIGHLIGHTLY CLIPS (FREE-TIER BATCH-CACHED VIA WORKER) ---------- */
async function fetchHighlightlyClips(leaguePath, meta = {}) {
  const key = `${leaguePath}|${meta.date || ""}|${meta.homeAbbr || meta.home}|${meta.awayAbbr || meta.away}`;
  if (highlightlyCache.has(key)) return highlightlyCache.get(key);

  const params = new URLSearchParams({
    league: leaguePath,
    date: meta.date || "",
    home: meta.home || "",
    away: meta.away || "",
    homeShort: meta.homeShort || "",
    awayShort: meta.awayShort || "",
    homeAbbr: meta.homeAbbr || "",
    awayAbbr: meta.awayAbbr || ""
  });

  try {
    const res = await fetch(`${NEWS_WORKER_URL}/highlightly?${params.toString()}`);
    if (!res.ok) return [];
    const data = await res.json();
    const items = (data.status === "ok" && Array.isArray(data.items)) ? data.items : [];
    highlightlyCache.set(key, items);
    return items;
  } catch {
    return [];
  }
}

window.__playEmbedUrl = function(thumbEl, embedUrl) {
  if (!thumbEl || !embedUrl) return;
  let src = embedUrl;
  if (/youtube\.com\/embed\//i.test(src) && !/[?&]autoplay=/i.test(src)) {
    src += (src.includes("?") ? "&" : "?") + "autoplay=1&rel=0";
  }
  const wrap = document.createElement("div");
  wrap.className = "yt-iframe-wrap";
  wrap.innerHTML = `<iframe src="${escapeHtml(src)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  thumbEl.replaceWith(wrap);
};

/* Ad behavior split: clips that play through YouTube may show ads
   (iOS won't keep a Premium sign-in inside the Home Screen app), so
   they get their own category after the ad-free sources. */
function clipPlaysThroughYouTube(c) {
  return /youtube\.com|youtu\.be/i.test(`${c.embedUrl || ""} ${c.url || ""}`);
}

function renderHighlightlyCardsHtml(clips) {
  const adFree = clips.filter(c => !clipPlaysThroughYouTube(c));
  const youTube = clips.filter(c => clipPlaysThroughYouTube(c));
  const card = c => {
    const mediaHtml = c.embedUrl
      ? `<div class="yt-thumb-wrap" onclick="event.stopPropagation(); window.__playEmbedUrl(this, '${escapeHtml(c.embedUrl)}')">
           ${c.thumbnail ? `<img src="${escapeHtml(c.thumbnail)}" alt="" loading="lazy" />` : ""}
           <div class="yt-play-btn">▶</div>
         </div>`
      : `<a class="x-action-btn" style="margin:8px;" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">▶ Watch Highlight ↗</a>`;

    return `
      <div class="video-card">
        ${mediaHtml}
        <div class="yt-meta-row">
          <div class="video-title" style="padding:0;">${escapeHtml(c.title)}</div>
          <span class="yt-channel-badge">${c.verified ? "✓ " : ""}${escapeHtml(c.channelName)}</span>
        </div>
      </div>
    `;
  };
  // Ad-free broadcaster clips lead; YouTube-sourced ones follow in
  // their own group. Subheads only when both kinds are present —
  // a single-kind list already sits under the section title/caveat.
  const groups = [];
  if (adFree.length) {
    if (youTube.length) groups.push(`<div class="clip-group-title">Ad-Free Broadcaster Clips (${adFree.length})</div>`);
    groups.push(adFree.map(card).join(""));
  }
  if (youTube.length) {
    if (adFree.length) groups.push(`<div class="clip-group-title">YouTube Clips · May Show Ads (${youTube.length})</div>`);
    groups.push(youTube.map(card).join(""));
  }
  return groups.join("");
}

/* ---------- YOUTUBE HIGHLIGHTS (DATA API v3 VIA WORKER + RSS FALLBACK) ---------- */
function extractYtVideoId(link, guid) {
  const str = `${link || ""} ${guid || ""}`;
  const match = str.match(/(?:v=|youtu\.be\/|yt:video:)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : "";
}

/* YouTube search costs ~100 quota units per call against a shared
   ~10,000/day budget (everyone using the app draws from the same key),
   so results are cached three ways: in-flight dedupe (parallel drawer
   hydrations share one request), the session Map, and localStorage for
   6 hours so closing/reopening the app or pull-to-refresh doesn't
   re-burn quota for the same game. Only non-empty results persist —
   an empty result usually means the highlight hasn't uploaded yet. */
const YT_SEARCH_STORE_KEY = "sportsHubYtHighlights_v1";
const YT_SEARCH_TTL_MS = 6 * 60 * 60 * 1000;
const ytSearchInFlight = new Map();

function readStoredYtSearch(key) {
  try {
    const store = JSON.parse(localStorage.getItem(YT_SEARCH_STORE_KEY) || "{}");
    const hit = store[key];
    if (hit && Array.isArray(hit.items) && hit.items.length &&
        Date.now() - hit.t < YT_SEARCH_TTL_MS) return hit.items;
  } catch {}
  return null;
}

function storeYtSearch(key, items) {
  if (!items.length) return;
  try {
    const store = JSON.parse(localStorage.getItem(YT_SEARCH_STORE_KEY) || "{}");
    store[key] = { t: Date.now(), items };
    const keys = Object.keys(store).sort((a, b) => store[a].t - store[b].t);
    while (keys.length > 60) delete store[keys.shift()];
    localStorage.setItem(YT_SEARCH_STORE_KEY, JSON.stringify(store));
  } catch {}
}

async function fetchYouTubeSearchHighlights(query, days = 10) {
  const key = `${query.toLowerCase()}|${days}`;
  if (ytHighlightSearchCache.has(key)) return ytHighlightSearchCache.get(key);
  const stored = readStoredYtSearch(key);
  if (stored) {
    ytHighlightSearchCache.set(key, stored);
    return stored;
  }
  if (ytSearchInFlight.has(key)) return ytSearchInFlight.get(key);
  const request = (async () => {
    try {
      const url = `${NEWS_WORKER_URL}/highlights?q=${encodeURIComponent(query)}&days=${days}&max=6`;
      const res = await fetch(url);
      if (!res.ok) return [];
      const data = await res.json();
      if (data.status !== "ok" || !Array.isArray(data.items)) return [];
      ytHighlightSearchCache.set(key, data.items);
      storeYtSearch(key, data.items);
      return data.items;
    } catch {
      return [];
    } finally {
      ytSearchInFlight.delete(key);
    }
  })();
  ytSearchInFlight.set(key, request);
  return request;
}

async function fetchYouTubeChannelVideos(channel) {
  if (ytChannelCache.has(channel.id)) return ytChannelCache.get(channel.id);
  const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channel.id}`;
  const apiUrl = `${NEWS_WORKER_URL}/rss?url=${encodeURIComponent(rssUrl)}`;
  try {
    const res = await fetch(apiUrl);
    const data = await res.json();
    if (data.status !== "ok" || !Array.isArray(data.items)) return [];
    const items = data.items.map(item => {
      const videoId = extractYtVideoId(item.link, item.guid);
      return {
        videoId,
        title: stripHtml(item.title),
        channelName: channel.name,
        pubDate: item.pubDate,
        thumbnail: videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : (item.thumbnail || "")
      };
    }).filter(v => v.videoId);
    ytChannelCache.set(channel.id, items);
    return items;
  } catch {
    return [];
  }
}

function renderYouTubeCardsHtml(videos) {
  return videos.map(v => `
    <div class="video-card">
      <div class="yt-thumb-wrap" onclick="event.stopPropagation(); window.__playYouTubeEmbed(this, '${escapeHtml(v.videoId)}')">
        <img src="${escapeHtml(v.thumbnail)}" alt="" loading="lazy" />
        <div class="yt-play-btn">▶</div>
      </div>
      <div class="yt-meta-row">
        <div class="video-title" style="padding:0;">${escapeHtml(v.title)}</div>
        <span class="yt-channel-badge">${escapeHtml(v.channelName)}</span>
      </div>
      <a class="yt-watch-link" href="https://www.youtube.com/watch?v=${encodeURIComponent(v.videoId)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">▶ Watch on YouTube</a>
    </div>
  `).join("");
}

/* Rerank YouTube search results: official full-game highlights first,
   trailers/podcasts/reactions last. */
function rankYouTubeHighlights(items, teamKeywords = [], leaguePath = "") {
  const officialChannels = new Set(
    (leagueMap[leaguePath]?.ytChannels || []).map(c => c.name.toLowerCase())
  );
  const needles = teamKeywords.map(k => (k || "").toLowerCase().trim()).filter(k => k.length >= 3);
  const score = (v) => {
    const title = (v.title || "").toLowerCase();
    const channel = (v.channelName || "").toLowerCase();
    let s = 0;
    if (/\b(full game|extended|game) highlights?\b/.test(title)) s += 40;
    else if (/\bhighlights?\b/.test(title)) s += 25;
    needles.forEach(n => { if (title.includes(n)) s += 8; });
    if (officialChannels.has(channel)) s += 20;
    if (/digital network|athletics|official|network$/.test(channel)) s += 12;
    if (/trailer|teaser|preview|podcast|reaction|pixel|locked on|press conference|postgame press|mic'?d up/.test(title)) s -= 50;
    // Rights holders that block embedding: playable-in-app clips first.
    if (/^nfl$/.test(channel)) s -= 60;
    return s;
  };
  return items
    .map((v, i) => ({ v, i, s: score(v) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map(x => x.v);
}

async function loadYouTubeMatchesIntoSlot(slotEl, leaguePath, teamKeywords, searchQueryText = "") {
  if (!slotEl) return;

  if (searchQueryText) {
    const apiMatches = await fetchYouTubeSearchHighlights(searchQueryText, 10);
    if (apiMatches.length > 0) {
      const ranked = rankYouTubeHighlights(apiMatches, teamKeywords, leaguePath);
      slotEl.innerHTML = renderYouTubeCardsHtml(ranked.slice(0, 6));
      return;
    }
  }

  const league = leagueMap[leaguePath];
  const channels = league?.ytChannels || [];
  if (channels.length === 0) {
    slotEl.innerHTML = `<div class="yt-status-note">No embeddable highlights found yet. Use the YouTube search button below.</div>`;
    return;
  }

  const results = await Promise.allSettled(channels.map(ch => fetchYouTubeChannelVideos(ch)));
  const seen = new Set();
  const allVideos = [];
  results.forEach(r => {
    if (r.status !== "fulfilled") return;
    r.value.forEach(v => {
      if (!seen.has(v.videoId)) { seen.add(v.videoId); allVideos.push(v); }
    });
  });

  const needles = teamKeywords.map(k => k.toLowerCase().trim()).filter(k => k.length >= 3);
  const matched = allVideos.filter(v => {
    const t = v.title.toLowerCase();
    return needles.some(n => t.includes(n));
  }).slice(0, 6);

  if (matched.length === 0) {
    slotEl.innerHTML = `<div class="yt-status-note">No recent embeddable YouTube highlights matched this matchup yet. Use the YouTube search button below.</div>`;
    return;
  }

  slotEl.innerHTML = renderYouTubeCardsHtml(matched);
}

window.__playYouTubeEmbed = function(thumbEl, videoId) {
  if (!thumbEl || !videoId) return;
  const wrap = document.createElement("div");
  wrap.className = "yt-iframe-wrap";
  wrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&modestbranding=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  thumbEl.replaceWith(wrap);
};

/* ---------- INSTANT DOM-LEVEL SWITCHERS ---------- */
window.__switchPlayerTeam = function(btn, selection) {
  const container = btn.closest(".players-root");
  const cardEl = btn.closest(".game-card, .tp-game-item");
  if (!container) return;
  const sel = String(selection);

  if (cardEl) {
    const key = `${cardEl.dataset.league}:${cardEl.dataset.eventId}`;
    const state = openDrawers.get(key) || { tab: "players", playerTeam: "0", playsMode: "drives" };
    state.playerTeam = sel;
    openDrawers.set(key, state);
  }

  container.querySelectorAll(".player-team-toggle button").forEach(b => {
    b.classList.toggle("active", b.dataset.sel === sel);
  });

  container.querySelectorAll(".player-team-pane").forEach(pane => {
    const show = sel === "all" || pane.dataset.paneIdx === sel;
    pane.classList.toggle("visible", show);
    const heading = pane.querySelector(".player-team-heading");
    if (heading) heading.style.display = sel === "all" ? "block" : "none";
  });
};

window.__switchPlaysMode = function(btn, mode) {
  const cardEl = btn.closest(".game-card, .tp-game-item");
  if (!cardEl) return;
  const drawer = cardEl.querySelector(".box-drawer");
  const leaguePath = cardEl.dataset.league;
  const eventId = cardEl.dataset.eventId;
  const cacheKey = `${leaguePath}:${eventId}`;
  const state = openDrawers.get(cacheKey) || { tab: "plays", playerTeam: "0", playsMode: mode };
  state.playsMode = mode;
  openDrawers.set(cacheKey, state);
  if (summaryCache.has(cacheKey)) {
    drawer.innerHTML = renderBoxScoreHtml(summaryCache.get(cacheKey), leaguePath, "plays", state.playerTeam, mode, eventId);
  }
};

window.__switchBoxTab = function(btn, activeTab) {
  const cardEl = btn.closest(".game-card, .tp-game-item");
  if (!cardEl) return;
  const drawer = cardEl.querySelector(".box-drawer");
  const leaguePath = cardEl.dataset.league;
  const eventId = cardEl.dataset.eventId;
  const cacheKey = `${leaguePath}:${eventId}`;
  const state = openDrawers.get(cacheKey) || { tab: activeTab, playerTeam: "0", playsMode: "drives" };
  state.tab = activeTab;
  openDrawers.set(cacheKey, state);
  cardEl.dataset.boxTab = activeTab;
  if (summaryCache.has(cacheKey)) {
    const data = summaryCache.get(cacheKey);
    drawer.innerHTML = renderBoxScoreHtml(data, leaguePath, activeTab, state.playerTeam, state.playsMode, eventId);
    if (activeTab === "highlights") hydrateYouTubeSlot(drawer, data, leaguePath);
    if (activeTab === "recap") hydrateRecapSlot(drawer, data, leaguePath, eventId);
  }
};

window.__toggleLeaderboardRecap = async function(btn) {
  const cardEl = btn.closest(".game-card");
  if (!cardEl) return;
  const drawer = cardEl.querySelector(".box-drawer");
  if (!drawer) return;

  const leaguePath = cardEl.dataset.league;
  const eventId = cardEl.dataset.eventId;
  const eventName = cardEl.dataset.eventName || "";
  const cacheKey = `${leaguePath}:${eventId}`;

  if (drawer.classList.contains("open")) {
    drawer.classList.remove("open");
    openLeaderboardRecaps.delete(cacheKey);
    btn.textContent = "ESPN Recap ▾";
    return;
  }

  drawer.classList.add("open");
  openLeaderboardRecaps.add(cacheKey);
  btn.textContent = "Hide Recap ▴";

  if (recapCache.has(cacheKey)) {
    drawer.innerHTML = recapCache.get(cacheKey);
    return;
  }

  drawer.innerHTML = `<div class="recap-slot"><div class="empty" style="padding:18px 8px;">Loading ESPN recap...</div></div>`;
  let summaryData = summaryCache.get(cacheKey) || null;
  if (!summaryData && eventId) {
    try { summaryData = await fetchSummary(leaguePath, eventId); } catch {}
  }
  await hydrateRecapSlot(drawer, summaryData, leaguePath, eventId, eventName);
};

window.__loadXTimeline = function(btn, handle) {
  const slot = btn.closest(".box-body")?.querySelector(".x-embed-slot");
  if (!slot || !handle) return;
  slot.innerHTML = `
    <div class="x-embed-wrap">
      <a class="twitter-timeline" data-theme="dark" data-height="420" href="https://x.com/${escapeHtml(handle)}">
        Loading @${escapeHtml(handle)} on X...
      </a>
      <div class="x-embed-note">Signed in to X in Safari? Posts load right here. Otherwise tap the link above to open in the X app.</div>
    </div>
  `;
  ensureXWidgetScript(slot);
};

/* ---------- DATE, STATUS & STANDINGS MODE HELPERS ---------- */
function formatYYYYMMDD(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}${m}${d}`;
}

function formatLocalDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getSelectedDateObj() {
  if (dateMode === "custom" && customDateStr) {
    const [y, m, d] = customDateStr.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  const d = new Date();
  if (dateMode === "yesterday") d.setDate(d.getDate() - 1);
  if (dateMode === "tomorrow") d.setDate(d.getDate() + 1);
  return d;
}

function isEventOnSelectedDate(event, league) {
  if (league?.type === "leaderboard") return true;
  if (!event?.date) return true;
  const eventDate = new Date(event.date);
  if (Number.isNaN(eventDate.getTime())) return true;
  return formatLocalDateKey(eventDate) === formatLocalDateKey(getSelectedDateObj());
}

function formatShortDate(yyyyMmDd) {
  const [y, m, d] = yyyyMmDd.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function formatEventShortDate(isoStr) {
  if (!isoStr) return "";
  const dt = new Date(isoStr);
  if (Number.isNaN(dt.getTime())) return "";
  return dt.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function getActiveDateParam(league) {
  if (league?.type === "leaderboard" && dateMode === "today") return "";
  return formatYYYYMMDD(getSelectedDateObj());
}

function getScoreboardUrl(league, forceToday = false) {
  const base = `https://site.api.espn.com/apis/site/v2/sports/${league.path}/scoreboard`;
  const params = new URLSearchParams(league.queryParams || "");
  const dateParam = forceToday
    ? (league?.type === "leaderboard" ? "" : formatYYYYMMDD(new Date()))
    : getActiveDateParam(league);
  if (dateParam) params.set("dates", dateParam);
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

function updateDateUI() {
  const isLiveAll = currentLeague === "live-all";
  const isMyTeams = currentLeague === "my-teams";
  viewTabsRowEl.classList.toggle("hidden", isLiveAll);
  dateBarEl.classList.toggle("hidden", isLiveAll || isMyTeams || currentView !== "scores");
  statusFilterEl.classList.toggle("hidden", isLiveAll || currentView !== "scores");

  const showBracketToggle = !isLiveAll && currentView === "standings" && PLAYOFF_LEAGUES.has(currentLeague);
  standingsModeBarEl.classList.toggle("visible", showBracketToggle);
  if (!showBracketToggle) standingsMode = "tables";

  document.querySelectorAll("#date-tabs button").forEach(b => {
    b.classList.toggle("active", b.dataset.dateMode === dateMode);
  });
  document.querySelectorAll("#status-filter-tabs button").forEach(b => {
    b.classList.toggle("active", b.dataset.status === statusFilter);
  });
  document.querySelectorAll("#standings-mode-tabs button").forEach(b => {
    b.classList.toggle("active", b.dataset.stMode === standingsMode);
  });

  if (dateMode === "custom" && customDateStr) {
    customDateLabelEl.classList.add("active");
    customDateLabelEl.textContent = formatShortDate(customDateStr);
  } else {
    customDateLabelEl.classList.remove("active");
    customDateLabelEl.textContent = "Date";
  }
}

function updateStatusCounts(cards) {
  const total = cards.length;
  const liveCount = cards.filter(c => c.state === "in").length;
  const finalCount = cards.filter(c => c.state === "post").length;
  statusAllBtnEl.textContent = total > 0 ? `All (${total})` : "All";
  statusLiveBtnEl.innerHTML = `<span class="live-dot">●</span> Live${liveCount > 0 ? ` (${liveCount})` : ""}`;
  statusFinalBtnEl.textContent = finalCount > 0 ? `Final (${finalCount})` : "Final";
}

function filterCardsByStatus(cards) {
  if (statusFilter === "live") return cards.filter(c => c.state === "in");
  if (statusFilter === "final") return cards.filter(c => c.state === "post");
  return cards;
}

function syncFavLeagueSelect() {
  const prev = favLeagueSelectEl.value;
  const ordered = getOrderedLeagues();
  favLeagueSelectEl.innerHTML = ordered.map(l =>
    `<option value="${l.path}">${l.label}</option>`
  ).join("");
  if (prev && leagueMap[prev]) favLeagueSelectEl.value = prev;
}

function buildNavigation() {
  const ordered = getOrderedLeagues();
  const myTeamsBtn = `<button data-path="my-teams" class="league-btn locked-tab my-teams-btn ${currentLeague === "my-teams" ? "active" : ""}">★ My Teams</button>`;
  const liveBtn = `<button data-path="live-all" class="league-btn locked-tab live-tab-btn ${currentLeague === "live-all" ? "active" : ""}">● Live</button>`;
  const otherBtns = ordered.map(l =>
    `<button data-path="${l.path}" class="league-btn ${currentLeague === l.path ? "active" : ""}">${l.label}</button>`
  ).join("");
  leagueButtonsEl.innerHTML = myTeamsBtn + liveBtn + otherBtns;
  syncFavLeagueSelect();
}

/* ---------- PRESS-AND-HOLD DRAG TO REORDER LEAGUE TABS ---------- */
(function setupLeagueTabReorder() {
  let holdTimer = null;
  let draggingBtn = null;
  let startX = 0;
  let startY = 0;
  const HOLD_MS = 280;
  const MOVE_CANCEL_PX = 8;

  function cancelHold() {
    if (holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
  }

  function beginDrag(btn) {
    draggingBtn = btn;
    btn.classList.add("dragging");
    leagueButtonsEl.classList.add("reordering");
    suppressLeagueClick = true;
    if (navigator.vibrate) {
      try { navigator.vibrate(15); } catch {}
    }
  }

  function moveDrag(clientX) {
    if (!draggingBtn) return;

    const rect = leagueButtonsEl.getBoundingClientRect();
    if (clientX < rect.left + 36) leagueButtonsEl.scrollLeft -= 10;
    else if (clientX > rect.right - 36) leagueButtonsEl.scrollLeft += 10;

    const siblings = Array.from(leagueButtonsEl.querySelectorAll(".league-btn:not(.locked-tab)"));
    for (const sib of siblings) {
      if (sib === draggingBtn) continue;
      const r = sib.getBoundingClientRect();
      const mid = r.left + r.width / 2;
      if (clientX < mid && draggingBtn.compareDocumentPosition(sib) & Node.DOCUMENT_POSITION_PRECEDING) {
        leagueButtonsEl.insertBefore(draggingBtn, sib);
        break;
      } else if (clientX > mid && draggingBtn.compareDocumentPosition(sib) & Node.DOCUMENT_POSITION_FOLLOWING) {
        leagueButtonsEl.insertBefore(draggingBtn, sib.nextSibling);
        break;
      }
    }
  }

  function finishDrag() {
    cancelHold();
    if (!draggingBtn) return;
    draggingBtn.classList.remove("dragging");
    leagueButtonsEl.classList.remove("reordering");
    draggingBtn = null;

    const newOrder = Array.from(leagueButtonsEl.querySelectorAll(".league-btn:not(.locked-tab)"))
      .map(b => b.dataset.path)
      .filter(Boolean);
    saveLeagueOrder(newOrder);
    syncFavLeagueSelect();
    if (currentLeague === "live-all") renderAllLiveScoreboard();

    setTimeout(() => { suppressLeagueClick = false; }, 60);
  }

  leagueButtonsEl.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest(".league-btn:not(.locked-tab)");
    if (!btn || (e.pointerType === "mouse" && e.button !== 0)) return;
    startX = e.clientX;
    startY = e.clientY;
    cancelHold();
    holdTimer = setTimeout(() => beginDrag(btn), HOLD_MS);
  });

  document.addEventListener("pointermove", (e) => {
    if (draggingBtn) {
      moveDrag(e.clientX);
    } else if (holdTimer) {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > MOVE_CANCEL_PX) {
        cancelHold();
      }
    }
  });

  document.addEventListener("pointerup", finishDrag);
  document.addEventListener("pointercancel", finishDrag);

  leagueButtonsEl.addEventListener("touchmove", (e) => {
    if (draggingBtn && e.cancelable) {
      e.preventDefault();
      if (e.touches[0]) moveDrag(e.touches[0].clientX);
    }
  }, { passive: false });
})();

function updateCollegeFilterUI() {
  const league = leagueMap[currentLeague];
  const showCollege = Boolean(league?.allLabel && currentView === "scores");
  collegeFilterEl.classList.toggle("visible", showCollege);
  if (showCollege) collegeAllLabelEl.textContent = league.allLabel;

  const showGolf = currentLeague === "golf/pga" && (currentView === "scores" || currentView === "standings");
  if (golfFilterEl) {
    golfFilterEl.classList.toggle("visible", showGolf);
    golfFilterEl.querySelectorAll("button").forEach(b => {
      b.classList.toggle("active", b.dataset.golfTour === golfTourFilter);
    });
  }
}

function matchesSearch(text) {
  if (!searchQuery) return true;
  return String(text || "").toLowerCase().includes(searchQuery);
}

function matchesFav(fav, id, names) {
  if (fav.id && id && String(fav.id) === String(id)) return true;
  const needle = (fav.name || "").trim().toLowerCase();
  if (!needle) return false;
  return names.some(n => n && n.toLowerCase().includes(needle));
}

function isFavorited(leaguePath, id, names) {
  return getLeagueFavs(leaguePath).some(fav => matchesFav(fav, id, names));
}

function toggleFavorite(leaguePath, id, displayName, allNames = []) {
  const list = getLeagueFavs(leaguePath);
  const namesToCheck = [displayName, ...allNames].filter(Boolean);
  const exists = list.some(fav => matchesFav(fav, id, namesToCheck));

  if (exists) {
    favorites[leaguePath] = list.filter(fav => !matchesFav(fav, id, namesToCheck));
  } else {
    favorites[leaguePath] = [...list, { id: id ? String(id) : null, name: displayName }];
  }

  saveFavorites();
  renderFavChips();

  if (currentLeague === "live-all") {
    renderAllLiveScoreboard();
  } else if (currentView === "scores") {
    if (currentLeague === "my-teams") {
      loadCombinedScores(false);
    } else if (lastEvents.length > 0) {
      renderCurrentScoreboard();
    }
  } else if (currentView === "standings") {
    loadCurrentView(false);
  }
}

function removeFavorite(leaguePath, index) {
  const list = getLeagueFavs(leaguePath);
  list.splice(index, 1);
  favorites[leaguePath] = list;
  saveFavorites();
  renderFavChips();

  if (currentLeague === "live-all") {
    renderAllLiveScoreboard();
  } else if (currentView === "scores") {
    if (currentLeague === "my-teams") loadCombinedScores(false);
    else if (lastEvents.length > 0) renderCurrentScoreboard();
  } else if (currentView === "standings") {
    loadCurrentView(false);
  }
}

function renderFavChips() {
  if (currentLeague === "my-teams" || currentLeague === "live-all") {
    favPanelTitleEl.textContent = "All Pinned Teams & Players";
    favLeagueSelectEl.style.display = "block";
    const allChips = [];
    getOrderedLeagues().forEach(league => {
      getLeagueFavs(league.path).forEach((fav, idx) => {
        allChips.push(`
          <span class="fav-chip">
            <span class="fav-chip-league">${league.label}</span>
            ★ ${escapeHtml(fav.name)}
            <button type="button" data-remove-league="${league.path}" data-remove-idx="${idx}" aria-label="Remove">×</button>
          </span>
        `);
      });
    });
    favChipsEl.innerHTML = allChips.length > 0
      ? allChips.join("")
      : `<span style="font-size:0.82rem;color:#8e8e93;">No pins yet. Pick a league above or tap ☆ on any scoreboard.</span>`;
    return;
  }

  const league = leagueMap[currentLeague];
  favPanelTitleEl.textContent = `Pinned in ${league.label}`;
  favLeagueSelectEl.style.display = "none";
  const list = getLeagueFavs(currentLeague);
  if (list.length === 0) {
    favChipsEl.innerHTML = `<span style="font-size:0.82rem;color:#8e8e93;">No pins yet. Tap ☆ on any team or player, or add one above.</span>`;
    return;
  }
  favChipsEl.innerHTML = list.map((fav, idx) => `
    <span class="fav-chip">
      ★ ${escapeHtml(fav.name)}
      <button type="button" data-remove-league="${currentLeague}" data-remove-idx="${idx}" aria-label="Remove">×</button>
    </span>
  `).join("");
}

function formatTimeAgo(dateStr) {
  if (!dateStr) return "";
  const ts = new Date(dateStr).getTime();
  if (Number.isNaN(ts)) return "";
  const diffMins = Math.floor((Date.now() - ts) / 60000);
  if (diffMins < 60) return `${Math.max(1, diffMins)}m ago`;
  const diffHrs = Math.floor(diffMins / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  return `${Math.floor(diffHrs / 24)}d ago`;
}

function getStatePriority(state) {
  if (state === "in") return 0;
  if (state === "pre") return 1;
  return 2;
}

function isTop25Event(event) {
  const comps = event.competitions?.[0]?.competitors || [];
  return comps.some(c => {
    const r = c?.curatedRank?.current;
    return r && r >= 1 && r <= 25;
  });
}

/* ---------- STANDINGS & PLAYOFF BRACKET LOGIC (STRICT 1-N RANKING) ---------- */
const PREFERRED_STATS = {
  "soccer/eng.1": [
    { keys: ["gamesPlayed"], label: "GP" }, { keys: ["wins"], label: "W" },
    { keys: ["ties"], label: "D" }, { keys: ["losses"], label: "L" },
    { keys: ["pointDifferential"], label: "GD" }, { keys: ["points"], label: "PTS" }
  ],
  "soccer/uefa.champions": [
    { keys: ["gamesPlayed"], label: "GP" }, { keys: ["wins"], label: "W" },
    { keys: ["ties"], label: "D" }, { keys: ["losses"], label: "L" },
    { keys: ["pointDifferential"], label: "GD" }, { keys: ["points"], label: "PTS" }
  ],
  "hockey/nhl": [
    { keys: ["gamesPlayed"], label: "GP" }, { keys: ["wins"], label: "W" },
    { keys: ["losses"], label: "L" }, { keys: ["otLosses", "OTLosses"], label: "OTL" },
    { keys: ["points"], label: "PTS" }
  ],
  "football/nfl": [
    { keys: ["wins"], label: "W" }, { keys: ["losses"], label: "L" },
    { keys: ["ties"], label: "T" }, { keys: ["winPercent"], label: "PCT" },
    { keys: ["pointDifferential", "differential"], label: "DIFF" }
  ],
  "basketball/nba": [
    { keys: ["wins"], label: "W" }, { keys: ["losses"], label: "L" },
    { keys: ["winPercent"], label: "PCT" }, { keys: ["gamesBehind"], label: "GB" },
    { keys: ["streak"], label: "STRK" }
  ],
  "baseball/mlb": [
    { keys: ["wins"], label: "W" }, { keys: ["losses"], label: "L" },
    { keys: ["winPercent"], label: "PCT" }, { keys: ["gamesBehind"], label: "GB" },
    { keys: ["streak"], label: "STRK" }
  ],
  "baseball/college-baseball": [
    { keys: ["overall"], label: "OVR" }, { keys: ["wins"], label: "W" },
    { keys: ["losses"], label: "L" }, { keys: ["winPercent"], label: "PCT" },
    { keys: ["streak"], label: "STRK" }
  ],
  "football/college-football": [
    { keys: ["vs. Conf.", "conferenceRecord"], label: "CONF" },
    { keys: ["overall"], label: "OVR" }, { keys: ["winPercent"], label: "PCT" }
  ],
  "basketball/mens-college-basketball": [
    { keys: ["vs. Conf.", "conferenceRecord"], label: "CONF" },
    { keys: ["overall"], label: "OVR" }, { keys: ["winPercent"], label: "PCT" }
  ],
  "racing/f1": [
    { keys: ["championshipPts", "points"], label: "PTS" }, { keys: ["wins"], label: "W" },
    { keys: ["poles"], label: "POLES" }, { keys: ["top5", "podiums"], label: "T5" }
  ],
  "golf/pga": [
    { keys: ["cupPoints", "points", "fedexCupPoints"], label: "PTS" },
    { keys: ["wins"], label: "W" }, { keys: ["topTen", "top10"], label: "T10" },
    { keys: ["events"], label: "EVTS" }
  ],
  "golf/eur": [
    { keys: ["cupPoints", "points", "raceToDubaiPoints"], label: "PTS" },
    { keys: ["wins"], label: "W" }, { keys: ["topTen", "top10"], label: "T10" },
    { keys: ["events"], label: "EVTS" }
  ],
  "cricket/8048": [
    { keys: ["matchesPlayed", "gamesPlayed", "played"], label: "M" },
    { keys: ["wins", "matchesWon"], label: "W" },
    { keys: ["losses", "matchesLost"], label: "L" },
    { keys: ["netrr", "netRunRate", "nrr"], label: "NRR" },
    { keys: ["points", "matchPoints"], label: "PTS" }
  ]
};

function extractStandingsGroups(node, parentTitle = "", out = []) {
  if (!node) return out;
  const title = node.name || node.shortName || parentTitle;
  if (node.standings?.entries?.length) {
    out.push({ title: title || "Standings", entries: node.standings.entries });
  }
  if (Array.isArray(node.children)) {
    node.children.forEach(child => {
      const nextTitle = child.name && title && child.name !== title && !title.includes(child.name)
        ? (node.children.length > 1 && parentTitle ? `${title} · ${child.name}` : child.name)
        : (child.name || title);
      extractStandingsGroups(child, nextTitle, out);
    });
  }
  return out;
}

function findStatObj(stats, keys) {
  for (const k of keys) {
    const lower = k.toLowerCase();
    const found = stats.find(s =>
      (s.name && s.name.toLowerCase() === lower) ||
      (s.type && s.type.toLowerCase() === lower) ||
      (s.shortDisplayName && s.shortDisplayName.toLowerCase() === lower) ||
      (s.abbreviation && s.abbreviation.toLowerCase() === lower)
    );
    if (found) return found;
  }
  return null;
}

function getNumericStat(stats, keys) {
  const obj = findStatObj(stats || [], keys);
  if (!obj) return null;
  if (typeof obj.value === "number" && !Number.isNaN(obj.value)) return obj.value;
  const parsed = parseFloat(String(obj.displayValue || "").replace(/[^0-9.-]/g, ""));
  return Number.isNaN(parsed) ? null : parsed;
}

function sortStandingsEntries1ToN(entries) {
  return (entries || []).slice().sort((a, b) => {
    const sa = a.stats || [];
    const sb = b.stats || [];

    const ra = getNumericStat(sa, ["rank", "playoffSeed"]);
    const rb = getNumericStat(sb, ["rank", "playoffSeed"]);
    if (ra !== null && rb !== null && ra !== rb) return ra - rb;
    if (ra !== null && rb === null) return -1;
    if (ra === null && rb !== null) return 1;

    const ptsA = getNumericStat(sa, ["points", "championshipPts", "cupPoints", "fedexCupPoints", "raceToDubaiPoints", "matchPoints"]);
    const ptsB = getNumericStat(sb, ["points", "championshipPts", "cupPoints", "fedexCupPoints", "raceToDubaiPoints", "matchPoints"]);
    if (ptsA !== null && ptsB !== null && ptsA !== ptsB) return ptsB - ptsA;

    const pctA = getNumericStat(sa, ["winPercent"]);
    const pctB = getNumericStat(sb, ["winPercent"]);
    if (pctA !== null && pctB !== null && pctA !== pctB) return pctB - pctA;

    const wA = getNumericStat(sa, ["wins", "matchesWon"]);
    const wB = getNumericStat(sb, ["wins", "matchesWon"]);
    if (wA !== null && wB !== null && wA !== wB) return wB - wA;

    const diffA = getNumericStat(sa, ["pointDifferential", "differential", "netrr", "netRunRate"]);
    const diffB = getNumericStat(sb, ["pointDifferential", "differential", "netrr", "netRunRate"]);
    if (diffA !== null && diffB !== null && diffA !== diffB) return diffB - diffA;

    return 0;
  });
}

function pickStandingsColumns(entries, leaguePath) {
  const sampleStats = entries[0]?.stats || [];
  const prefs = PREFERRED_STATS[leaguePath] || [];
  const matched = [];
  prefs.forEach(col => { if (findStatObj(sampleStats, col.keys)) matched.push(col); });
  if (matched.length >= 2) return matched;

  const skip = new Set(["rank", "playoffseed", "rankchange", "clincher"]);
  return sampleStats
    .filter(s => !skip.has((s.name || "").toLowerCase()) && s.displayValue !== undefined)
    .slice(0, 4)
    .map(s => ({ keys: [s.name || s.abbreviation || s.shortDisplayName], label: s.shortDisplayName || s.abbreviation || s.name }));
}

function getEntryMeta(entry) {
  const entity = entry.team || entry.athlete || {};
  const id = entity.id || "";
  const name = entity.shortDisplayName || entity.displayName || entity.name || "TBD";
  const fullName = entity.displayName || entity.name || name;
  const abbr = entity.abbreviation || "";
  const logo = entity.logos?.[0]?.href || entity.flag?.href || entity.headshot?.href || "";
  return { id, name, fullName, abbr, logo };
}

function renderStandingsCard(group, leaguePath, showLeaguePill = false) {
  const allEntries = sortStandingsEntries1ToN(group.entries || []);
  if (allEntries.length === 0) return "";
  const titleMatches = matchesSearch(group.title);
  const entries = searchQuery && !titleMatches
    ? allEntries.filter(entry => {
        const m = getEntryMeta(entry);
        return matchesSearch(`${m.name} ${m.fullName} ${m.abbr}`);
      })
    : allEntries;
  if (entries.length === 0) return "";

  const cols = pickStandingsColumns(allEntries, leaguePath);
  const leagueLabel = leaguePath === "golf/eur" ? "DP World Tour" : (leagueMap[leaguePath]?.label || "");
  const favLeagueKey = (leaguePath === "golf/pga" || leaguePath === "golf/eur") ? "golf/pga" : leaguePath;

  const rowsHtml = entries.map(entry => {
    const stats = entry.stats || [];
    const meta = getEntryMeta(entry);
    const isFav = isFavorited(favLeagueKey, meta.id, [meta.name, meta.fullName, meta.abbr]);
    const rankDisplay = allEntries.indexOf(entry) + 1;
    const cellsHtml = cols.map(col => `<td>${escapeHtml(findStatObj(stats, col.keys)?.displayValue ?? "-")}</td>`).join("");
    const isTeamLeague = leagueMap[leaguePath]?.type === "team";
    const nameEl = (isTeamLeague && meta.id)
      ? `<button
           type="button"
           class="team-name-btn st-name"
           style="font-size:0.82rem;"
           data-league="${escapeHtml(leaguePath)}"
           data-team-id="${escapeHtml(meta.id)}"
           data-team-name="${escapeHtml(meta.name)}"
           data-team-full="${escapeHtml(meta.fullName)}"
           data-team-logo="${escapeHtml(meta.logo)}"
           onclick="event.stopPropagation(); window.__openTeamPage(this)"
         >${isFav ? "★ " : ""}${escapeHtml(meta.name)}</button>`
      : `<span class="st-name">${isFav ? "★ " : ""}${escapeHtml(meta.name)}</span>`;

    return `
      <tr class="${isFav ? "pinned-row" : ""}">
        <td>
          <div class="st-team-cell">
            <span class="st-rank">${escapeHtml(rankDisplay)}</span>
            ${meta.logo ? `<img class="st-logo" src="${escapeHtml(meta.logo)}" alt="" loading="lazy" />` : ""}
            ${nameEl}
          </div>
        </td>
        ${cellsHtml}
      </tr>
    `;
  }).join("");

  return `
    <div class="standings-card">
      <div class="standings-header">
        <div class="standings-title">${escapeHtml(group.title)}</div>
        ${showLeaguePill ? `<span class="league-pill">${escapeHtml(leagueLabel)}</span>` : ""}
      </div>
      <div class="standings-table-wrap">
        <table class="standings-table">
          <thead><tr><th># Team / Player</th>${cols.map(c => `<th>${escapeHtml(c.label)}</th>`).join("")}</tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </div>
  `;
}

async function fetchStandingsGroups(leaguePath, forceFresh = false) {
  if (!forceFresh && standingsCache.has(leaguePath)) return standingsCache.get(leaguePath);
  const res = await fetch(`https://site.api.espn.com/apis/v2/sports/${leaguePath}/standings`);
  const data = await res.json();
  standingsRawCache.set(leaguePath, data);
  const groups = extractStandingsGroups(data);
  standingsCache.set(leaguePath, groups);
  return groups;
}

/* ---------- PLAYOFF BRACKET BUILDER ---------- */
function collectNodeEntries(node, out = []) {
  if (!node) return out;
  if (node.standings?.entries?.length) out.push(...node.standings.entries);
  if (Array.isArray(node.children)) node.children.forEach(c => collectNodeEntries(c, out));
  return out;
}

function toBracketTeam(entry, leaguePath, fallbackSeed) {
  const meta = getEntryMeta(entry);
  const stats = entry.stats || [];
  const seedObj = findStatObj(stats, ["playoffSeed", "rank"]);
  const seed = seedObj?.value ? Number(seedObj.value) : (Number(seedObj?.displayValue) || fallbackSeed);
  const recObj = findStatObj(stats, ["overall", "summary"]);
  let record = recObj?.displayValue || "";
  if (!record) {
    const w = findStatObj(stats, ["wins"])?.displayValue;
    const l = findStatObj(stats, ["losses"])?.displayValue;
    const t = findStatObj(stats, ["ties", "otLosses", "OTLosses"])?.displayValue;
    if (w !== undefined && l !== undefined) record = t && t !== "0" ? `${w}-${l}-${t}` : `${w}-${l}`;
  }
  const isFav = isFavorited(leaguePath, meta.id, [meta.name, meta.fullName, meta.abbr]);
  return { ...meta, seed, record, isFav };
}

function renderBracketMatchup(t1, t2) {
  const renderRow = (t) => t ? `
    <div class="bracket-team ${t.isFav ? "pinned" : ""}">
      <div class="bracket-team-left">
        <span class="bracket-seed">${escapeHtml(t.seed)}</span>
        ${t.logo ? `<img class="bracket-logo" src="${escapeHtml(t.logo)}" alt="" loading="lazy" />` : ""}
        <span class="bracket-name">${t.isFav ? "★ " : ""}${escapeHtml(t.name)}</span>
      </div>
      <span class="bracket-rec">${escapeHtml(t.record)}</span>
    </div>
  ` : `<div class="bracket-team"><span class="bracket-name" style="color:var(--text-dim);">TBD</span></div>`;

  return `<div class="bracket-matchup">${renderRow(t1)}${renderRow(t2)}</div>`;
}

function renderByePills(teams) {
  return `
    <div class="bracket-byes">
      ${teams.map(t => `
        <div class="bracket-bye-pill ${t.isFav ? "pinned" : ""}">
          <span class="bracket-seed">#${escapeHtml(t.seed)}</span>
          ${t.logo ? `<img class="bracket-logo" src="${escapeHtml(t.logo)}" alt="" loading="lazy" />` : ""}
          <span class="bracket-name">${t.isFav ? "★ " : ""}${escapeHtml(t.name)}</span>
        </div>
      `).join("")}
    </div>
  `;
}

/* ---------- LIVE PLAYOFF BRACKET ----------
   Once the postseason field is set, the bracket renders ESPN's
   actual postseason events grouped by round: scores, series state,
   winners, and the next-round matchups ESPN populates as teams
   advance. Before that, buildPlayoffBracketHtml falls back to the
   standings projection. Refreshed by the 30s silent refresh while
   the standings/bracket view is open. */
const liveBracketCache = new Map();
const PLAYOFF_WINDOWS = {
  // [startMonth, startDay, endMonth, endDay] scanned by date
  "basketball/nba": [4, 12, 6, 30],
  "hockey/nhl": [4, 16, 6, 30],
  "baseball/mlb": [9, 28, 11, 10],
  "soccer/uefa.champions": [2, 10, 6, 10],
  "cricket/8048": [5, 18, 6, 8],
  "basketball/mens-college-basketball": [3, 15, 4, 10],
  "baseball/college-baseball": [5, 28, 6, 30],
};
const UCL_ROUNDS = {
  "knockout-round-playoffs": "Knockout Play-off Round",
  "round-of-16": "Round of 16",
  "quarterfinals": "Quarterfinals",
  "semifinals": "Semifinals",
  "final": "Final",
};

function playoffRoundLabel(leaguePath, event) {
  const comp = event.competitions?.[0] || {};
  const note = (comp.notes || []).map(n => n.headline || "").join(" ");
  if (leaguePath === "soccer/uefa.champions") return UCL_ROUNDS[event.season?.slug] || "";
  if (leaguePath === "football/college-football") {
    if (/first round/i.test(note)) return "First Round";
    if (/quarterfinal/i.test(note)) return "Quarterfinals";
    if (/semifinal/i.test(note)) return "Semifinals";
    if (/national championship/i.test(note)) return "National Championship";
    return "";
  }
  if (leaguePath === "football/nfl") {
    if (/wild card/i.test(note)) return "Wild Card";
    if (/divisional/i.test(note)) return "Divisional Round";
    if (/conference championship/i.test(note)) return "Conference Championships";
    if (/super bowl/i.test(note)) return "Super Bowl";
    return "";
  }
  if (leaguePath === "cricket/8048") {
    if (/qualifier 1/i.test(note)) return "Qualifier 1";
    if (/eliminator/i.test(note)) return "Eliminator";
    if (/qualifier 2/i.test(note)) return "Qualifier 2";
    if (/final/i.test(note)) return "Final";
    return event.season?.type === 3 ? "Playoffs" : "";
  }
  // Series / tournament leagues: note is "East 1st Round - Game 6",
  // "ALDS - Game 2", "NCAA ... - East Region - 1st Round", etc.
  if (event.season?.type !== 3 && leaguePath !== "baseball/college-baseball") return "";
  let label = note.replace(/\s*-\s*Game\s*\d+.*$/i, "").trim();
  label = label.replace(/^NCAA Men's Basketball Championship\s*-\s*/i, "");
  label = label.replace(/^Men's College World Series\s*-\s*/i, "College World Series · ");
  return label;
}

async function fetchPlayoffEvents(leaguePath, nowMs) {
  const base = `https://site.api.espn.com/apis/site/v2/sports/${leaguePath}/scoreboard`;
  const urls = [];
  if (leaguePath === "football/college-football") {
    urls.push(`${base}?seasontype=3&week=999&limit=50`);
  } else if (leaguePath === "football/nfl") {
    for (let w = 1; w <= 4; w++) urls.push(`${base}?seasontype=3&week=${w}&limit=50`);
  } else {
    const win = PLAYOFF_WINDOWS[leaguePath];
    if (!win) return [];
    const year = new Date(nowMs).getFullYear();
    const start = Date.UTC(year, win[0] - 1, win[1]);
    const end = Date.UTC(year, win[2] - 1, win[3]);
    // Only scan when the window is near/now; otherwise the
    // standings projection is the right bracket.
    if (nowMs < start - 14 * 864e5 || nowMs > end + 7 * 864e5) return [];
    const scanEnd = Math.min(end, nowMs + 21 * 864e5);
    const extra = leaguePath === "basketball/mens-college-basketball" ? "&groups=100" : "";
    for (let d = start; d <= scanEnd; d += 864e5) {
      const dt = new Date(d);
      const ymd = `${dt.getUTCFullYear()}${String(dt.getUTCMonth() + 1).padStart(2, "0")}${String(dt.getUTCDate()).padStart(2, "0")}`;
      urls.push(`${base}?dates=${ymd}&limit=100${extra}`);
    }
  }
  const events = [];
  const seen = new Set();
  for (let i = 0; i < urls.length; i += 10) {
    const batch = await Promise.allSettled(urls.slice(i, i + 10).map(async u => {
      const res = await fetch(u);
      if (!res.ok) throw new Error("scoreboard fetch failed");
      return res.json();
    }));
    batch.forEach(r => {
      if (r.status !== "fulfilled") return;
      (r.value.events || []).forEach(e => {
        if (!seen.has(e.id)) { seen.add(e.id); events.push(e); }
      });
    });
  }
  return events
    .map(e => ({ event: e, round: playoffRoundLabel(leaguePath, e) }))
    .filter(x => x.round)
    .sort((a, b) => Date.parse(a.event.date) - Date.parse(b.event.date));
}

function liveBracketTeamRow(leaguePath, comp, side, display) {
  const t = side?.team || {};
  const isTbd = !t.id || t.abbreviation === "TBD" || t.displayName === "TBD";
  if (isTbd) return `<div class="bracket-team"><span class="bracket-name" style="color:var(--text-dim);">TBD</span></div>`;
  const seed = side.curatedRank?.current;
  const name = t.shortDisplayName || t.name || t.displayName || "";
  const isFav = isFavorited(leaguePath, t.id, [name, t.displayName, t.abbreviation]);
  const cls = display.winnerId ? (display.winnerId === t.id ? "winner" : "loser") : "";
  return `
    <div class="bracket-team ${cls} ${isFav ? "pinned" : ""}">
      <div class="bracket-team-left">
        <span class="bracket-seed">${seed && seed < 99 ? escapeHtml(seed) : ""}</span>
        ${t.logo ? `<img class="bracket-logo" src="${escapeHtml(t.logo)}" alt="" loading="lazy" />` : ""}
        <span class="bracket-name">${isFav ? "★ " : ""}${escapeHtml(name)}</span>
      </div>
      <span class="bracket-score">${escapeHtml(display.score ?? "")}</span>
    </div>`;
}

function renderLiveMatchup(leaguePath, games) {
  // games: events for one matchup (series or two legs), date order.
  const latest = games[games.length - 1];
  const comp = latest.competitions?.[0] || {};
  const sides = comp.competitors || [];
  const state = latest.status?.type?.state;
  const series = comp.series;
  const isSeries = series && series.totalCompetitions > 1 && leaguePath !== "soccer/uefa.champions";
  const wins = id => (series?.competitors || []).find(c => String(c.id) === String(id))?.wins;
  let winnerId = null;
  if (isSeries && series.completed) {
    winnerId = sides.map(s => s.team?.id).find(id => wins(id) > (series.totalCompetitions / 2)) || null;
  } else if (games.length === 1 && state === "post") {
    winnerId = sides.find(s => s.winner)?.team?.id || null;
  } else if (leaguePath === "soccer/uefa.champions" && games.length >= 2 && state === "post") {
    const agg = {};
    games.forEach(g => (g.competitions?.[0]?.competitors || []).forEach(s => {
      agg[s.team?.id] = (agg[s.team?.id] || 0) + (Number(s.score) || 0);
    }));
    const ids = sides.map(s => s.team?.id);
    if (agg[ids[0]] !== agg[ids[1]]) winnerId = agg[ids[0]] > agg[ids[1]] ? ids[0] : ids[1];
    else winnerId = sides.find(s => s.winner)?.team?.id || null; // pens
  }
  const rows = sides.map(side => {
    let score = "";
    if (isSeries) score = wins(side.team?.id) ?? "";
    else if (leaguePath === "soccer/uefa.champions" && games.length > 1) {
      score = games.map(g => {
        const s = (g.competitions?.[0]?.competitors || []).find(x => x.team?.id === side.team?.id);
        return s && g.status?.type?.state !== "pre" ? (s.score ?? "–") : "–";
      }).join(" · ");
    } else if (state !== "pre") score = side.score ?? "";
    return liveBracketTeamRow(leaguePath, comp, side, { score, winnerId });
  }).join("");
  let meta = "";
  if (isSeries && series.summary) meta = series.summary;
  else if (state === "in") meta = latest.status?.type?.shortDetail || "Live";
  else if (state === "pre") {
    const d = new Date(latest.date);
    meta = isNaN(d) ? "" : d.toLocaleDateString([], { month: "short", day: "numeric" }) +
      " · " + d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  } else if (state === "post") meta = "Final";
  return `<div class="bracket-matchup">${rows}${meta ? `<div class="bracket-meta">${escapeHtml(meta)}</div>` : ""}</div>`;
}

async function buildLivePlayoffBracketHtml(leaguePath, forceFresh = false, nowMs = Date.now()) {
  try {
    const cached = liveBracketCache.get(leaguePath);
    if (cached && !forceFresh && nowMs - cached.at < 5 * 60 * 1000) return cached.html;
    const found = await fetchPlayoffEvents(leaguePath, nowMs);
    const realTeam = e => (e.competitions?.[0]?.competitors || [])
      .every(s => s.team?.id && s.team?.abbreviation !== "TBD");
    const started = found.some(({ event }) =>
      event.status?.type?.state !== "pre" ||
      (realTeam(event) && Date.parse(event.date) <= nowMs + 14 * 864e5));
    if (!found.length || !started) {
      liveBracketCache.set(leaguePath, { at: nowMs, html: "" });
      return "";
    }
    // Group by round (earliest game first), then by matchup pair.
    const rounds = new Map();
    found.forEach(({ event, round }) => {
      if (!rounds.has(round)) rounds.set(round, new Map());
      const ids = (event.competitions?.[0]?.competitors || [])
        .map(s => s.team?.id || "TBD").sort().join("-");
      const key = ids === "TBD-TBD" ? `tbd-${event.id}` : ids;
      const matchups = rounds.get(round);
      if (!matchups.has(key)) matchups.set(key, []);
      matchups.get(key).push(event);
    });
    const anyLive = found.some(({ event }) => event.status?.type?.state === "in");
    const title = {
      "football/college-football": "College Football Playoff",
      "football/nfl": "NFL Playoffs",
      "basketball/nba": "NBA Playoffs",
      "hockey/nhl": "Stanley Cup Playoffs",
      "baseball/mlb": "MLB Postseason",
      "soccer/uefa.champions": "Champions League Knockout",
      "cricket/8048": "IPL Playoffs",
      "basketball/mens-college-basketball": "NCAA Tournament",
      "baseball/college-baseball": "College World Series",
    }[leaguePath] || "Playoffs";
    const body = [...rounds.entries()].map(([round, matchups]) => `
      <div class="bracket-section-label">${escapeHtml(round)}</div>
      <div class="bracket-grid">${[...matchups.values()].map(g => renderLiveMatchup(leaguePath, g)).join("")}</div>
    `).join("");
    const html = `
      <div class="bracket-card">
        <div class="bracket-header">
          <div class="bracket-title">${escapeHtml(title)}</div>
          <div class="bracket-sub">${anyLive ? "● Live" : "Live bracket"}</div>
        </div>
        ${body}
      </div>`;
    liveBracketCache.set(leaguePath, { at: nowMs, html });
    return html;
  } catch {
    return "";
  }
}

async function buildPlayoffBracketHtml(leaguePath, forceFresh = false) {
  const liveHtml = await buildLivePlayoffBracketHtml(leaguePath, forceFresh);
  if (liveHtml) return liveHtml;

  if (leaguePath === "football/college-football") {
    try {
      let data = cfbRankingsCache.get(leaguePath);
      if (!data || forceFresh) {
        const res = await fetch("https://site.api.espn.com/apis/site/v2/sports/football/college-football/rankings");
        data = await res.json();
        cfbRankingsCache.set(leaguePath, data);
      }
      const polls = data.rankings || [];
      // Prefer ESPN's actual CFP seedings poll once the field is set:
      // the committee rankings' top 12 is not the field (the five
      // highest-ranked conference champions are guaranteed in, so a
      // lower-ranked champion takes the last seed). Before selection
      // day there is no seedings poll, so fall back to the committee
      // rankings as the projection.
      const poll = polls.find(p => (p.name || "").toLowerCase().includes("seeding"))
        || polls.find(p => (p.name || "").toLowerCase().includes("playoff"))
        || polls.find(p => (p.name || "").toLowerCase().includes("ap"))
        || polls[0];
      const ranks = (poll?.ranks || []).slice().sort((a, b) => (a.current || 99) - (b.current || 99)).slice(0, 12);
      if (ranks.length < 12) {
        return "";
        return;
      }
      const teams = ranks.map((r, i) => {
        const t = r.team || {};
        const name = t.nickname || t.location || t.name || "TBD";
        const isFav = isFavorited(leaguePath, t.id, [name, t.name, t.abbreviation]);
        return { seed: r.current || (i + 1), name, logo: t.logo || "", record: r.recordSummary || "", isFav };
      });
      return `
        <div class="bracket-card">
          <div class="bracket-header">
            <div class="bracket-title">12-Team College Football Playoff</div>
            <div class="bracket-sub">${escapeHtml(poll.shortName || poll.name || "Projected")}</div>
          </div>
          <div class="bracket-section-label">First-Round Byes (Seeds 1–4)</div>
          ${renderByePills(teams.slice(0, 4))}
          <div class="bracket-section-label">First Round Matchups</div>
          <div class="bracket-grid">
            ${renderBracketMatchup(teams[4], teams[11])}
            ${renderBracketMatchup(teams[5], teams[10])}
            ${renderBracketMatchup(teams[6], teams[9])}
            ${renderBracketMatchup(teams[7], teams[8])}
          </div>
        </div>
      `;
    } catch {
      return "";
    }
    return;
  }

  try {
    await fetchStandingsGroups(leaguePath, forceFresh);
    const raw = standingsRawCache.get(leaguePath);
    if (!raw) {
      return "";
      return;
    }
    // Offseason: ESPN rolls standings to next season while still
    // showing last season's records/seeds (e.g. MLB in December).
    // A bracket built from that would be last year's field labeled
    // "if the season ended today", so hide it until the season starts.
    const seasonStart = Date.parse(raw.season?.startDate || "");
    if (Number.isFinite(seasonStart) && seasonStart > Date.now()) return "";

    if (leaguePath === "soccer/uefa.champions") {
      const allEntries = sortStandingsEntries1ToN(collectNodeEntries(raw));
      const teams = allEntries.map((e, i) => toBracketTeam(e, leaguePath, i + 1)).sort((a, b) => a.seed - b.seed);
      if (teams.length < 24) {
        return "";
        return;
      }
      const matchups = [];
      for (let i = 0; i < 8; i++) matchups.push(renderBracketMatchup(teams[8 + i], teams[23 - i]));
      return `
        <div class="bracket-card">
          <div class="bracket-header">
            <div class="bracket-title">Champions League Knockout Picture</div>
            <div class="bracket-sub">Live Seeding</div>
          </div>
          <div class="bracket-section-label">Direct to Round of 16 (Top 8)</div>
          ${renderByePills(teams.slice(0, 8))}
          <div class="bracket-section-label">Knockout Play-off Round (Seeds 9–24)</div>
          <div class="bracket-grid">${matchups.join("")}</div>
        </div>
      `;
    }

    if (leaguePath === "hockey/nhl") {
      // Real NHL format: top 3 per division + 2 wild cards per
      // conference; division winners draw the wild cards.
      const res = await fetch("https://site.api.espn.com/apis/v2/sports/hockey/nhl/standings?level=3");
      const divData = await res.json();
      const pts = e => Number(findStatObj(e.stats || [], ["points"])?.value ?? findStatObj(e.stats || [], ["points"])?.displayValue ?? 0);
      const cards = (divData.children || []).map(conf => {
        const divs = (conf.children || []).map(div => ({
          name: div.name || "",
          entries: [...(div.standings?.entries || [])].sort((a, b) => pts(b) - pts(a)),
        })).filter(d => d.entries.length >= 3);
        if (divs.length !== 2) return "";
        const qualified = new Set();
        divs.forEach(d => d.entries.slice(0, 3).forEach(e => qualified.add(e.team?.id)));
        const wild = divs.flatMap(d => d.entries.slice(3))
          .filter(e => !qualified.has(e.team?.id))
          .sort((a, b) => pts(b) - pts(a)).slice(0, 2);
        if (wild.length < 2) return "";
        const tag = (e, label) => ({ ...toBracketTeam(e, leaguePath, 0), seed: label });
        const winners = divs.map(d => ({ div: d, entry: d.entries[0] })).sort((a, b) => pts(b.entry) - pts(a.entry));
        const divLabel = d => (d.name || "").replace(" Division", "");
        const matchups = [
          renderBracketMatchup(tag(winners[0].entry, `${divLabel(winners[0].div)} 1`), tag(wild[1], "WC2")),
          renderBracketMatchup(tag(winners[0].div.entries[1], `${divLabel(winners[0].div)} 2`), tag(winners[0].div.entries[2], `${divLabel(winners[0].div)} 3`)),
          renderBracketMatchup(tag(winners[1].entry, `${divLabel(winners[1].div)} 1`), tag(wild[0], "WC1")),
          renderBracketMatchup(tag(winners[1].div.entries[1], `${divLabel(winners[1].div)} 2`), tag(winners[1].div.entries[2], `${divLabel(winners[1].div)} 3`)),
        ];
        return `
          <div class="bracket-card">
            <div class="bracket-header">
              <div class="bracket-title">${escapeHtml(conf.name || "Conference")}</div>
              <div class="bracket-sub">If the season ended today</div>
            </div>
            <div class="bracket-section-label">First Round</div>
            <div class="bracket-grid">${matchups.join("")}</div>
          </div>`;
      }).filter(Boolean);
      return cards.join("");
    }

    if (leaguePath === "cricket/8048") {
      const entries = sortStandingsEntries1ToN(collectNodeEntries(raw));
      const teams = entries.map((e, i) => toBracketTeam(e, leaguePath, i + 1)).sort((a, b) => a.seed - b.seed);
      if (teams.length < 4) return "";
      return `
        <div class="bracket-card">
          <div class="bracket-header">
            <div class="bracket-title">IPL Playoffs</div>
            <div class="bracket-sub">If the season ended today</div>
          </div>
          <div class="bracket-section-label">Qualifier 1</div>
          <div class="bracket-grid">${renderBracketMatchup(teams[0], teams[1])}</div>
          <div class="bracket-section-label">Eliminator</div>
          <div class="bracket-grid">${renderBracketMatchup(teams[2], teams[3])}</div>
        </div>`;
    }

    const confNodes = raw.children || [];
    const cardsHtml = confNodes.map(conf => {
      const seenIds = new Set();
      const entries = sortStandingsEntries1ToN(collectNodeEntries(conf)).filter(e => {
        const id = e.team?.id || e.team?.name;
        if (!id || seenIds.has(id)) return false;
        seenIds.add(id);
        return true;
      });
      const seeded = entries
        .map((e, i) => toBracketTeam(e, leaguePath, i + 1))
        .filter(t => t.seed > 0)
        .sort((a, b) => a.seed - b.seed);

      if (seeded.length < 6) return "";

      let bodyHtml = "";
      if (leaguePath === "football/nfl") {
        bodyHtml = `
          <div class="bracket-section-label">First-Round Bye</div>
          ${renderByePills([seeded[0]])}
          <div class="bracket-section-label">Wild Card Round</div>
          <div class="bracket-grid">
            ${renderBracketMatchup(seeded[1], seeded[6])}
            ${renderBracketMatchup(seeded[2], seeded[5])}
            ${renderBracketMatchup(seeded[3], seeded[4])}
          </div>
        `;
      } else if (leaguePath === "baseball/mlb") {
        bodyHtml = `
          <div class="bracket-section-label">Division Series Byes</div>
          ${renderByePills([seeded[0], seeded[1]])}
          <div class="bracket-section-label">Wild Card Series</div>
          <div class="bracket-grid">
            ${renderBracketMatchup(seeded[2], seeded[5])}
            ${renderBracketMatchup(seeded[3], seeded[4])}
          </div>
        `;
      } else if (leaguePath === "basketball/nba") {
        bodyHtml = `
          <div class="bracket-section-label">First Round (Projected)</div>
          <div class="bracket-grid">
            ${renderBracketMatchup(seeded[0], seeded[7])}
            ${renderBracketMatchup(seeded[3], seeded[4])}
            ${renderBracketMatchup(seeded[2], seeded[5])}
            ${renderBracketMatchup(seeded[1], seeded[6])}
          </div>
          ${seeded.length >= 10 ? `
            <div class="bracket-section-label">Play-In Tournament (Seeds 7–10)</div>
            <div class="bracket-grid">
              ${renderBracketMatchup(seeded[6], seeded[7])}
              ${renderBracketMatchup(seeded[8], seeded[9])}
            </div>
          ` : ""}
        `;
      } else {
        bodyHtml = `
          <div class="bracket-section-label">First Round (Seeds 1–8)</div>
          <div class="bracket-grid">
            ${renderBracketMatchup(seeded[0], seeded[7])}
            ${renderBracketMatchup(seeded[1], seeded[6])}
            ${renderBracketMatchup(seeded[2], seeded[5])}
            ${renderBracketMatchup(seeded[3], seeded[4])}
          </div>
        `;
      }

      return `
        <div class="bracket-card">
          <div class="bracket-header">
            <div class="bracket-title">${escapeHtml(conf.name || conf.shortName || "Conference")}</div>
            <div class="bracket-sub">If the season ended today</div>
          </div>
          ${bodyHtml}
        </div>
      `;
    }).filter(Boolean);

    return cardsHtml.length ? cardsHtml.join("") : "";
  } catch {
    return "";
  }
}

async function renderPlayoffBracket(leaguePath, forceFresh = false) {
  if (!forceFresh) contentEl.innerHTML = `<div class="empty">Building current playoff bracket...</div>`;
  const html = await buildPlayoffBracketHtml(leaguePath, forceFresh);
  if (currentLeague !== leaguePath || currentView !== "standings") return;
  const next = html || `<div class="empty">Playoff bracket data is not available for this league yet.</div>`;
  if (contentEl.innerHTML !== next) contentEl.innerHTML = next;
}

function renderLeagueStandings(groups, leaguePath) {
  if (groups.length === 0) {
    contentEl.innerHTML = `<div class="empty">Standings are not available for this league right now.</div>`;
    return;
  }
  let filterHtml = "";
  if (groups.length > 3 && !searchQuery) {
    const options = [
      `<option value="all" ${selectedStandingsGroup === "all" ? "selected" : ""}>All Conferences / Groups (${groups.length})</option>`,
      ...groups.map((g, i) => `<option value="${i}" ${String(selectedStandingsGroup) === String(i) ? "selected" : ""}>${escapeHtml(g.title)}</option>`)
    ].join("");
    filterHtml = `<div class="standings-filter-bar"><select class="standings-select" id="standings-group-select">${options}</select></div>`;
  }
  const toRender = searchQuery || selectedStandingsGroup === "all" || groups.length <= 3
    ? groups : [groups[Number(selectedStandingsGroup)]].filter(Boolean);
  const cards = toRender.map(g => renderStandingsCard(g, leaguePath, false)).filter(Boolean);
  contentEl.innerHTML = cards.length ? (filterHtml + cards.join("")) : (filterHtml + `<div class="empty">No standings matched "${escapeHtml(searchQuery)}".</div>`);
}

async function loadStandings(silent = false) {
  if (standingsMode === "bracket" && PLAYOFF_LEAGUES.has(currentLeague)) {
    await renderPlayoffBracket(currentLeague, silent);
    return;
  }
  if (!silent) contentEl.innerHTML = `<div class="empty">Loading standings...</div>`;
  try {
    if (currentLeague === "golf/pga") {
      const tours = golfTourFilter === "pga"
        ? ["golf/pga"]
        : golfTourFilter === "eur"
          ? ["golf/eur"]
          : ["golf/pga", "golf/eur"];
      const results = await Promise.allSettled(tours.map(async tp => ({ tp, groups: await fetchStandingsGroups(tp, silent) })));
      const cards = [];
      results.forEach(r => {
        if (r.status !== "fulfilled") return;
        const { tp, groups } = r.value;
        groups.forEach(g => {
          const title = tp === "golf/eur" && !g.title.toLowerCase().includes("dubai") && !g.title.toLowerCase().includes("dp")
            ? `DP World Tour · ${g.title}`
            : g.title;
          const html = renderStandingsCard({ ...g, title }, tp, false);
          if (html) cards.push(html);
        });
      });
      contentEl.innerHTML = cards.length ? cards.join("") : `<div class="empty">Standings are not available right now.</div>`;
      return;
    }
    const leagueAtLoad = currentLeague;
    renderLeagueStandings(await fetchStandingsGroups(currentLeague, silent), currentLeague);
    if (PLAYOFF_LEAGUES.has(leagueAtLoad)) {
      const bracketHtml = await buildPlayoffBracketHtml(leagueAtLoad, silent);
      if (bracketHtml && currentLeague === leagueAtLoad && currentView === "standings" && standingsMode === "tables") {
        contentEl.insertAdjacentHTML("beforeend",
          `<div class="bracket-section-label" style="margin:18px 2px 8px;">Playoff Picture</div>${bracketHtml}`);
      }
    }
  }
  catch { if (!silent) contentEl.innerHTML = `<div class="empty">Could not load standings right now. Try refreshing.</div>`; }
}

function renderCombinedStandingsList() {
  const cardsHtml = [];
  lastCombinedStandings.forEach(({ league, groups }) => {
    groups.forEach(group => {
      const hasPinned = (group.entries || []).some(entry => {
        const meta = getEntryMeta(entry);
        return isFavorited(league.path, meta.id, [meta.name, meta.fullName, meta.abbr]);
      });
      if (hasPinned) {
        const html = renderStandingsCard(group, league.path, true);
        if (html) cardsHtml.push(html);
      }
    });
  });
  contentEl.innerHTML = cardsHtml.length ? cardsHtml.join("") : `<div class="empty">${searchQuery ? `No pinned standings matched "${escapeHtml(searchQuery)}".` : "No standings tables matched your pinned teams right now."}</div>`;
}

async function loadCombinedStandings(silent = false) {
  const activeLeagues = getActiveFavLeagues();
  if (activeLeagues.length === 0) {
    lastCombinedStandings = [];
    contentEl.innerHTML = `<div class="empty">Pin a few teams or players first to see their conference and league tables here.</div>`;
    return;
  }
  if (!silent) contentEl.innerHTML = `<div class="empty">Loading standings for your pinned teams...</div>`;
  const results = await Promise.allSettled(activeLeagues.map(async league => ({ league, groups: await fetchStandingsGroups(league.path, silent) })));
  lastCombinedStandings = results.filter(r => r.status === "fulfilled").map(r => r.value);
  renderCombinedStandingsList();
}

/* ---------- IN-APP ESPN RECAP READER (ALL SPORTS) ---------- */
function renderRecapCardFromArticle(article, extUrl = "") {
  const storyHtml = sanitizeRecapHtml(article?.story || "");
  const desc = article?.description || "";
  const heroImg = article?.images?.[0]?.url || "";
  const byline = article?.byline || article?.source || "ESPN Recap";
  const timeStr = formatTimeAgo(article?.published || article?.lastModified);
  const metaLine = [byline, timeStr].filter(Boolean).join(" · ");
  const webUrl = extUrl || article?.links?.web?.href || "";

  return `
    <div class="recap-card">
      ${heroImg ? `<img class="recap-hero" src="${escapeHtml(heroImg)}" alt="" loading="lazy" />` : ""}
      <div class="recap-inner">
        <h3 class="recap-headline">${escapeHtml(article?.headline || "ESPN Game Recap")}</h3>
        ${metaLine ? `<div class="recap-meta">${escapeHtml(metaLine)}</div>` : ""}
        <div class="recap-story">${storyHtml || (desc ? `<p>${escapeHtml(desc)}</p>` : "")}</div>
        ${webUrl ? `<a class="recap-ext-link" data-external="true" href="${escapeHtml(webUrl)}" target="_blank" rel="noopener noreferrer">Read on ESPN ↗</a>` : ""}
      </div>
    </div>
  `;
}

function renderRecapHtml(data, cacheKey = "") {
  if (cacheKey && recapCache.has(cacheKey)) {
    return `<div class="recap-slot">${recapCache.get(cacheKey)}</div>`;
  }

  const article = data?.article;
  const storyHtml = sanitizeRecapHtml(article?.story || "");
  if (article && storyHtml) {
    const html = renderRecapCardFromArticle(article);
    if (cacheKey) recapCache.set(cacheKey, html);
    return `<div class="recap-slot">${html}</div>`;
  }

  const state = data?.header?.competitions?.[0]?.status?.type?.state || "";
  if (state === "pre") {
    return `<div class="recap-slot"><div class="empty" style="padding:18px 8px;">The ESPN game recap will appear here once the game finishes.</div></div>`;
  }

  return `<div class="recap-slot"><div class="empty" style="padding:18px 8px;">Loading ESPN recap...</div></div>`;
}

async function fetchEspnLeagueNews(leaguePath) {
  if (espnLeagueNewsCache.has(leaguePath)) return espnLeagueNewsCache.get(leaguePath);
  try {
    const res = await fetch(`https://site.api.espn.com/apis/site/v2/sports/${leaguePath}/news?limit=25`);
    if (!res.ok) return [];
    const data = await res.json();
    const list = Array.isArray(data.articles) ? data.articles : [];
    espnLeagueNewsCache.set(leaguePath, list);
    return list;
  } catch {
    return [];
  }
}

function pickBestEspnArticle(articles, keywords = []) {
  const nonMedia = (articles || []).filter(a => (a?.type || "").toLowerCase() !== "media");
  if (nonMedia.length === 0) return null;

  const needles = keywords.map(k => String(k || "").toLowerCase().trim()).filter(k => k.length >= 3);
  const scoreArticle = (a) => {
    const type = (a?.type || "").toLowerCase();
    const blob = `${a?.headline || ""} ${a?.description || ""}`.toLowerCase();
    let score = 0;
    if (type === "recap" || type === "matchreport") score += 10;
    else if (type === "headlinenews" || type === "story") score += 3;
    if (needles.length > 0) {
      let hits = 0;
      needles.forEach(n => { if (blob.includes(n)) hits++; });
      score += hits * 4;
      if (hits === 0) score -= 20;
    }
    return score;
  };

  const ranked = nonMedia
    .map(a => ({ a, s: scoreArticle(a) }))
    .sort((x, y) => y.s - x.s);

  if (needles.length > 0 && ranked[0].s <= 0) return null;
  return ranked[0].a;
}

async function fetchFullEspnStory(articleObj, fallbackWebUrl = "") {
  if (!articleObj && !fallbackWebUrl) return null;

  const merged = articleObj ? { ...articleObj } : { headline: "ESPN Recap", source: "ESPN" };
  const apiUrl = toHttps(merged?.links?.api?.news?.href || merged?.links?.api?.self?.href || "");
  const webUrl = toHttps(merged?.links?.web?.href || fallbackWebUrl || "");

  if (!merged.story && apiUrl) {
    try {
      const res = await fetch(apiUrl);
      if (res.ok) {
        const json = await res.json();
        const full = json?.headlines?.[0] || json;
        if (full?.story) {
          merged.story = full.story;
          if (!merged.headline && full.headline) merged.headline = full.headline;
          if (!merged.byline && full.byline) merged.byline = full.byline;
          if (!merged.published && full.published) merged.published = full.published;
          if ((!merged.images || !merged.images.length) && full.images?.length) merged.images = full.images;
        }
      }
    } catch {}
  }

  if (!merged.story && webUrl) {
    try {
      const res = await fetch(`${NEWS_WORKER_URL}/article?url=${encodeURIComponent(webUrl)}`);
      if (res.ok) {
        const proxyData = await res.json();
        if (proxyData.status === "ok" && proxyData.readable && proxyData.html) {
          merged.story = proxyData.html;
          if ((!merged.images || !merged.images.length) && proxyData.image) {
            merged.images = [{ url: proxyData.image }];
          }
        }
      }
    } catch {}
  }

  if (!merged.story && !merged.description && !webUrl) return null;
  return { article: merged, webUrl };
}

async function hydrateRecapSlot(drawerEl, data, leaguePath, eventId, fallbackEventName = "") {
  const slot = drawerEl?.querySelector(".recap-slot");
  if (!slot) return;

  const cacheKey = `${leaguePath}:${eventId}`;
  if (recapCache.has(cacheKey)) {
    slot.innerHTML = recapCache.get(cacheKey);
    return;
  }

  if (data?.article?.story) {
    const html = renderRecapCardFromArticle(data.article);
    recapCache.set(cacheKey, html);
    slot.innerHTML = html;
    return;
  }

  const state = data?.header?.competitions?.[0]?.status?.type?.state || "";
  if (state === "pre") {
    slot.innerHTML = `<div class="empty" style="padding:18px 8px;">The ESPN game recap will appear here once the game finishes.</div>`;
    return;
  }

  const headerLinks = data?.header?.links || [];
  const recapLinkObj = headerLinks.find(l => {
    const rels = (l.rel || []).map(r => r.toLowerCase());
    const txt = (l.text || "").toLowerCase();
    return rels.includes("recap") || rels.includes("report") || txt.includes("recap") || txt.includes("report");
  });
  const fallbackWebUrl = toHttps(recapLinkObj?.href || "");

  let candidate = null;
  if (data?.article && (data.article.headline || data.article.description || data.article.links?.api?.news?.href)) {
    candidate = data.article;
  }
  if (!candidate && Array.isArray(data?.news?.articles) && data.news.articles.length > 0) {
    candidate = pickBestEspnArticle(data.news.articles);
  }

  if (!candidate) {
    const comps = data?.header?.competitions?.[0]?.competitors || [];
    const keywords = [];
    comps.forEach(c => {
      const t = c.team || {};
      if (t.name) keywords.push(t.name);
      if (t.shortDisplayName) keywords.push(t.shortDisplayName);
    });
    if (fallbackEventName) {
      fallbackEventName.split(/[\s\-:]+/).forEach(w => {
        if (w.length >= 4 && !/^(grand|prix|open|championship|tour|202\d)$/i.test(w)) keywords.push(w);
      });
    }
    const newsPath = leaguePath === "golf/eur" ? "golf/pga" : leaguePath;
    const leagueArticles = await fetchEspnLeagueNews(newsPath);
    candidate = pickBestEspnArticle(leagueArticles, keywords);
  }

  const resolved = await fetchFullEspnStory(candidate, fallbackWebUrl);
  if (resolved) {
    const html = renderRecapCardFromArticle(resolved.article, resolved.webUrl);
    recapCache.set(cacheKey, html);
    slot.innerHTML = html;
  } else {
    const msg = state === "post"
      ? "ESPN has not published a recap for this event yet. Try refreshing in a few minutes."
      : "The ESPN recap will appear here right after the event finishes.";
    slot.innerHTML = `<div class="empty" style="padding:18px 8px;">${msg}</div>`;
  }
}/* ---------- FOOTBALL FIELD & DRIVE VISUALIZER (TEAM-COLORED TRAIL) ---------- */
function renderFieldHtml(data) {
  const drives = data.drives || {};
  const activeDrive = drives.current || (drives.previous?.length ? drives.previous[drives.previous.length - 1] : null);
  if (!activeDrive) {
    return `<div class="empty" style="padding:16px 0;">Field & drive tracker will appear once the game begins.</div>`;
  }

  const headerComp = data.header?.competitions?.[0];
  const comps = headerComp?.competitors || [];
  const awayComp = comps.find(c => c.homeAway === "away") || comps[0];
  const homeComp = comps.find(c => c.homeAway === "home") || comps[1];

  const awayAbbr = awayComp?.team?.abbreviation || "AWAY";
  const homeAbbr = homeComp?.team?.abbreviation || "HOME";
  const awayColor = awayComp?.team?.color ? `#${awayComp.team.color}` : "#1d4ed8";
  const homeColor = homeComp?.team?.color ? `#${homeComp.team.color}` : "#b91c1c";

  const possTeam = activeDrive.team || {};
  const possAbbr = possTeam.abbreviation || "";
  const isAwayPoss = possAbbr && possAbbr === awayAbbr;
  const possColor = isAwayPoss ? awayColor : homeColor;

  const plays = activeDrive.plays || [];
  const lastPlay = plays[plays.length - 1] || {};
  const firstPlay = plays[0] || {};

  const endYardsToEZ = lastPlay.end?.yardsToEndzone ?? lastPlay.start?.yardsToEndzone ?? 50;
  const startYardsToEZ = firstPlay.start?.yardsToEndzone ?? endYardsToEZ;

  const ballFieldYard = isAwayPoss ? (100 - endYardsToEZ) : endYardsToEZ;
  const startFieldYard = isAwayPoss ? (100 - startYardsToEZ) : startYardsToEZ;

  const distance = lastPlay.end?.distance ?? lastPlay.start?.distance ?? 0;
  const firstDownYard = distance > 0
    ? (isAwayPoss ? Math.min(100, ballFieldYard + distance) : Math.max(0, ballFieldYard - distance))
    : null;

  const toSvgX = (yard) => 10 + Math.max(0, Math.min(100, yard));
  const ballX = toSvgX(ballFieldYard);
  const startX = toSvgX(startFieldYard);
  const trailX = Math.min(startX, ballX);
  const trailW = Math.abs(ballX - startX);
  const fdX = firstDownYard !== null ? toSvgX(firstDownYard) : null;

  const downDist = lastPlay.end?.shortDownDistanceText || lastPlay.start?.shortDownDistanceText || activeDrive.result || "";
  const yardText = lastPlay.end?.possessionText || lastPlay.start?.possessionText || "";
  const situationText = [downDist, yardText ? `@ ${yardText}` : ""].filter(Boolean).join(" ");
  const clockText = lastPlay.clock?.displayValue || "";
  const periodText = lastPlay.period?.number ? `Q${lastPlay.period.number}` : "";

  let stripesSvg = "";
  for (let i = 0; i < 10; i++) {
    const fill = i % 2 === 0 ? "#246b35" : "#2c7d3f";
    stripesSvg += `<rect x="${10 + i * 10}" y="4" width="10" height="38" fill="${fill}" />`;
    if (i > 0) stripesSvg += `<line x1="${10 + i * 10}" y1="4" x2="${10 + i * 10}" y2="42" stroke="rgba(255,255,255,0.22)" stroke-width="0.4" />`;
  }

  const driveDesc = activeDrive.description || (plays.length ? `${plays.length} plays` : "");
  const isCurrent = Boolean(drives.current);

  // Play-in-action: path of the last play (pass arc / run lane / kick)
  const prevYardsToEZ = lastPlay.start?.yardsToEndzone ?? endYardsToEZ;
  const prevFieldYard = isAwayPoss ? (100 - prevYardsToEZ) : prevYardsToEZ;
  const prevX = toSvgX(prevFieldYard);
  const playBlob = `${lastPlay.type?.text || ""} ${lastPlay.text || ""}`.toLowerCase();
  const gain = Number(lastPlay.statYardage ?? (prevYardsToEZ - endYardsToEZ)) || 0;
  const isTimeoutPlay = /timeout/.test(playBlob);
  const isPenaltyPlay = /penalty|pass interference|holding|offsides|false start|encroachment/.test(playBlob);
  const isSack = /sack/.test(playBlob);
  const isTD = !isTimeoutPlay && !isPenaltyPlay
    && (Boolean(lastPlay.scoringPlay) || (/touchdown/.test(playBlob) && !/no touchdown|touchdown.*(overturned|called back|nullified)/.test(playBlob)));
  // A sack or a pass-interference flag mentions a pass but no throw happened.
  const isPass = !isTimeoutPlay && !isPenaltyPlay && !isSack
    && /pass|completion|incomplete|interception/.test(playBlob);
  const isKick = !isTimeoutPlay && !isPenaltyPlay && /punt|field goal|kickoff|extra point/.test(playBlob);
  const isRun = !isPass && !isKick && !isPenaltyPlay && /rush|run|scramble|kneel/.test(playBlob);
  let playActionLabel = "";
  let playActionCls = "info";
  if (isTimeoutPlay) { playActionLabel = "TIMEOUT"; }
  else if (isPenaltyPlay) { playActionLabel = "PENALTY"; playActionCls = "miss"; }
  else if (isTD) { playActionLabel = "TOUCHDOWN"; playActionCls = "goal"; }
  else if (isSack) { playActionLabel = `SACK ${gain}`; playActionCls = "miss"; }
  else if (isPass && /incomplete|interception/.test(playBlob)) { playActionLabel = /interception/.test(playBlob) ? "INTERCEPTED" : "INCOMPLETE"; playActionCls = "miss"; }
  else if (isPass) { playActionLabel = `PASS ${gain >= 0 ? "+" : ""}${gain}`; }
  else if (isRun) { playActionLabel = `RUN ${gain >= 0 ? "+" : ""}${gain}`; }
  else if (isKick) { playActionLabel = /field goal/.test(playBlob) ? "FIELD GOAL" : /punt/.test(playBlob) ? "PUNT" : "KICK"; playActionCls = lastPlay.scoringPlay ? "goal" : "info"; }
  const midPlayX = (prevX + ballX) / 2;
  const arcLift = isKick ? 3 : isPass ? 7 : 17;
  if (!playActionLabel && plays.length) {
    if (/timeout/.test(playBlob)) playActionLabel = "TIMEOUT";
    else if (/penalty/.test(playBlob)) playActionLabel = "PENALTY";
    else if (/end of|two-minute|2 minute/.test(playBlob)) playActionLabel = "";
    else playActionLabel = isCurrent ? "IN PLAY" : "FINAL DRIVE";
  }
  // Throwing trail only for an actual pass (kick arc for kicks).
  // Timeouts/runs/stoppages get no arc — a stray arc from a bogus
  // start spot reads like a touchdown pass that never happened.
  const hasStartSpot = Number.isFinite(lastPlay.start?.yardsToEndzone);
  const showPlayPath = plays.length > 0 && hasStartSpot && (isPass || isKick);
  const playPathSvg = showPlayPath ? `
    <path class="tracker-shot-arc tracker-play-path" d="M ${prevX} 23 Q ${midPlayX} ${arcLift} ${ballX} 23" fill="none" stroke="${isTD ? "#ffd60a" : "#ffffff"}" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="2.4 1.4" />
    <circle cx="${prevX}" cy="23" r="1.5" fill="rgba(255,255,255,0.85)" />
  ` : "";
  let yardNumsSvg = "";
  [10, 20, 30, 40, 50, 40, 30, 20, 10].forEach((n, i) => {
    yardNumsSvg += `<text x="${20 + i * 10}" y="9.5" fill="rgba(255,255,255,0.55)" font-size="3.4" font-weight="700" text-anchor="middle">${n}</text>`;
    yardNumsSvg += `<text x="${20 + i * 10}" y="39.5" fill="rgba(255,255,255,0.55)" font-size="3.4" font-weight="700" text-anchor="middle">${n}</text>`;
  });

  return `
    <div class="field-card">
      <div class="field-header">
        <span class="field-poss">
          <span class="field-poss-dot" style="background:${escapeHtml(possColor)};"></span>
          ${escapeHtml(possTeam.shortDisplayName || possTeam.displayName || possAbbr || "Drive")} ${isCurrent ? "Ball" : "Last Drive"}
          ${playActionLabel ? `<span class="tracker-action-pill ${playActionCls}">${escapeHtml(playActionLabel)}</span>` : ""}
        </span>
        <span class="field-situation">${escapeHtml(situationText)}</span>
      </div>
      <div class="field-svg-wrap">
        <svg viewBox="0 0 120 46" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="4" width="10" height="38" fill="${escapeHtml(awayColor)}" />
          <rect x="110" y="4" width="10" height="38" fill="${escapeHtml(homeColor)}" />
          <text x="5" y="23" fill="rgba(255,255,255,0.85)" font-size="3.6" font-weight="800" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 5 23)">${escapeHtml(awayAbbr)}</text>
          <text x="115" y="23" fill="rgba(255,255,255,0.85)" font-size="3.6" font-weight="800" text-anchor="middle" dominant-baseline="middle" transform="rotate(90 115 23)">${escapeHtml(homeAbbr)}</text>
          ${stripesSvg}
          ${yardNumsSvg}
          <line x1="10" y1="4" x2="10" y2="42" stroke="#ffffff" stroke-width="0.6" />
          <line x1="110" y1="4" x2="110" y2="42" stroke="#ffffff" stroke-width="0.6" />
          ${trailW > 0.5 ? `<rect x="${trailX}" y="18" width="${trailW}" height="10" fill="${escapeHtml(possColor)}" fill-opacity="0.65" rx="1.5" />` : ""}
          ${fdX !== null && isCurrent ? `<line x1="${fdX}" y1="4" x2="${fdX}" y2="42" stroke="#ffd60a" stroke-width="1" />` : ""}
          ${playPathSvg}
          <line x1="${ballX}" y1="4" x2="${ballX}" y2="42" stroke="${escapeHtml(possColor)}" stroke-width="0.9" />
          ${isCurrent ? `<circle class="tracker-pulse" cx="${ballX}" cy="23" r="5" fill="${escapeHtml(possColor)}" fill-opacity="0.45" />` : ""}
          <circle cx="${ballX}" cy="23" r="3.4" fill="#ffffff" stroke="${escapeHtml(possColor)}" stroke-width="1" />
          <ellipse cx="${ballX}" cy="23" rx="2" ry="1.2" fill="#8b4513" />
        </svg>
      </div>
      <div class="field-markers">
        <span>${escapeHtml(awayAbbr)}</span><span>20</span><span>50</span><span>20</span><span>${escapeHtml(homeAbbr)}</span>
      </div>
      ${lastPlay.text ? `
        <div class="last-play-box">
          <div class="last-play-meta">
            <span>Last Play</span>
            <span>${escapeHtml([periodText, clockText].filter(Boolean).join(" · "))}</span>
          </div>
          <div>${escapeHtml(lastPlay.text)}</div>
        </div>
      ` : ""}
      ${driveDesc ? `<div class="drive-summary-line">Drive: ${escapeHtml(driveDesc)}</div>` : ""}
      ${renderWinProbBarHtml(data)}
    </div>
  `;
}

/* ---------- MULTI-SPORT ESPN GAMECAST TRACKERS ---------- */
function getTrackerLabel(leaguePath) {
  if (leaguePath === "football/nfl" || leaguePath === "football/college-football") return "Field";
  if (leaguePath === "basketball/nba" || leaguePath === "basketball/mens-college-basketball") return "Court";
  if (leaguePath.startsWith("baseball/")) return "Diamond";
  if (leaguePath === "hockey/nhl") return "Rink";
  if (leaguePath.startsWith("soccer/")) return "Pitch";
  if (leaguePath.startsWith("cricket/")) return "Overs";
  return "Live";
}

function getHeaderTeams(data) {
  const comps = data.header?.competitions?.[0]?.competitors || [];
  const away = comps.find(c => c.homeAway === "away") || comps[0] || {};
  const home = comps.find(c => c.homeAway === "home") || comps[1] || {};
  return {
    awayId: String(away.team?.id || ""),
    homeId: String(home.team?.id || ""),
    awayAbbr: away.team?.abbreviation || "AWAY",
    homeAbbr: home.team?.abbreviation || "HOME",
    awayName: away.team?.shortDisplayName || away.team?.displayName || away.team?.name || "",
    homeName: home.team?.shortDisplayName || home.team?.displayName || home.team?.name || "",
    awayColor: away.team?.color ? `#${away.team.color}` : "#0a84ff",
    homeColor: home.team?.color ? `#${home.team.color}` : "#ff453a"
  };
}

function renderWinProbBarHtml(data) {
  const wp = data.winprobability;
  if (!Array.isArray(wp) || wp.length === 0) return "";
  const latest = wp[wp.length - 1];
  if (typeof latest?.homeWinPercentage !== "number") return "";
  const t = getHeaderTeams(data);
  const homePct = Math.round(latest.homeWinPercentage * 100);
  const awayPct = Math.max(0, 100 - homePct);
  return `
    <div class="wp-wrap">
      <div class="wp-labels">
        <span>${escapeHtml(t.awayAbbr)} ${awayPct}%</span>
        <span>Win Probability</span>
        <span>${homePct}% ${escapeHtml(t.homeAbbr)}</span>
      </div>
      <div class="wp-track">
        <div class="wp-seg" style="width:${awayPct}%;background:${escapeHtml(t.awayColor)};"></div>
        <div class="wp-seg" style="width:${homePct}%;background:${escapeHtml(t.homeColor)};"></div>
      </div>
    </div>
  `;
}

function renderLastPlayBox(play, fallbackLabel = "Last Play") {
  if (!play?.text && !play?.shortText) return "";
  const period = play.period?.displayValue || (play.period?.number ? `P${play.period.number}` : "");
  const clock = play.clock?.displayValue || play.time?.displayValue || "";
  const score = (play.awayScore !== undefined && play.homeScore !== undefined)
    ? `${play.awayScore}-${play.homeScore}`
    : "";
  const meta = [period, clock, score].filter(Boolean).join(" · ");
  return `
    <div class="last-play-box">
      <div class="last-play-meta">
        <span>${escapeHtml(fallbackLabel)}</span>
        <span>${escapeHtml(meta)}</span>
      </div>
      <div>${escapeHtml(play.text || play.shortText)}</div>
    </div>
  `;
}

/* NBA / CBB: ESPN GameCast Full-Court Live Tracker */
function renderCourtHtml(data) {
  const plays = data.plays || [];
  if (plays.length === 0) {
    return `<div class="empty" style="padding:16px 0;">Live court tracker will appear once the game tips off.</div>`;
  }
  const t = getHeaderTeams(data);
  const lastPlay = plays[plays.length - 1];
  const validCoord = (c) => c && typeof c.x === "number" && typeof c.y === "number" && Math.abs(c.x) < 1000 && Math.abs(c.y) < 1000;

  const mapCourtPoint = (coord, isAway) => {
    const distFromRim = Math.min(47, Math.max(0, Math.abs(coord.y)));
    const lat = Math.min(50, Math.max(0, coord.x));
    if (isAway) {
      return {
        x: Math.max(60, Math.min(114, 111 - (distFromRim / 47) * 51)),
        y: Math.max(5, Math.min(59, 4 + (lat / 50) * 56))
      };
    }
    return {
      x: Math.max(6, Math.min(60, 9 + (distFromRim / 47) * 51)),
      y: Math.max(5, Math.min(59, 60 - (lat / 50) * 56))
    };
  };

  const recentShots = plays.filter(p => p.shootingPlay && validCoord(p.coordinate)).slice(-10);
  const lastIsAway = String(lastPlay?.team?.id || "") === t.awayId;
  const possAbbr = lastIsAway ? t.awayAbbr : t.homeAbbr;
  const possColor = lastIsAway ? t.awayColor : t.homeColor;

  const lpText = `${lastPlay?.type?.text || ""} ${lastPlay?.text || ""}`.toLowerCase();
  let actionLabel = "LIVE";
  let actionCls = "info";
  if (lastPlay?.scoringPlay) {
    actionLabel = Number(lastPlay.scoreValue) === 3 ? "3-PT MAKE" : (lpText.includes("free throw") ? "FT MAKE" : "MAKE");
    actionCls = "make";
  } else if (lastPlay?.shootingPlay) {
    actionLabel = "MISS";
    actionCls = "miss";
  } else if (lpText.includes("rebound")) {
    actionLabel = "REBOUND";
  } else if (lpText.includes("turnover") || lpText.includes("steal")) {
    actionLabel = "TURNOVER";
  } else if (lpText.includes("foul")) {
    actionLabel = "FOUL";
  } else if (lpText.includes("timeout")) {
    actionLabel = "TIMEOUT";
  }

  const historyDotsSvg = recentShots.map(p => {
    if (p === lastPlay) return "";
    const isAway = String(p.team?.id || "") === t.awayId;
    const color = isAway ? t.awayColor : t.homeColor;
    const pt = mapCourtPoint(p.coordinate, isAway);
    return p.scoringPlay
      ? `<circle cx="${pt.x}" cy="${pt.y}" r="1.8" fill="${escapeHtml(color)}" fill-opacity="0.45" />`
      : `<circle cx="${pt.x}" cy="${pt.y}" r="1.6" fill="none" stroke="${escapeHtml(color)}" stroke-opacity="0.4" stroke-width="0.7" />`;
  }).join("");

  let activeSvg = "";
  // Only the last play can draw a shot arc. Falling back to the most recent
  // shot made a timeout/foul look like a shot had just gone up.
  const activePlayWithCoord = validCoord(lastPlay?.coordinate) ? lastPlay : null;

  if (activePlayWithCoord && validCoord(activePlayWithCoord.coordinate)) {
    const isAway = String(activePlayWithCoord.team?.id || "") === t.awayId;
    const color = isAway ? t.awayColor : t.homeColor;
    const pt = mapCourtPoint(activePlayWithCoord.coordinate, isAway);
    const hoopX = isAway ? 111 : 9;
    const hoopY = 32;

    if (activePlayWithCoord.shootingPlay) {
      const midX = (pt.x + hoopX) / 2;
      const midY = Math.min(pt.y, hoopY) - 10;
      const made = Boolean(activePlayWithCoord.scoringPlay);
      const outcomeColor = made ? "#30d158" : "#ff453a";
      activeSvg = `
        <path class="tracker-shot-arc" d="M ${pt.x} ${pt.y} Q ${midX} ${midY} ${hoopX} ${hoopY}" fill="none" stroke="${outcomeColor}" stroke-width="1.3" stroke-linecap="round" />
        <circle class="tracker-pulse" cx="${pt.x}" cy="${pt.y}" r="4.4" fill="${escapeHtml(color)}" fill-opacity="0.32" />
        <circle cx="${pt.x}" cy="${pt.y}" r="2.7" fill="${escapeHtml(color)}" stroke="#ffffff" stroke-width="0.8" />
        ${made
          ? `<circle class="tracker-pulse" cx="${hoopX}" cy="${hoopY}" r="4.2" fill="none" stroke="#30d158" stroke-width="1.3" />`
          : `<g stroke="#ff453a" stroke-width="1.2" stroke-linecap="round"><line x1="${hoopX - 2.3}" y1="${hoopY - 2.3}" x2="${hoopX + 2.3}" y2="${hoopY + 2.3}" /><line x1="${hoopX + 2.3}" y1="${hoopY - 2.3}" x2="${hoopX - 2.3}" y2="${hoopY + 2.3}" /></g>`
        }
      `;
    } else {
      activeSvg = `
        <circle class="tracker-pulse" cx="${pt.x}" cy="${pt.y}" r="4.6" fill="${escapeHtml(color)}" fill-opacity="0.35" />
        <circle cx="${pt.x}" cy="${pt.y}" r="2.8" fill="#ff7a00" stroke="#ffffff" stroke-width="0.8" />
      `;
    }
  } else {
    const bx = lastIsAway ? 86 : 34;
    activeSvg = `
      <circle class="tracker-pulse" cx="${bx}" cy="32" r="5" fill="${escapeHtml(possColor)}" fill-opacity="0.35" />
      <circle cx="${bx}" cy="32" r="2.8" fill="#ff7a00" stroke="#ffffff" stroke-width="0.8" />
    `;
  }

  const statusText = data.header?.competitions?.[0]?.status?.type?.shortDetail || "";

  return `
    <div class="field-card">
      <div class="field-header">
        <span class="field-poss">
          <span class="field-poss-dot" style="background:${escapeHtml(possColor)};"></span>
          ${escapeHtml(possAbbr)} Ball
          <span class="tracker-action-pill ${actionCls}">${escapeHtml(actionLabel)}</span>
        </span>
        <span class="field-situation">${escapeHtml(statusText)}</span>
      </div>
      <div class="field-svg-wrap">
        <svg viewBox="0 0 120 64" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="120" height="64" rx="4" fill="#c7975c" />
          <rect x="${lastIsAway ? 60 : 3}" y="3" width="57" height="58" fill="${escapeHtml(possColor)}" fill-opacity="0.14" />
          <rect x="3" y="3" width="114" height="58" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="0.8" />
          <line x1="60" y1="3" x2="60" y2="61" stroke="rgba(255,255,255,0.85)" stroke-width="0.7" />
          <circle cx="60" cy="32" r="8" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="0.7" />
          <rect x="3" y="21" width="19" height="22" fill="${escapeHtml(t.awayColor)}" fill-opacity="0.55" stroke="rgba(255,255,255,0.85)" stroke-width="0.7" />
          <circle cx="22" cy="32" r="7" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="0.65" />
          <path d="M 3 8 L 12 8 A 24 24 0 0 1 12 56 L 3 56" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="0.75" />
          <line x1="6.5" y1="28" x2="6.5" y2="36" stroke="#ffffff" stroke-width="1" />
          <circle cx="9" cy="32" r="1.5" fill="none" stroke="#ff5700" stroke-width="0.8" />
          <rect x="98" y="21" width="19" height="22" fill="${escapeHtml(t.homeColor)}" fill-opacity="0.55" stroke="rgba(255,255,255,0.85)" stroke-width="0.7" />
          <circle cx="98" cy="32" r="7" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="0.65" />
          <path d="M 117 8 L 108 8 A 24 24 0 0 0 108 56 L 117 56" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="0.75" />
          <line x1="113.5" y1="28" x2="113.5" y2="36" stroke="#ffffff" stroke-width="1" />
          <circle cx="111" cy="32" r="1.5" fill="none" stroke="#ff5700" stroke-width="0.8" />
          <text x="12.5" y="33.5" fill="rgba(255,255,255,0.85)" font-size="4.2" font-weight="800" text-anchor="middle">${escapeHtml(t.awayAbbr)}</text>
          <text x="107.5" y="33.5" fill="rgba(255,255,255,0.85)" font-size="4.2" font-weight="800" text-anchor="middle">${escapeHtml(t.homeAbbr)}</text>
          ${historyDotsSvg}
          ${activeSvg}
        </svg>
      </div>
      <div class="tracker-legend">
        <span><svg width="10" height="10"><circle cx="5" cy="5" r="4" fill="${escapeHtml(t.awayColor)}" /></svg> ${escapeHtml(t.awayAbbr)} →</span>
        <span><svg width="10" height="10"><circle cx="5" cy="5" r="4" fill="${escapeHtml(t.homeColor)}" /></svg> ← ${escapeHtml(t.homeAbbr)}</span>
        <span>● Make</span>
        <span>✕ Miss</span>
      </div>
      ${renderLastPlayBox(lastPlay)}
      ${renderWinProbBarHtml(data)}
    </div>
  `;
}

/* MLB: ESPN GameCast Diamond + Live Strike Zone & Pitch Sequence */
function renderDiamondHtml(data) {
  const plays = data.plays || [];
  const sit = data.situation || data.header?.competitions?.[0]?.situation || null;
  if (!sit && plays.length === 0) {
    return `<div class="empty" style="padding:16px 0;">Diamond & pitch tracker will appear once the game begins.</div>`;
  }
  const lastPlay = plays[plays.length - 1] || null;
  const balls = Number(sit?.balls ?? lastPlay?.resultCount?.balls ?? 0);
  const strikes = Number(sit?.strikes ?? lastPlay?.resultCount?.strikes ?? 0);
  const outs = Number(sit?.outs ?? lastPlay?.outs ?? 0);
  const on1 = Boolean(sit?.onFirst);
  const on2 = Boolean(sit?.onSecond);
  const on3 = Boolean(sit?.onThird);
  const batter = sit?.batter?.athlete?.shortName || sit?.batter?.athlete?.displayName || "";
  const pitcher = sit?.pitcher?.athlete?.shortName || sit?.pitcher?.athlete?.displayName || "";
  const statusText = data.header?.competitions?.[0]?.status?.type?.shortDetail || "";

  const activeAtBatId = lastPlay?.atBatId;
  const abPitches = (activeAtBatId
    ? plays.filter(p => p.atBatId === activeAtBatId)
    : plays.slice(-6)
  ).filter(p => p.pitchType || p.pitchCoordinate || /ball|strike|foul|hit|out|single|double|triple|home run|walk/i.test(p.type?.text || p.text || "")).slice(-9);

  const classifyPitch = (p) => {
    const txt = `${p.type?.text || ""} ${p.text || ""}`.toLowerCase();
    if (txt.includes("ball") && !txt.includes("foul") && !txt.includes("in play")) return { cls: "ball", fill: "#30d158" };
    if (txt.includes("strike") || txt.includes("foul")) return { cls: "strike", fill: "#ff453a" };
    return { cls: "inplay", fill: "#0a84ff" };
  };

  const szDotsSvg = abPitches.map((p, idx) => {
    const info = classifyPitch(p);
    const isLast = idx === abPitches.length - 1;
    let px = 40;
    let py = 42;
    if (p.pitchCoordinate && typeof p.pitchCoordinate.x === "number" && typeof p.pitchCoordinate.y === "number") {
      px = Math.max(8, Math.min(72, (p.pitchCoordinate.x / 255) * 80));
      py = Math.max(8, Math.min(78, (p.pitchCoordinate.y / 255) * 84));
    } else {
      const offsets = [[40, 42], [28, 30], [52, 34], [32, 54], [50, 52], [14, 38], [66, 44], [40, 24], [40, 60]];
      [px, py] = offsets[idx % offsets.length];
    }
    return `
      ${isLast ? `<circle class="tracker-pulse" cx="${px}" cy="${py}" r="7.5" fill="${info.fill}" fill-opacity="0.3" />` : ""}
      <circle cx="${px}" cy="${py}" r="5.2" fill="${info.fill}" stroke="#ffffff" stroke-width="${isLast ? 1.1 : 0.6}" />
      <text x="${px}" y="${py + 1.9}" fill="${info.cls === "ball" ? "#000000" : "#ffffff"}" font-size="5.4" font-weight="800" text-anchor="middle">${idx + 1}</text>
    `;
  }).join("");

  let hitPathSvg = "";
  if (lastPlay?.coordinate && typeof lastPlay.coordinate.x === "number" && typeof lastPlay.coordinate.y === "number" && Math.abs(lastPlay.coordinate.x) < 300) {
    const hx = Math.max(10, Math.min(110, (lastPlay.coordinate.x / 250) * 120));
    const hy = Math.max(8, Math.min(82, (lastPlay.coordinate.y / 250) * 96));
    hitPathSvg = `
      <line class="tracker-shot-arc" x1="60" y1="82" x2="${hx}" y2="${hy}" stroke="#ffd60a" stroke-width="1.4" />
      <circle class="tracker-pulse" cx="${hx}" cy="${hy}" r="4.5" fill="#ffd60a" fill-opacity="0.35" />
      <circle cx="${hx}" cy="${hy}" r="2.4" fill="#ffffff" stroke="#ff453a" stroke-width="0.9" />
    `;
  }

  const makeDots = (count, max, cls) => Array.from({ length: max }, (_, i) =>
    `<span class="bso-dot ${i < count ? cls : ""}"></span>`
  ).join("");

  const pitchChipsHtml = abPitches.length > 0
    ? `<div class="mlb-pitch-list">${abPitches.map((p, idx) => {
        const info = classifyPitch(p);
        const typeStr = p.pitchType?.abbreviation || p.pitchType?.text || (p.type?.text || "Pitch").slice(0, 10);
        const mph = p.pitchVelocity ? ` ${Math.round(p.pitchVelocity)}mph` : "";
        return `<span class="mlb-pitch-chip"><span class="mlb-pitch-num ${info.cls}">${idx + 1}</span>${escapeHtml(typeStr + mph)}</span>`;
      }).join("")}</div>`
    : "";

  return `
    <div class="field-card">
      <div class="field-header">
        <span class="field-poss">⚾ Live GameCast</span>
        <span class="field-situation">${escapeHtml(statusText)}</span>
      </div>
      ${(batter || pitcher) ? `
        <div class="mlb-matchup">
          ${batter ? `<span><strong>AB</strong>${escapeHtml(batter)}</span>` : ""}
          ${pitcher ? `<span><strong>P</strong>${escapeHtml(pitcher)}</span>` : ""}
        </div>
      ` : ""}
      <div class="mlb-gamecast-grid">
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div class="field-svg-wrap" style="margin:0;">
            <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="120" height="96" rx="8" fill="#1e5631" />
              <path d="M 60 88 L 12 40 A 68 68 0 0 1 108 40 Z" fill="#276e3f" />
              <polygon points="60,82 94,48 60,18 26,48" fill="#9c734b" opacity="0.88" />
              <polygon points="60,72 82,50 60,30 38,50" fill="#276e3f" />
              <circle cx="60" cy="52" r="4" fill="#b0855b" />
              <rect x="55" y="15" width="10" height="10" transform="rotate(45 60 20)" fill="${on2 ? "#ffd60a" : "#ffffff"}" fill-opacity="${on2 ? "1" : "0.35"}" stroke="#ffffff" stroke-width="1" />
              <rect x="87" y="45" width="10" height="10" transform="rotate(45 92 50)" fill="${on1 ? "#ffd60a" : "#ffffff"}" fill-opacity="${on1 ? "1" : "0.35"}" stroke="#ffffff" stroke-width="1" />
              <rect x="23" y="45" width="10" height="10" transform="rotate(45 28 50)" fill="${on3 ? "#ffd60a" : "#ffffff"}" fill-opacity="${on3 ? "1" : "0.35"}" stroke="#ffffff" stroke-width="1" />
              <polygon points="56,79 64,79 64,83 60,86 56,83" fill="#ffffff" />
              ${hitPathSvg}
            </svg>
          </div>
          <div class="mlb-count-box" style="padding:8px 10px;">
            <div class="bso-row"><span class="bso-lbl">B</span><div class="bso-dots">${makeDots(balls, 3, "ball")}</div></div>
            <div class="bso-row"><span class="bso-lbl">S</span><div class="bso-dots">${makeDots(strikes, 2, "strike")}</div></div>
            <div class="bso-row"><span class="bso-lbl">O</span><div class="bso-dots">${makeDots(outs, 2, "out")}</div></div>
          </div>
        </div>
        <div class="mlb-sz-box">
          <div class="mlb-sz-title"><span>Strike Zone</span><span>${abPitches.length} P</span></div>
          <svg viewBox="0 0 80 92" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="76" height="88" rx="6" fill="#111113" />
            <rect x="20" y="18" width="40" height="48" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.65)" stroke-width="1" />
            <line x1="33.3" y1="18" x2="33.3" y2="66" stroke="rgba(255,255,255,0.22)" stroke-width="0.6" />
            <line x1="46.6" y1="18" x2="46.6" y2="66" stroke="rgba(255,255,255,0.22)" stroke-width="0.6" />
            <line x1="20" y1="34" x2="60" y2="34" stroke="rgba(255,255,255,0.22)" stroke-width="0.6" />
            <line x1="20" y1="50" x2="60" y2="50" stroke="rgba(255,255,255,0.22)" stroke-width="0.6" />
            <polygon points="28,78 52,78 52,82 40,87 28,82" fill="rgba(255,255,255,0.8)" />
            ${szDotsSvg}
          </svg>
        </div>
      </div>
      ${pitchChipsHtml}
      ${renderLastPlayBox(lastPlay)}
      ${renderWinProbBarHtml(data)}
    </div>
  `;
}

/* NHL: ESPN GameCast Live Ice Rink (Zone, Puck Location & Shot Trajectory) */
function renderRinkHtml(data) {
  const plays = data.plays || [];
  if (plays.length === 0) {
    return `<div class="empty" style="padding:16px 0;">Live ice rink tracker will appear once the puck drops.</div>`;
  }
  const t = getHeaderTeams(data);
  const lastPlay = plays[plays.length - 1];
  const validCoord = (c) => c && typeof c.x === "number" && typeof c.y === "number" && Math.abs(c.x) <= 105 && Math.abs(c.y) <= 50;

  const mapIce = (c) => ({
    x: Math.max(5, Math.min(115, ((c.x + 100) / 200) * 120)),
    y: Math.max(5, Math.min(51, ((42.5 - c.y) / 85) * 56))
  });

  const activePlay = validCoord(lastPlay?.coordinate)
    ? lastPlay
    : [...plays].reverse().find(p => validCoord(p.coordinate)) || lastPlay;

  const activeIsAway = String(activePlay?.team?.id || "") === t.awayId;
  const activeColor = activeIsAway ? t.awayColor : t.homeColor;
  const activeAbbr = activeIsAway ? t.awayAbbr : t.homeAbbr;
  // Label and shot line describe the LAST play only. activePlay may be an
  // older play kept just for puck position; using it here made a stoppage
  // after a shot still read as that shot (or a goal).
  const apText = `${lastPlay?.type?.text || ""} ${lastPlay?.text || ""}`.toLowerCase();

  let actionLabel = "IN PLAY";
  let actionCls = "info";
  const isGoal = Boolean(lastPlay?.scoringPlay)
    || (/\bgoal\b/.test(apText) && !/shot on goal|no goal|goal.*(disallowed|waved off|overturned)/.test(apText));
  const isShot = (isGoal || /shot|save/.test(apText)) && activePlay === lastPlay;
  if (/timeout|stoppage/.test(apText)) { actionLabel = "STOPPAGE"; }
  else if (isGoal) { actionLabel = "GOAL!"; actionCls = "goal"; }
  else if (apText.includes("missed") || apText.includes("blocked")) { actionLabel = "BLOCK / MISS"; actionCls = "miss"; }
  else if (isShot) { actionLabel = "SHOT ON GOAL"; actionCls = "info"; }
  else if (apText.includes("faceoff")) { actionLabel = "FACEOFF"; }
  else if (/\bhit\b/.test(apText)) { actionLabel = "HIT"; }
  else if (apText.includes("penalty")) { actionLabel = "PENALTY"; actionCls = "miss"; }

  const priorShotsSvg = plays
    .filter(p => p !== activePlay && (p.scoringPlay || /shot|goal|save/i.test(p.type?.text || "")) && validCoord(p.coordinate))
    .slice(-10)
    .map(p => {
      const pt = mapIce(p.coordinate);
      const col = String(p.team?.id || "") === t.awayId ? t.awayColor : t.homeColor;
      return p.scoringPlay
        ? `<circle cx="${pt.x}" cy="${pt.y}" r="2.6" fill="${escapeHtml(col)}" fill-opacity="0.7" stroke="#ffd60a" stroke-width="0.9" />`
        : `<circle cx="${pt.x}" cy="${pt.y}" r="1.7" fill="${escapeHtml(col)}" fill-opacity="0.38" />`;
    }).join("");

  let zoneGlowSvg = "";
  let activePuckSvg = "";
  if (validCoord(activePlay?.coordinate)) {
    const pt = mapIce(activePlay.coordinate);
    const zoneX = pt.x < 42 ? 2 : (pt.x > 78 ? 78 : 42);
    const zoneW = pt.x < 42 ? 40 : (pt.x > 78 ? 40 : 36);
    zoneGlowSvg = `<rect x="${zoneX}" y="2" width="${zoneW}" height="52" rx="8" fill="${escapeHtml(activeColor)}" fill-opacity="0.14" />`;

    let shotLineSvg = "";
    if (isShot) {
      const targetNetX = activePlay.coordinate.x < 0 ? 11 : 109;
      const targetNetY = 28;
      const lineCol = isGoal ? "#30d158" : activeColor;
      shotLineSvg = `
        <line class="tracker-shot-arc" x1="${pt.x}" y1="${pt.y}" x2="${targetNetX}" y2="${targetNetY}" stroke="${escapeHtml(lineCol)}" stroke-width="1.4" stroke-linecap="round" />
        ${isGoal ? `<circle class="tracker-pulse" cx="${targetNetX}" cy="${targetNetY}" r="5.2" fill="none" stroke="#ffd60a" stroke-width="1.5" />` : ""}
      `;
    }

    activePuckSvg = `
      ${shotLineSvg}
      <circle class="tracker-pulse" cx="${pt.x}" cy="${pt.y}" r="5" fill="${escapeHtml(activeColor)}" fill-opacity="0.38" />
      <circle cx="${pt.x}" cy="${pt.y}" r="2.6" fill="#111113" stroke="${isGoal ? "#ffd60a" : "#ffffff"}" stroke-width="1.1" />
    `;
  }

  const statusText = data.header?.competitions?.[0]?.status?.type?.shortDetail || "";

  return `
    <div class="field-card">
      <div class="field-header">
        <span class="field-poss">
          <span class="field-poss-dot" style="background:${escapeHtml(activeColor)};"></span>
          ${escapeHtml(activeAbbr)}
          <span class="tracker-action-pill ${actionCls}">${escapeHtml(actionLabel)}</span>
        </span>
        <span class="field-situation">${escapeHtml(statusText)}</span>
      </div>
      <div class="field-svg-wrap">
        <svg viewBox="0 0 120 56" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="1" width="118" height="54" rx="14" fill="#d9ecfa" stroke="#ffffff" stroke-width="1.2" />
          ${zoneGlowSvg}
          <line x1="11" y1="2" x2="11" y2="54" stroke="#cc2936" stroke-width="0.7" opacity="0.7" />
          <line x1="109" y1="2" x2="109" y2="54" stroke="#cc2936" stroke-width="0.7" opacity="0.7" />
          <line x1="42" y1="1.5" x2="42" y2="54.5" stroke="#1d4ed8" stroke-width="1.3" opacity="0.75" />
          <line x1="78" y1="1.5" x2="78" y2="54.5" stroke="#1d4ed8" stroke-width="1.3" opacity="0.75" />
          <line x1="60" y1="1.5" x2="60" y2="54.5" stroke="#cc2936" stroke-width="1.3" opacity="0.8" />
          <circle cx="60" cy="28" r="8" fill="none" stroke="#1d4ed8" stroke-width="0.7" opacity="0.65" />
          <circle cx="24" cy="15" r="6.5" fill="none" stroke="#cc2936" stroke-width="0.6" opacity="0.55" />
          <circle cx="24" cy="41" r="6.5" fill="none" stroke="#cc2936" stroke-width="0.6" opacity="0.55" />
          <circle cx="96" cy="15" r="6.5" fill="none" stroke="#cc2936" stroke-width="0.6" opacity="0.55" />
          <circle cx="96" cy="41" r="6.5" fill="none" stroke="#cc2936" stroke-width="0.6" opacity="0.55" />
          <path d="M 11 23 A 5 5 0 0 1 11 33" fill="#60a5fa" fill-opacity="0.45" stroke="#cc2936" stroke-width="0.6" />
          <path d="M 109 23 A 5 5 0 0 0 109 33" fill="#60a5fa" fill-opacity="0.45" stroke="#cc2936" stroke-width="0.6" />
          <text x="6.5" y="28" fill="#1c1c1e" fill-opacity="0.55" font-size="3.4" font-weight="800" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 6.5 28)">${escapeHtml(t.awayAbbr)}</text>
          <text x="113.5" y="28" fill="#1c1c1e" fill-opacity="0.55" font-size="3.4" font-weight="800" text-anchor="middle" dominant-baseline="middle" transform="rotate(90 113.5 28)">${escapeHtml(t.homeAbbr)}</text>
          ${priorShotsSvg}
          ${activePuckSvg}
        </svg>
      </div>
      <div class="tracker-legend">
        <span><svg width="10" height="10"><circle cx="5" cy="5" r="4" fill="${escapeHtml(t.awayColor)}" /></svg> ${escapeHtml(t.awayAbbr)}</span>
        <span><svg width="10" height="10"><circle cx="5" cy="5" r="4" fill="${escapeHtml(t.homeColor)}" /></svg> ${escapeHtml(t.homeAbbr)}</span>
        <span>⚫ Puck</span>
        <span>🟡 Goal</span>
      </div>
      ${renderLastPlayBox(lastPlay)}
    </div>
  `;
}

/* EPL / UCL: Chronological Soccer Commentary & Key Events Merger */
function parseSoccerClock(rawDisplay, numericVal = null) {
  const str = String(rawDisplay || "").trim();
  const upper = str.toUpperCase();
  if (upper === "HT" || upper.includes("HALF")) {
    return { baseMin: 45, addedMin: 50, sortMin: 45.5, display: str || "HT" };
  }
  if (upper === "FT" || upper.includes("FULL")) {
    return { baseMin: 95, addedMin: 99, sortMin: 120, display: str || "FT" };
  }
  const m = str.match(/(\d+)(?:'?\s*\+\s*(\d+))?/);
  if (m) {
    const baseMin = Number(m[1]);
    const addedMin = Number(m[2] || 0);
    return {
      baseMin,
      addedMin,
      sortMin: baseMin + (addedMin * 0.01),
      display: str
    };
  }
  if (typeof numericVal === "number" && !Number.isNaN(numericVal)) {
    const mins = numericVal > 180 ? Math.floor(numericVal / 60) : numericVal;
    return { baseMin: mins, addedMin: 0, sortMin: mins, display: `${mins}'` };
  }
  return { baseMin: null, addedMin: 0, sortMin: -1, display: str };
}

function getSoccerFeedItems(data) {
  const keyEvents = Array.isArray(data?.keyEvents) ? data.keyEvents : [];
  const commentary = Array.isArray(data?.commentary) ? data.commentary : [];

  const merged = [];
  const seenIds = new Set();
  const seenTextKeys = new Set();

  const normalizeItem = (ev, isKeyEvent, seq) => {
    const play = ev?.play || {};
    const clockDisplay = ev?.clock?.displayValue
      || ev?.time?.displayValue
      || play?.clock?.displayValue
      || "";
    const clockVal = ev?.clock?.value ?? ev?.time?.value ?? play?.clock?.value ?? null;
    const parsed = parseSoccerClock(clockDisplay, clockVal);

    const text = (ev?.text || play?.text || ev?.shortText || play?.shortText || "").trim();
    const shortText = (ev?.shortText || play?.shortText || text).trim();
    const typeObj = ev?.type || play?.type || {};
    const teamObj = ev?.team || play?.team || null;
    const id = String(ev?.id || play?.id || "");
    const scoringPlay = Boolean(ev?.scoringPlay || play?.scoringPlay);

    if (!text && !typeObj?.text) return null;

    return {
      id,
      text: text || typeObj.text || "",
      shortText: shortText || text || typeObj.text || "",
      type: typeObj,
      team: teamObj,
      scoringPlay,
      clock: { displayValue: parsed.display, value: clockVal },
      time: { displayValue: parsed.display, value: clockVal },
      period: ev?.period || play?.period || null,
      awayScore: ev?.awayScore ?? play?.awayScore,
      homeScore: ev?.homeScore ?? play?.homeScore,
      __isKeyEvent: isKeyEvent,
      __baseMin: parsed.baseMin,
      __sortMin: parsed.sortMin,
      __seq: Number(ev?.sequence ?? seq)
    };
  };

  keyEvents.forEach((ev, idx) => {
    const item = normalizeItem(ev, true, idx);
    if (!item) return;
    const textKey = `${item.__baseMin ?? ""}|${item.text.toLowerCase().slice(0, 48)}`;
    if (item.id) seenIds.add(item.id);
    seenTextKeys.add(textKey);
    merged.push(item);
  });

  commentary.forEach((ev, idx) => {
    const item = normalizeItem(ev, false, 10000 + idx);
    if (!item) return;
    if (item.id && seenIds.has(item.id)) return;
    const textKey = `${item.__baseMin ?? ""}|${item.text.toLowerCase().slice(0, 48)}`;
    if (seenTextKeys.has(textKey)) return;
    if (item.id) seenIds.add(item.id);
    seenTextKeys.add(textKey);
    merged.push(item);
  });

  merged.sort((a, b) => {
    if (a.__sortMin !== b.__sortMin) return a.__sortMin - b.__sortMin;
    if (a.__isKeyEvent !== b.__isKeyEvent) return a.__isKeyEvent ? 1 : -1;
    return a.__seq - b.__seq;
  });

  return merged;
}

/* EPL / UCL: Upgraded Live Soccer Pitch, Action Zones, Progress Timeline & Boxscore HUD */
function renderSoccerPitchHtml(data) {
  const feed = getSoccerFeedItems(data);
  const keyEvents = Array.isArray(data?.keyEvents) ? data.keyEvents : [];
  const latest = feed.length ? feed[feed.length - 1] : null;
  const headerComp = data.header?.competitions?.[0];
  const statusObj = headerComp?.status?.type || {};
  const state = statusObj.state || "";
  const isLive = state === "in";
  const isFinal = state === "post";
  const statusText = statusObj.shortDetail || statusObj.detail || "";
  const t = getHeaderTeams(data);

  const inferIsAway = (ev) => {
    if (!ev) return null;
    const tid = String(ev.team?.id || "");
    if (tid && tid === t.awayId) return true;
    if (tid && tid === t.homeId) return false;
    const blob = `${ev.team?.displayName || ""} ${ev.text || ""}`.toLowerCase();
    const awayNeedle = (t.awayName || "").toLowerCase();
    const homeNeedle = (t.homeName || "").toLowerCase();
    const awayHit = awayNeedle.length >= 3 && blob.includes(awayNeedle);
    const homeHit = homeNeedle.length >= 3 && blob.includes(homeNeedle);
    if (awayHit && !homeHit) return true;
    if (homeHit && !awayHit) return false;
    return null;
  };

  // Latest event only: falling back to an earlier goal/shot kept a GOAL!
  // arc on screen through substitutions and other stoppages.
  const actionEvent = latest;
  const latestBlob = `${actionEvent?.type?.text || ""} ${actionEvent?.text || ""}`.toLowerCase();
  const activeIsAway = inferIsAway(actionEvent || latest);
  const activeColor = activeIsAway === true
    ? t.awayColor
    : (activeIsAway === false ? t.homeColor : "#30d158");
  const activeAbbr = activeIsAway === true
    ? t.awayAbbr
    : (activeIsAway === false ? t.homeAbbr : "");

  let actionLabel = isLive ? "IN PLAY" : (isFinal ? "FULL TIME" : "PRE-MATCH");
  let actionCls = "info";
  let actionZoneSvg = "";

  if (actionEvent) {
    const attacksRight = activeIsAway !== false;
    const targetGoalX = attacksRight ? 115.5 : 4.5;
    const boxX = attacksRight ? 102 : 4;
    const thirdX = attacksRight ? 82 : 4;

    const isGoalKick = /goal kick/.test(latestBlob);
    const isGoal = !isGoalKick && (Boolean(actionEvent.scoringPlay)
      || (/\b(goal!?|penalty\s*-\s*scored|own goal)\b/.test(latestBlob)
        && !/no goal|goal.*(disallowed|chalked off|ruled out)/.test(latestBlob)));
    const isSave = !isGoal && /\b(attempt saved|saved by|great save|goalkeeper saves|\bsave\b)\b/.test(latestBlob);
    const isCorner = /\bcorner\b/.test(latestBlob);
    const isFreeKick = /\b(free kick|penalty)\b/.test(latestBlob) && !/penalty.*(awarded|missed|saved)/.test(latestBlob);
    const isFoul = !isFreeKick && /\bfoul\b/.test(latestBlob);
    const isShot = !isGoal && !isSave && /\b(attempt|shot|header|misses|blocked|crossbar|post|wide|high)\b/.test(latestBlob);
    const isRed = /\bred card\b/.test(latestBlob);
    const isYellow = /\byellow card\b/.test(latestBlob);
    const isSub = /\bsubstitution\b/.test(latestBlob);

    if (isGoalKick) {
      actionLabel = "GOAL KICK";
      actionCls = "info";
      const gkX = attacksRight ? 10 : 110;
      actionZoneSvg = `
        <circle class="tracker-pulse" cx="${gkX}" cy="25" r="4.6" fill="${escapeHtml(activeColor)}" fill-opacity="0.36" />
        <circle cx="${gkX}" cy="25" r="2.3" fill="#ffffff" stroke="${escapeHtml(activeColor)}" stroke-width="0.8" />
      `;
    } else if (isGoal) {
      actionLabel = "GOAL!";
      actionCls = "goal";
      const shotX = attacksRight ? 96 : 24;
      const shotY = 22;
      actionZoneSvg = `
        <rect x="${boxX}" y="13" width="14" height="24" fill="${escapeHtml(activeColor)}" fill-opacity="0.34" />
        <path class="tracker-shot-arc" d="M ${shotX} ${shotY} Q ${(shotX + targetGoalX) / 2} 17 ${targetGoalX} 25" fill="none" stroke="#ffd60a" stroke-width="1.5" stroke-linecap="round" />
        <circle class="tracker-pulse" cx="${targetGoalX}" cy="25" r="6" fill="#ffd60a" fill-opacity="0.45" />
        <circle cx="${targetGoalX}" cy="25" r="2.8" fill="#ffffff" stroke="#ffd60a" stroke-width="1.1" />
      `;
    } else if (isSave) {
      actionLabel = "SAVE";
      actionCls = "info";
      const shotX = attacksRight ? 94 : 26;
      const saveX = attacksRight ? 112 : 8;
      actionZoneSvg = `
        <rect x="${boxX}" y="13" width="14" height="24" fill="${escapeHtml(activeColor)}" fill-opacity="0.26" />
        <path class="tracker-shot-arc" d="M ${shotX} 28 Q ${(shotX + saveX) / 2} 22 ${saveX} 25" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" />
        <circle class="tracker-pulse" cx="${saveX}" cy="25" r="5" fill="#64d2ff" fill-opacity="0.45" />
        <circle cx="${saveX}" cy="25" r="2.4" fill="#64d2ff" stroke="#ffffff" stroke-width="0.9" />
      `;
    } else if (isShot) {
      actionLabel = "SHOT";
      actionCls = latestBlob.includes("missed") || latestBlob.includes("blocked") ? "miss" : "info";
      const shotX = attacksRight ? 92 : 28;
      const shotY = 20;
      actionZoneSvg = `
        <rect x="${thirdX}" y="4" width="34" height="42" fill="${escapeHtml(activeColor)}" fill-opacity="0.18" />
        <line class="tracker-shot-arc" x1="${shotX}" y1="${shotY}" x2="${targetGoalX}" y2="23" stroke="${escapeHtml(activeColor)}" stroke-width="1.3" stroke-dasharray="2 1.2" />
        <circle class="tracker-pulse" cx="${shotX}" cy="${shotY}" r="4.8" fill="${escapeHtml(activeColor)}" fill-opacity="0.4" />
        <circle cx="${shotX}" cy="${shotY}" r="2.5" fill="#ffffff" stroke="${escapeHtml(activeColor)}" stroke-width="0.9" />
      `;
    } else if (isCorner) {
      actionLabel = "CORNER";
      actionCls = "info";
      const cx = attacksRight ? 115 : 5;
      const cy = 5;
      const destX = attacksRight ? 105 : 15;
      actionZoneSvg = `
        <rect x="${boxX}" y="13" width="14" height="24" fill="${escapeHtml(activeColor)}" fill-opacity="0.24" />
        <path class="tracker-shot-arc" d="M ${cx} ${cy} Q ${attacksRight ? 112 : 8} 15 ${destX} 25" fill="none" stroke="#ffd60a" stroke-width="1.2" stroke-dasharray="2 1.2" />
        <circle class="tracker-pulse" cx="${cx}" cy="${cy}" r="4.5" fill="${escapeHtml(activeColor)}" fill-opacity="0.45" />
        <circle cx="${cx}" cy="${cy}" r="2.2" fill="#ffd60a" stroke="#ffffff" stroke-width="0.8" />
      `;
    } else if (isFreeKick) {
      actionLabel = latestBlob.includes("penalty") ? "PENALTY" : "FREE KICK";
      actionCls = "info";
      const fkX = latestBlob.includes("penalty")
        ? (attacksRight ? 106 : 14)
        : (attacksRight ? 86 : 34);
      actionZoneSvg = `
        <rect x="${thirdX}" y="4" width="34" height="42" fill="${escapeHtml(activeColor)}" fill-opacity="0.16" />
        <path class="tracker-shot-arc" d="M ${fkX} 25 Q ${(fkX + targetGoalX) / 2} 18 ${targetGoalX} 25" fill="none" stroke="${escapeHtml(activeColor)}" stroke-width="1.2" stroke-dasharray="2.2 1.2" />
        <circle class="tracker-pulse" cx="${fkX}" cy="25" r="4.8" fill="${escapeHtml(activeColor)}" fill-opacity="0.42" />
        <circle cx="${fkX}" cy="25" r="2.4" fill="#ffffff" stroke="${escapeHtml(activeColor)}" stroke-width="0.9" />
      `;
    } else if (isRed || isYellow) {
      actionLabel = isRed ? "RED CARD" : "YELLOW CARD";
      actionCls = isRed ? "miss" : "info";
      const cardFill = isRed ? "#ff3b30" : "#ffd60a";
      const midX = activeIsAway === true ? 48 : (activeIsAway === false ? 72 : 60);
      actionZoneSvg = `
        <circle class="tracker-pulse" cx="${midX}" cy="25" r="5" fill="${cardFill}" fill-opacity="0.38" />
        <rect x="${midX - 2.2}" y="21.5" width="4.4" height="7" rx="0.8" fill="${cardFill}" stroke="#ffffff" stroke-width="0.6" />
      `;
    } else {
      if (isSub) actionLabel = "SUB";
      else if (isFoul) actionLabel = "FOUL";
      const midX = activeIsAway === true ? 74 : (activeIsAway === false ? 46 : 60);
      actionZoneSvg = `
        <rect x="${activeIsAway === true ? 60 : (activeIsAway === false ? 4 : 40)}" y="4" width="${activeIsAway === null ? 40 : 56}" height="42" fill="${escapeHtml(activeColor)}" fill-opacity="0.12" />
        ${isLive ? `<circle class="tracker-pulse" cx="${midX}" cy="25" r="4.6" fill="${escapeHtml(activeColor)}" fill-opacity="0.36" />` : ""}
        <circle cx="${midX}" cy="25" r="2.3" fill="#ffffff" stroke="${escapeHtml(activeColor)}" stroke-width="0.8" />
      `;
    }
  }

  let currentMin = 0;
  if (isFinal) {
    currentMin = 95;
  } else {
    const parsedStatus = parseSoccerClock(statusText);
    if (parsedStatus.baseMin !== null) {
      currentMin = Math.min(95, parsedStatus.baseMin + Math.min(5, parsedStatus.addedMin));
    } else if (latest && latest.__baseMin !== null) {
      currentMin = Math.min(95, latest.__baseMin);
    }
  }
  const progressPct = Math.max(0, Math.min(100, (currentMin / 95) * 100));

  const markerSource = keyEvents.length ? keyEvents : feed;
  const markersHtml = markerSource.map(ev => {
    const parsed = parseSoccerClock(ev?.clock?.displayValue || ev?.time?.displayValue || "");
    if (parsed.baseMin === null) return "";
    const min = Math.min(95, parsed.baseMin);
    const txt = `${ev.type?.text || ""} ${ev.text || ""}`.toLowerCase();
    let icon = "";
    if (ev.scoringPlay || /\b(goal!?|penalty\s*-\s*scored)\b/.test(txt)) icon = "⚽";
    else if (txt.includes("red card")) icon = "🟥";
    else if (txt.includes("yellow card")) icon = "🟨";
    if (!icon) return "";
    const pct = Math.max(3, Math.min(97, (min / 95) * 100));
    return `<span class="soccer-tl-marker" style="left:${pct}%;" title="${escapeHtml(`${parsed.display || `${min}'`} ${ev.text || ""}`)}">${icon}</span>`;
  }).filter(Boolean).join("");

  const boxTeams = data.boxscore?.teams || [];
  const awayBox = boxTeams.find(bt => String(bt.team?.id || "") === t.awayId) || boxTeams[0];
  const homeBox = boxTeams.find(bt => String(bt.team?.id || "") === t.homeId) || boxTeams[1];

  const getSoccerBoxStat = (teamObj, keys, suffix = "") => {
    const stats = teamObj?.statistics || [];
    for (const k of keys) {
      const lower = k.toLowerCase();
      const hit = stats.find(s =>
        (s.name && s.name.toLowerCase() === lower) ||
        (s.label && s.label.toLowerCase() === lower) ||
        (s.abbreviation && s.abbreviation.toLowerCase() === lower)
      );
      if (hit && hit.displayValue !== undefined && hit.displayValue !== "") {
        const val = String(hit.displayValue);
        return suffix && !val.includes(suffix) ? `${val}${suffix}` : val;
      }
    }
    return "-";
  };

  let hudHtml = "";
  if (awayBox && homeBox && (awayBox.statistics?.length || homeBox.statistics?.length)) {
    const hudItems = [
      {
        lbl: "Poss",
        away: getSoccerBoxStat(awayBox, ["possessionPct", "possession"], "%"),
        home: getSoccerBoxStat(homeBox, ["possessionPct", "possession"], "%")
      },
      {
        lbl: "Shots",
        away: getSoccerBoxStat(awayBox, ["totalShots", "shotsSummary", "shots"]),
        home: getSoccerBoxStat(homeBox, ["totalShots", "shotsSummary", "shots"])
      },
      {
        lbl: "On Target",
        away: getSoccerBoxStat(awayBox, ["shotsOnTarget", "shots on target", "onGoal"]),
        home: getSoccerBoxStat(homeBox, ["shotsOnTarget", "shots on target", "onGoal"])
      },
      {
        lbl: "Corners",
        away: getSoccerBoxStat(awayBox, ["wonCorners", "corners", "cornerKicks"]),
        home: getSoccerBoxStat(homeBox, ["wonCorners", "corners", "cornerKicks"])
      }
    ];
    const hasAnyStat = hudItems.some(i => i.away !== "-" || i.home !== "-");
    if (hasAnyStat) {
      hudHtml = `
        <div class="soccer-hud-stats">
          ${hudItems.map(item => `
            <div class="soccer-hud-tile">
              <div class="soccer-hud-vals">
                <span style="color:${escapeHtml(t.awayColor)};">${escapeHtml(item.away)}</span>
                <span class="soccer-hud-sep">/</span>
                <span style="color:${escapeHtml(t.homeColor)};">${escapeHtml(item.home)}</span>
              </div>
              <div class="soccer-hud-lbl">${escapeHtml(item.lbl)}</div>
            </div>
          `).join("")}
        </div>
      `;
    }
  }

  return `
    <div class="field-card">
      <div class="field-header">
        <span class="field-poss">
          <span class="field-poss-dot" style="background:${escapeHtml(activeColor)};"></span>
          ${activeAbbr ? `${escapeHtml(activeAbbr)} ` : "⚽ "}
          <span class="tracker-action-pill ${actionCls}">${escapeHtml(actionLabel)}</span>
        </span>
        <span class="field-situation">${escapeHtml(statusText)}</span>
      </div>
      <div class="field-svg-wrap">
        <svg viewBox="0 0 120 50" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="120" height="50" rx="6" fill="#246b35" />
          <rect x="20" y="0" width="20" height="50" fill="#2c7d3f" />
          <rect x="60" y="0" width="20" height="50" fill="#2c7d3f" />
          <rect x="100" y="0" width="20" height="50" fill="#2c7d3f" />
          <rect x="4" y="4" width="112" height="42" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="0.7" />
          <line x1="60" y1="4" x2="60" y2="46" stroke="rgba(255,255,255,0.85)" stroke-width="0.7" />
          <circle cx="60" cy="25" r="8" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="0.7" />
          <rect x="4" y="13" width="14" height="24" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="0.7" />
          <rect x="102" y="13" width="14" height="24" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="0.7" />
          <rect x="1.8" y="19.5" width="2.2" height="11" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="0.7" />
          <rect x="116" y="19.5" width="2.2" height="11" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="0.7" />
          <text x="11" y="26.5" fill="rgba(255,255,255,0.75)" font-size="4.3" font-weight="800" text-anchor="middle">${escapeHtml(t.awayAbbr)}</text>
          <text x="109" y="26.5" fill="rgba(255,255,255,0.75)" font-size="4.3" font-weight="800" text-anchor="middle">${escapeHtml(t.homeAbbr)}</text>
          ${actionZoneSvg}
        </svg>
      </div>
      <div class="soccer-tl-wrap">
        <div class="soccer-tl-track">
          <div class="soccer-tl-line"></div>
          <div class="soccer-tl-fill" style="width:${progressPct}%;"></div>
          ${isLive ? `<span class="soccer-tl-now" style="left:${progressPct}%;"></span>` : ""}
          ${markersHtml}
        </div>
        <div class="soccer-tl-ticks"><span>0'</span><span>HT</span><span>90'+</span></div>
      </div>
      ${hudHtml}
      ${latest ? renderLastPlayBox(latest, "Latest Commentary") : `<div class="empty" style="padding:10px 0;">Match events will appear once kickoff begins.</div>`}
    </div>
  `;
}

/* IPL: Cricket Pitch + Current Over Ball-by-Ball Strip */
function renderCricketTrackerHtml(data) {
  const plays = data.plays || data.commentary || [];
  const statusText = data.header?.competitions?.[0]?.status?.type?.shortDetail || "";
  const recentBalls = plays.slice(-6);

  const classifyBall = (p) => {
    const txt = `${p.shortText || ""} ${p.text || ""} ${p.type?.text || ""}`.toLowerCase();
    if (txt.includes("out") || txt.includes("wicket") || txt.includes("bowled") || txt.includes("caught") || txt.includes("lbw")) return { label: "W", cls: "b-wicket" };
    if (/\b6\b|six/.test(txt)) return { label: "6", cls: "b-six" };
    if (/\b4\b|four/.test(txt)) return { label: "4", cls: "b-four" };
    if (txt.includes("wide")) return { label: "Wd", cls: "b-extra" };
    if (txt.includes("no ball")) return { label: "Nb", cls: "b-extra" };
    const runs = txt.match(/\b([1-3])\s*run/);
    if (runs) return { label: runs[1], cls: "" };
    return { label: "0", cls: "b-dot" };
  };

  const ballsHtml = recentBalls.length > 0
    ? `<div class="cricket-balls">${recentBalls.map(p => {
        const b = classifyBall(p);
        return `<span class="cricket-ball ${b.cls}">${escapeHtml(b.label)}</span>`;
      }).join("")}</div>`
    : `<div class="empty" style="padding:10px 0;">Ball-by-ball over tracker will appear once play starts.</div>`;

  const lastBall = plays[plays.length - 1] || null;

  return `
    <div class="field-card">
      <div class="field-header">
        <span class="field-poss">🏏 Over Tracker</span>
        <span class="field-situation">${escapeHtml(statusText)}</span>
      </div>
      <div class="field-svg-wrap">
        <svg viewBox="0 0 120 34" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="120" height="34" rx="17" fill="#246b35" />
          <rect x="30" y="10" width="60" height="14" rx="3" fill="#c9a87c" stroke="#ffffff" stroke-width="0.6" />
          <line x1="37" y1="10" x2="37" y2="24" stroke="#ffffff" stroke-width="0.8" />
          <line x1="83" y1="10" x2="83" y2="24" stroke="#ffffff" stroke-width="0.8" />
          <circle cx="34" cy="17" r="1.4" fill="#ffd60a" />
          <circle cx="86" cy="17" r="1.4" fill="#ffd60a" />
        </svg>
      </div>
      ${ballsHtml}
      ${lastBall ? renderLastPlayBox(lastBall, "Last Ball") : ""}
    </div>
  `;
}

function renderSportTrackerHtml(data, leaguePath) {
  if (leaguePath === "football/nfl" || leaguePath === "football/college-football") return renderFieldHtml(data);
  if (leaguePath === "basketball/nba" || leaguePath === "basketball/mens-college-basketball") return renderCourtHtml(data);
  if (leaguePath.startsWith("baseball/")) return renderDiamondHtml(data);
  if (leaguePath === "hockey/nhl") return renderRinkHtml(data);
  if (leaguePath.startsWith("soccer/")) return renderSoccerPitchHtml(data);
  if (leaguePath.startsWith("cricket/")) return renderCricketTrackerHtml(data);
  return renderFieldHtml(data);
}

/* ---------- PLAYS TAB: ALL DRIVES, SOCCER COMMENTARY & KEY PLAYS ---------- */
function renderPlaysHtml(data, leaguePath, activeMode = "drives") {
  const isFootball = leaguePath === "football/nfl" || leaguePath === "football/college-football";
  const isHockey = leaguePath === "hockey/nhl";
  const isSoccer = leaguePath.startsWith("soccer/");
  const isBaseball = leaguePath.startsWith("baseball/");
  const isCricket = leaguePath.startsWith("cricket/");
  const isBasketball = leaguePath === "basketball/nba" || leaguePath === "basketball/mens-college-basketball";

  const isLiveGame = data.header?.competitions?.[0]?.status?.type?.state === "in";
  const currentDrive = data.drives?.current || null;
  const prevDrives = Array.isArray(data.drives?.previous) ? data.drives.previous : [];

  const isSameDrive = (a, b) => {
    if (!a || !b) return false;
    if (a.id && b.id && String(a.id) === String(b.id)) return true;
    const aFirst = a.plays?.[0]?.id;
    const bFirst = b.plays?.[0]?.id;
    if (aFirst && bFirst && String(aFirst) === String(bFirst)) return true;
    const sameTeam = (a.team?.abbreviation || a.team?.id) && (a.team?.abbreviation || a.team?.id) === (b.team?.abbreviation || b.team?.id);
    const sameStart = a.start?.period?.number === b.start?.period?.number && a.start?.clock?.displayValue && a.start?.clock?.displayValue === b.start?.clock?.displayValue;
    return Boolean(sameTeam && sameStart);
  };

  const allDrives = prevDrives.filter(d => !isSameDrive(d, currentDrive));
  if (currentDrive) {
    allDrives.push({ ...currentDrive, __isCurrent: isLiveGame });
  }

  /* Team logo lookup so every key play is tagged with its team */
  const playTeamMap = new Map();
  const playTeamsList = [];
  (data.header?.competitions?.[0]?.competitors || []).forEach(c => {
    const t = c.team || {};
    const info = {
      logo: t.logos?.[0]?.href || t.logo || "",
      abbr: t.abbreviation || "",
      name: t.shortDisplayName || t.displayName || ""
    };
    playTeamsList.push({ ...info, fullName: t.displayName || "" });
    if (t.id) playTeamMap.set(String(t.id), info);
    if (t.abbreviation) playTeamMap.set(t.abbreviation.toUpperCase(), info);
  });
  const resolvePlayTeam = (play, fallbackTeam) => {
    const t = play?.team || fallbackTeam || {};
    const direct = t.logos?.[0]?.href || t.logo || "";
    let mapped = (t.id && playTeamMap.get(String(t.id)))
      || (t.abbreviation && playTeamMap.get(t.abbreviation.toUpperCase()))
      || null;
    if (!mapped && !direct) {
      // Commentary-style items often carry no team; infer from the text
      // (e.g. "Foul by X (Hull City)", "Goal! Hull City 2, ...").
      const text = `${play?.text || ""} ${play?.shortText || ""}`.toLowerCase();
      mapped = playTeamsList.find(info =>
        (info.fullName && text.includes(info.fullName.toLowerCase()))
        || (info.name && info.name.length > 2 && text.includes(info.name.toLowerCase()))
      ) || null;
    }
    return {
      logo: direct || mapped?.logo || "",
      abbr: t.abbreviation || mapped?.abbr || "",
      name: t.displayName || t.shortDisplayName || mapped?.name || ""
    };
  };

  const soccerFeed = isSoccer ? getSoccerFeedItems(data) : [];

  let rightTitle = "Key Plays";
  let emptyRightMsg = "No key plays recorded yet.";
  let keyPlays = [];

  if (isFootball) {
    rightTitle = "Scoring Plays";
    emptyRightMsg = "No scoring plays recorded yet.";
    keyPlays = data.scoringPlays || [];
  } else if (isHockey) {
    rightTitle = "Goals";
    emptyRightMsg = "No goals scored yet.";
    keyPlays = data.scoringPlays?.length
      ? data.scoringPlays
      : (data.plays || []).filter(p => p.scoringPlay || /\bgoal\b/i.test(p.type?.text || ""));
  } else if (isSoccer) {
    rightTitle = "Goals";
    emptyRightMsg = "No goals scored yet.";
    const goalSource = soccerFeed.length ? soccerFeed : (data.keyEvents || []);
    keyPlays = goalSource.filter(p =>
      p.scoringPlay || /\b(goal!?|penalty\s*-\s*scored|own goal)\b/i.test(p.type?.text || "")
    );
  } else if (isBaseball) {
    rightTitle = "Runs";
    emptyRightMsg = "No runs scored yet.";
    keyPlays = data.scoringPlays?.length
      ? data.scoringPlays
      : (data.plays || []).filter(p => p.scoringPlay || Number(p.scoreValue) > 0);
  } else if (isCricket) {
    rightTitle = "Runs";
    emptyRightMsg = "No runs recorded yet.";
    keyPlays = (data.plays || data.commentary || []).filter(p =>
      p.scoringPlay || /\b(four|six|[1-6]\s*runs?)\b/i.test(`${p.shortText || ""} ${p.text || ""} ${p.type?.text || ""}`)
    );
  } else if (isBasketball) {
    rightTitle = "Key Plays";
    emptyRightMsg = "No key plays recorded yet.";
    const bigPlays = (data.plays || []).filter(p =>
      Number(p.scoreValue) >= 3 || /\b(dunk|alley[\s-]?oop|block|steal|three point|3-pt|buzzer)\b/i.test(`${p.type?.text || ""} ${p.text || ""}`)
    );
    keyPlays = bigPlays.length ? bigPlays : (data.plays || []).filter(p => p.scoringPlay).slice(-20);
  } else {
    keyPlays = data.scoringPlays?.length ? data.scoringPlays : (data.keyEvents || []);
  }

  const hasDrives = isFootball && allDrives.length > 0;
  const mode = activeMode === "scoring" ? "scoring" : "drives";

  const leftLabel = hasDrives
    ? `All Drives (${allDrives.length})`
    : (isSoccer && soccerFeed.length > 0 ? `Commentary (${soccerFeed.length})` : "All Plays");
  const rightLabel = `${rightTitle}${keyPlays.length ? ` (${keyPlays.length})` : ""}`;

  const toggleHtml = `
    <div class="plays-mode-toggle">
      <button type="button" onclick="event.stopPropagation(); window.__switchPlaysMode(this, 'drives')" class="${mode === "drives" ? "active" : ""}">${escapeHtml(leftLabel)}</button>
      <button type="button" onclick="event.stopPropagation(); window.__switchPlaysMode(this, 'scoring')" class="${mode === "scoring" ? "active" : ""}">${escapeHtml(rightLabel)}</button>
    </div>
  `;

  const renderPlayRows = (list, fallbackTeam = null) => list.map(p => {
    const periodPrefix = (isFootball || leaguePath === "basketball/nba") ? "Q" : "P";
    const period = isSoccer
      ? ""
      : (p.period?.displayValue || (p.period?.number ? `${periodPrefix}${p.period.number}` : ""));
    const clock = p.clock?.displayValue || p.time?.displayValue || "";
    const downDist = p.start?.shortDownDistanceText || "";
    const scoreLine = (p.awayScore !== undefined && p.homeScore !== undefined) ? ` · ${p.awayScore}-${p.homeScore}` : "";

    let soccerBadge = "";
    if (isSoccer) {
      const txt = `${p.type?.text || ""} ${p.text || ""}`.toLowerCase();
      if (p.scoringPlay || /\b(goal!?|penalty\s*-\s*scored|own goal)\b/.test(txt)) soccerBadge = "⚽ ";
      else if (txt.includes("red card")) soccerBadge = "🟥 ";
      else if (txt.includes("yellow card")) soccerBadge = "🟨 ";
      else if (txt.includes("substitution")) soccerBadge = "🔁 ";
    }
    const playTeam = resolvePlayTeam(p, fallbackTeam);
    const meta = [period, clock, playTeam.abbr, downDist].filter(Boolean).join(" · ") + scoreLine;
    const logoHtml = playTeam.logo
      ? `<img class="play-team-logo" src="${escapeHtml(playTeam.logo)}" alt="${escapeHtml(playTeam.name || playTeam.abbr)}" loading="lazy" onerror="this.style.display='none'" />`
      : `<span class="play-team-logo play-team-logo-fallback" aria-hidden="true">${escapeHtml((playTeam.abbr || "•").slice(0, 3))}</span>`;

    return `
      <div class="play-item">
        ${logoHtml}
        <div class="play-item-body">
          ${meta ? `<div class="play-clock">${soccerBadge}${escapeHtml(meta)}</div>` : ""}
          <div>${escapeHtml(p.text || p.shortText || p.type?.text || "")}</div>
        </div>
      </div>
    `;
  }).join("");

  if (mode === "scoring") {
    const list = keyPlays.slice().reverse();
    if (list.length === 0) {
      return toggleHtml + `<div class="empty" style="padding:14px 0;">${escapeHtml(emptyRightMsg)}</div>`;
    }
    return toggleHtml + renderPlayRows(list);
  }

  if (hasDrives) {
    const drivesHtml = allDrives.slice().reverse().map((drive, idx) => {
      const teamAbbr = drive.team?.abbreviation || drive.team?.shortDisplayName || "Drive";
      const resultText = drive.__isCurrent ? "LIVE DRIVE" : (drive.displayResult || drive.result || "Drive");
      const isScoringDrive = Boolean(drive.isScore) || /td|touchdown|fg|field goal|safety/i.test(resultText);
      const badgeClass = drive.__isCurrent ? "live" : (isScoringDrive ? "scoring" : "");
      const desc = drive.description || (drive.plays?.length ? `${drive.plays.length} plays` : "");
      const playsHtml = (drive.plays && drive.plays.length)
        ? renderPlayRows(drive.plays, drive.team)
        : `<div class="empty" style="padding:10px 0;">No plays in this drive yet.</div>`;
      return `
        <details class="drive-details" ${idx === 0 ? "open" : ""}>
          <summary class="drive-summary-bar">
            <div class="drive-sum-left">
              ${resolvePlayTeam({}, drive.team).logo ? `<img class="play-team-logo" src="${escapeHtml(resolvePlayTeam({}, drive.team).logo)}" alt="" loading="lazy" onerror="this.style.display='none'" />` : ""}
              <span class="drive-team-abbr">${escapeHtml(teamAbbr)}</span>
              <span class="drive-desc-text">${escapeHtml(desc)}</span>
            </div>
            <span class="drive-result-badge ${badgeClass}">${escapeHtml(resultText)}</span>
          </summary>
          <div class="drive-plays-list">${playsHtml}</div>
        </details>
      `;
    }).join("");
    return toggleHtml + drivesHtml;
  }

  if (isSoccer) {
    if (soccerFeed.length === 0) {
      return toggleHtml + `<div class="empty" style="padding:14px 0;">Minute-by-minute commentary not available yet.</div>`;
    }
    return toggleHtml + renderPlayRows(soccerFeed.slice(-120).reverse());
  }

  const rawPlays = data.plays?.length ? data.plays : (data.keyEvents?.length ? data.keyEvents : keyPlays);
  if (rawPlays.length === 0) {
    return toggleHtml + `<div class="empty" style="padding:14px 0;">Play-by-play not available yet.</div>`;
  }
  return toggleHtml + renderPlayRows(rawPlays.slice(-25).reverse());
}

/* ---------- PLAYER STAT BREAKDOWNS (CLICKABLE FOR SEASON STATS) ---------- */
function renderTeamPaneContent(teamObj, showHeading = false, leaguePath = "") {
  const statGroups = (teamObj.statistics || []).filter(g => g.athletes && g.athletes.length > 0);
  const teamName = teamObj.team?.shortDisplayName || teamObj.team?.displayName || teamObj.team?.abbreviation || "Team";
  const heading = `<div class="player-team-heading" style="display:${showHeading ? "block" : "none"};">${escapeHtml(teamName)}</div>`;

  if (statGroups.length === 0) {
    return heading + `<div class="empty" style="padding:10px 0;">No player stats recorded yet.</div>`;
  }

  const groupsHtml = statGroups.map(group => {
    const headers = (group.labels && group.labels.length ? group.labels : group.names) || [];
    const maxCols = Math.min(headers.length, 6);
    const colHeaders = headers.slice(0, maxCols);

    const rowsHtml = group.athletes.slice(0, 14).map(a => {
      const athleteId = a.athlete?.id || "";
      const name = a.athlete?.shortName || a.athlete?.displayName || "Player";
      const fullName = a.athlete?.displayName || name;
      const pos = a.athlete?.position?.abbreviation || "";
      const headshot = a.athlete?.headshot?.href || "";
      const vals = (a.stats || []).slice(0, maxCols);
      const nameHtml = athleteId
        ? `<button
             type="button"
             class="player-link-btn"
             data-league="${escapeHtml(leaguePath)}"
             data-athlete-id="${escapeHtml(athleteId)}"
             data-athlete-name="${escapeHtml(fullName)}"
             data-athlete-pos="${escapeHtml(pos)}"
             data-team-name="${escapeHtml(teamName)}"
             data-headshot="${escapeHtml(headshot)}"
             onclick="event.stopPropagation(); window.__openPlayerModal(this)"
           >${escapeHtml(name)}</button>`
        : escapeHtml(name);
      return `
        <tr>
          <td>${nameHtml}${pos ? `<span class="player-pos">${escapeHtml(pos)}</span>` : ""}</td>
          ${vals.map(v => `<td>${escapeHtml(v)}</td>`).join("")}
        </tr>
      `;
    }).join("");

    return `
      <div class="player-cat-block">
        ${group.text || group.name ? `<div class="player-cat-title">${escapeHtml(group.text || group.name)}</div>` : ""}
        <div class="player-table-wrap">
          <table class="player-table">
            <thead>
              <tr>
                <th>Player</th>
                ${colHeaders.map(h => `<th>${escapeHtml(h)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }).join("");

  return heading + groupsHtml;
}

function renderPlayersHtml(data, activeSel = "0", leaguePath = "") {
  const playerTeams = data.boxscore?.players || [];
  if (playerTeams.length === 0) {
    return `<div class="empty" style="padding:14px 0;">Player stats are not available yet.</div>`;
  }

  const sel = String(activeSel || "0");
  const toggleHtml = `
    <div class="player-team-toggle">
      ${playerTeams.map((pt, idx) => `
        <button
          type="button"
          data-sel="${idx}"
          onclick="event.stopPropagation(); window.__switchPlayerTeam(this, '${idx}')"
          class="${sel === String(idx) ? "active" : ""}"
        >${escapeHtml(pt.team?.abbreviation || pt.team?.shortDisplayName || `Team ${idx + 1}`)}</button>
      `).join("")}
      <button
        type="button"
        data-sel="all"
        onclick="event.stopPropagation(); window.__switchPlayerTeam(this, 'all')"
        class="${sel === "all" ? "active" : ""}"
      >Both</button>
    </div>
  `;

  const panesHtml = playerTeams.map((pt, idx) => {
    const visible = sel === "all" || sel === String(idx);
    return `
      <div class="player-team-pane ${visible ? "visible" : ""}" data-pane-idx="${idx}">
        ${renderTeamPaneContent(pt, sel === "all", leaguePath)}
      </div>
    `;
  }).join("");

  return `<div class="players-root">${toggleHtml}${panesHtml}</div>`;
}

/* ---------- EXTRACT ALL GAME & PLAY-LEVEL VIDEO CLIPS ---------- */
function extractAllGameVideos(data) {
  const seen = new Set();
  const clips = [];

  const addClip = (v, fallbackTitle = "") => {
    if (!v) return;
    const src = v.links?.source || {};
    const streamUrl = src.HD?.href || src.full?.href || src.mezzanine?.href || src.HLS?.HD?.href || src.HLS?.href || src.href || "";
    if (!streamUrl) return;
    const key = v.id ? String(v.id) : streamUrl;
    if (seen.has(key)) return;
    seen.add(key);
    const title = v.headline || v.title || v.description || fallbackTitle || "Highlight";
    const coverage = v.tracking?.coverageType || "";
    clips.push({
      title,
      thumbnail: v.thumbnail || "",
      streamUrl,
      duration: Number(v.duration) || 0,
      coverage,
      isFullHighlight: /final game highlight/i.test(coverage)
        || /\b(full game|extended|game) highlights?\b/i.test(title)
    });
  };

  (data.videos || []).forEach(v => addClip(v));

  const playLists = [
    data.scoringPlays || [],
    data.keyEvents || [],
    data.plays || [],
    data.drives?.current?.plays || [],
    ...(data.drives?.previous || []).map(d => d.plays || [])
  ];

  playLists.forEach(list => {
    list.forEach(play => {
      const playTitle = play.text || play.shortText || "";
      if (Array.isArray(play.videos)) play.videos.forEach(v => addClip(v, playTitle));
      if (Array.isArray(play.media)) play.media.forEach(v => addClip(v, playTitle));
    });
  });

  // Live: newest ESPN clips first — they post within minutes of a
  // play, well before YouTube highlights exist.
  const state = data.header?.competitions?.[0]?.status?.type?.state;
  if (state === "in") clips.reverse();
  // Once a game is final, the full-game highlight leads the feed;
  // key-play clips keep their original order behind it.
  if (state === "post") {
    const rank = c => c.isFullHighlight ? 0 : (/^highlight$/i.test(c.coverage) ? 1 : 2);
    clips.sort((a, b) => rank(a) - rank(b));
  }
  return clips;
}

async function hydrateYouTubeSlot(drawerEl, data, leaguePath) {
  const slot = drawerEl.querySelector(".yt-auto-slot");
  if (!slot) return;
  const headerComp = data.header?.competitions?.[0] || {};
  const comps = headerComp.competitors || [];
  const awayTeam = comps.find(c => c.homeAway === "away")?.team || comps[0]?.team || {};
  const homeTeam = comps.find(c => c.homeAway === "home")?.team || comps[1]?.team || {};
  const awayLabel = awayTeam.shortDisplayName || awayTeam.displayName || awayTeam.name || "";
  const homeLabel = homeTeam.shortDisplayName || homeTeam.displayName || homeTeam.name || "";

  // 1. Try Highlightly first (batch-cached per league + date on Worker)
  const gameDate = (headerComp.date || "").slice(0, 10);
  const hlClips = await fetchHighlightlyClips(leaguePath, {
    date: gameDate,
    home: homeTeam.displayName || homeLabel,
    away: awayTeam.displayName || awayLabel,
    homeShort: homeLabel,
    awayShort: awayLabel,
    homeAbbr: homeTeam.abbreviation || "",
    awayAbbr: awayTeam.abbreviation || ""
  });
  if (hlClips.length > 0) {
    slot.innerHTML = renderHighlightlyCardsHtml(hlClips);
    return;
  }

  // 2. Fallback to YouTube Data API v3 + broadcaster RSS
  const ytLeagueHints = {
    "soccer/eng.1": "Premier League",
    "soccer/uefa.champions": "Champions League",
    "football/college-football": "college football",
    "basketball/mens-college-basketball": "college basketball",
    "baseball/college-baseball": "college baseball"
  };
  const leagueLabel = ytLeagueHints[leaguePath] || leagueMap[leaguePath]?.label || "";
  const keywords = [
    awayTeam.shortDisplayName, awayTeam.name, awayTeam.location,
    homeTeam.shortDisplayName, homeTeam.name, homeTeam.location
  ].filter(Boolean);
  const searchQueryText = (awayLabel && homeLabel)
    ? `${awayLabel} vs ${homeLabel} ${leagueLabel} highlights`.trim()
    : "";
  loadYouTubeMatchesIntoSlot(slot, leaguePath, keywords, searchQueryText);
}

/* ---------- HIGHLIGHTS: AD-FREE ESPN FIRST -> X FEEDS -> YOUTUBE (MAY SHOW ADS) ---------- */
function renderHighlightsHtml(data, leaguePath) {
  const headerComp = data.header?.competitions?.[0];
  const comps = headerComp?.competitors || [];
  const awayTeam = comps.find(c => c.homeAway === "away")?.team || comps[0]?.team || {};
  const homeTeam = comps.find(c => c.homeAway === "home")?.team || comps[1]?.team || {};

  const awayName = awayTeam.shortDisplayName || awayTeam.abbreviation || "Away";
  const homeName = homeTeam.shortDisplayName || homeTeam.abbreviation || "Home";
  const awayHandle = guessXHandle(awayTeam, leaguePath);
  const homeHandle = guessXHandle(homeTeam, leaguePath);

  const awayXUrl = `https://x.com/search?q=${encodeURIComponent(awayName + " highlights")}&f=video`;
  const homeXUrl = `https://x.com/search?q=${encodeURIComponent(homeName + " highlights")}&f=video`;
  const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(awayName + " vs " + homeName + " highlights")}`;

  const clips = extractAllGameVideos(data);
  const isFinal = headerComp?.status?.type?.state === "post";
  const fullHighlight = isFinal ? clips.find(c => c.isFullHighlight) : null;
  const restClips = fullHighlight ? clips.filter(c => c !== fullHighlight) : clips;
  const fmtDur = sec => sec ? ` · ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}` : "";
  const clipCard = (c, badge = "") => `
    <div class="video-card${badge ? " video-card-featured" : ""}">
      <video controls playsinline webkit-playsinline preload="none" poster="${escapeHtml(c.thumbnail)}" src="${escapeHtml(c.streamUrl)}"></video>
      <div class="video-title">${badge ? `<span class="video-badge">${escapeHtml(badge)}${fmtDur(c.duration)}</span> ` : ""}${escapeHtml(c.title)}</div>
    </div>
  `;
  const fullHighlightHtml = fullHighlight
    ? `<div class="x-section-title">★ Full Game Highlights · Ad-Free</div>${clipCard(fullHighlight, "FULL GAME")}`
    : "";
  const directClipsHtml = restClips.map(c => clipCard(c)).join("");

  const sections = [];
  if (fullHighlightHtml) sections.push(fullHighlightHtml);
  const xSection = num => `
    <div class="x-section-title">${num}. Team X Feeds (In-App)</div>
    <div class="x-btn-grid">
      <button type="button" class="x-action-btn x-primary" onclick="event.stopPropagation(); window.__loadXTimeline(this, '${escapeHtml(awayHandle)}')">𝕏 @${escapeHtml(awayHandle)}</button>
      <button type="button" class="x-action-btn x-primary" onclick="event.stopPropagation(); window.__loadXTimeline(this, '${escapeHtml(homeHandle)}')">𝕏 @${escapeHtml(homeHandle)}</button>
      <a class="x-action-btn" href="${awayXUrl}" target="_blank" rel="noopener noreferrer">𝕏 ${escapeHtml(awayName)} Videos</a>
      <a class="x-action-btn" href="${homeXUrl}" target="_blank" rel="noopener noreferrer">𝕏 ${escapeHtml(homeName)} Videos</a>
    </div>
    <div class="x-embed-slot"></div>`;
  const espnSection = num => directClipsHtml
    ? `<div class="x-section-title">${num}. Ad-Free Clips · ESPN ${fullHighlight ? "Key-Play " : "Direct In-App "}(${restClips.length})</div>${directClipsHtml}`
    : "";
  // YouTube-sourced highlights sit in their own category last:
  // ad-free sources are promoted ahead of anything that may show ads.
  const broadcasterSection = num => `
    <div class="x-section-title">${num}. YouTube Highlights · May Show Ads</div>
    <div class="yt-ad-caveat">⚠ These play through YouTube and may show ads — iOS doesn't keep your Premium sign-in inside the Home Screen app, so Premium can't skip them here. Ad-free clips are listed first, above.</div>
    <div class="yt-auto-slot"><div class="yt-status-note">Searching embeddable highlights...</div></div>`;

  const order = [espnSection, xSection, broadcasterSection];
  let num = sections.length;
  order.forEach(fn => {
    const html = fn(num + 1);
    if (html) { sections.push(html); num += 1; }
  });

  return `
    ${sections.join("")}
    <div class="x-section-title">More on YouTube · May Show Ads</div>
    <div class="x-btn-grid">
      <a class="x-action-btn yt-btn" href="${ytUrl}" target="_blank" rel="noopener noreferrer">▶ Search YouTube: ${escapeHtml(awayName)} vs ${escapeHtml(homeName)}</a>
    </div>
  `;
}

/* ---------- BOX SCORE DRAWER ---------- */
function renderBoxScoreHtml(data, leaguePath, activeSubtab = "tracker", activePlayerTeam = "0", activePlaysMode = "drives", eventId = "") {
  const teams = data.boxscore?.teams || [];
  const awayTeam = teams[0];
  const homeTeam = teams[1];
  const cacheKey = eventId ? `${leaguePath}:${eventId}` : "";
  const trackerLabel = getTrackerLabel(leaguePath);
  const tab = activeSubtab === "field" ? "tracker" : activeSubtab;

  let body = "";

  if (tab === "tracker") {
    body = renderSportTrackerHtml(data, leaguePath);
  } else if (tab === "recap") {
    body = renderRecapHtml(data, cacheKey);
  } else if (tab === "players") {
    body = renderPlayersHtml(data, activePlayerTeam, leaguePath);
  } else if (tab === "highlights") {
    body = renderHighlightsHtml(data, leaguePath);
  } else if (tab === "stats") {
    if (awayTeam && homeTeam && awayTeam.statistics?.length) {
      const homeStatMap = Object.fromEntries((homeTeam.statistics || []).map(s => [s.name || s.label, s.displayValue]));
      const rows = awayTeam.statistics.slice(0, 12).map(s => `
        <tr>
          <td>${escapeHtml(s.displayValue)}</td>
          <td>${escapeHtml(s.label || s.name)}</td>
          <td>${escapeHtml(homeStatMap[s.name || s.label] ?? "-")}</td>
        </tr>
      `).join("");
      body = `
        <table class="stat-table">
          <thead><tr><th>${escapeHtml(awayTeam.team?.abbreviation || "Away")}</th><th>Stat</th><th>${escapeHtml(homeTeam.team?.abbreviation || "Home")}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    } else {
      body = `<div class="empty" style="padding:14px 0;">Team stats not available yet.</div>`;
    }
  } else {
    body = renderPlaysHtml(data, leaguePath, activePlaysMode);
  }

  const drawerState = data.header?.competitions?.[0]?.status?.type?.state;
  // pickcenter is the pregame line only; hydrate the live line from
  // the core odds endpoint like the scoreboard cards do.
  const drawerOddsHtml = drawerState === "in" && eventId
    ? `<div class="odds-strip odds-strip-live" data-live-odds="${escapeHtml(leaguePath)}:${escapeHtml(eventId)}" data-away-abbr="${escapeHtml(awayTeam?.team?.abbreviation || "Away")}" data-home-abbr="${escapeHtml(homeTeam?.team?.abbreviation || "Home")}">
      <span class="odds-label">● Live Odds</span>
      <span class="live-odds-value">…</span>
    </div>`
    : "";

  return `
    ${drawerOddsHtml}
    <div class="box-subtabs">
      <button type="button" onclick="event.stopPropagation(); window.__switchBoxTab(this, 'tracker')" class="${tab === "tracker" ? "active" : ""}">${escapeHtml(trackerLabel)}</button>
      <button type="button" onclick="event.stopPropagation(); window.__switchBoxTab(this, 'plays')" class="${tab === "plays" ? "active" : ""}">Plays</button>
      <button type="button" onclick="event.stopPropagation(); window.__switchBoxTab(this, 'players')" class="${tab === "players" ? "active" : ""}">Players</button>
      <button type="button" onclick="event.stopPropagation(); window.__switchBoxTab(this, 'stats')" class="${tab === "stats" ? "active" : ""}">Team</button>
      <button type="button" onclick="event.stopPropagation(); window.__switchBoxTab(this, 'recap')" class="${tab === "recap" ? "active" : ""}">Recap</button>
      <button type="button" onclick="event.stopPropagation(); window.__switchBoxTab(this, 'highlights')" class="${tab === "highlights" ? "active" : ""}">𝕏 Clips</button>
    </div>
    <div class="box-body">${body}</div>
  `;
}

async function fetchSummary(leaguePath, eventId) {
  const res = await fetch(`https://site.api.espn.com/apis/site/v2/sports/${leaguePath}/summary?event=${eventId}`);
  const data = await res.json();
  summaryCache.set(`${leaguePath}:${eventId}`, data);
  return data;
}

async function toggleBoxScore(cardEl) {
  const drawer = cardEl.querySelector(".box-drawer");
  if (!drawer) return;
  const leaguePath = cardEl.dataset.league;
  const eventId = cardEl.dataset.eventId;
  const cacheKey = `${leaguePath}:${eventId}`;

  if (drawer.classList.contains("open")) {
    drawer.classList.remove("open");
    openDrawers.delete(cacheKey);
    return;
  }

  drawer.classList.add("open");
  const isFinal = cardEl.dataset.state === "post";
  const defaultTab = isFinal ? "recap" : "tracker";

  const existing = openDrawers.get(cacheKey) || { tab: defaultTab, playerTeam: "0", playsMode: "drives" };
  openDrawers.set(cacheKey, existing);
  cardEl.dataset.boxTab = existing.tab;

  if (summaryCache.has(cacheKey)) {
    const data = summaryCache.get(cacheKey);
    drawer.innerHTML = renderBoxScoreHtml(data, leaguePath, existing.tab, existing.playerTeam, existing.playsMode, eventId);
    if (existing.tab === "highlights") hydrateYouTubeSlot(drawer, data, leaguePath);
    if (existing.tab === "recap") hydrateRecapSlot(drawer, data, leaguePath, eventId);
    return;
  }

  drawer.innerHTML = `<div class="empty" style="padding:14px 0;">Loading game details...</div>`;
  try {
    const data = await fetchSummary(leaguePath, eventId);
    drawer.innerHTML = renderBoxScoreHtml(data, leaguePath, existing.tab, existing.playerTeam, existing.playsMode, eventId);
    if (existing.tab === "highlights") hydrateYouTubeSlot(drawer, data, leaguePath);
    if (existing.tab === "recap") hydrateRecapSlot(drawer, data, leaguePath, eventId);
  } catch {
    drawer.innerHTML = `<div class="empty" style="padding:14px 0;">Could not load game details.</div>`;
  }
}/* ---------- SCOREBOARD CARDS ---------- */
function getEventState(event) {
  return event?.status?.type?.state || event?.competitions?.[0]?.status?.type?.state || "post";
}

function renderTeamCard(event, leaguePath, showLeaguePill = false, showEventDateOnFinal = false) {
  const comp = event.competitions?.[0];
  const competitors = comp?.competitors || [];
  const away = competitors.find(c => c.homeAway === "away") || competitors[0];
  const home = competitors.find(c => c.homeAway === "home") || competitors[1];

  if (searchQuery) {
    const blob = [
      event.name,
      away?.team?.displayName, away?.team?.shortDisplayName, away?.team?.abbreviation,
      home?.team?.displayName, home?.team?.shortDisplayName, home?.team?.abbreviation
    ].filter(Boolean).join(" ");
    if (!matchesSearch(blob)) return { isPinned: false, state: "post", html: "" };
  }

  const awayFav = away && isFavorited(leaguePath, away.team?.id, [
    away.team?.shortDisplayName, away.team?.displayName, away.team?.abbreviation
  ]);
  const homeFav = home && isFavorited(leaguePath, home.team?.id, [
    home.team?.shortDisplayName, home.team?.displayName, home.team?.abbreviation
  ]);
  const isPinned = Boolean(awayFav || homeFav);

  const statusObj = event.status || comp?.status;
  const state = statusObj?.type?.state || "post";
  let statusText = statusObj?.type?.shortDetail || statusObj?.type?.detail || "";
  const isLive = state === "in";
  const isFinal = state === "post";

  if (showEventDateOnFinal && isFinal && event.date) {
    const evDate = new Date(event.date);
    if (!Number.isNaN(evDate.getTime()) && formatLocalDateKey(evDate) !== formatLocalDateKey(new Date())) {
      const shortDt = formatEventShortDate(event.date);
      if (shortDt && !statusText.toLowerCase().includes(shortDt.toLowerCase())) {
        statusText = `${statusText} · ${shortDt}`;
      }
    }
  }

  const isFootball = leaguePath === "football/nfl" || leaguePath === "football/college-football";
  const sit = comp?.situation;
  const possTeamId = (isLive && isFootball && sit?.possession) ? String(sit.possession) : "";
  const downDistText = (isLive && isFootball && sit)
    ? (sit.downDistanceText || [sit.shortDownDistanceText, sit.possessionText ? `@ ${sit.possessionText}` : ""].filter(Boolean).join(" "))
    : "";

  const leagueLabel = leagueMap[leaguePath]?.label || "";
  const watchHtml = renderWatchPills(comp);
  const dkHtml = renderDraftKingsPill(comp, leaguePath, state);
  const redditHtml = renderRedditPills(
    leaguePath,
    away?.team?.shortDisplayName || away?.team?.abbreviation || "",
    home?.team?.shortDisplayName || home?.team?.abbreviation || "",
    "",
    {
      eventDate: event.date || comp?.date || "",
      state,
      aliases: [
        away?.team?.displayName ? `away:${away.team.displayName}` : "",
        away?.team?.name ? `away:${away.team.name}` : "",
        home?.team?.displayName ? `home:${home.team.displayName}` : "",
        home?.team?.name ? `home:${home.team.name}` : ""
      ]
    }
  );
  const oddsHtml = renderOddsStrip(comp, state, away, home, leaguePath, event.id);

  const cacheKey = `${leaguePath}:${event.id}`;
  const openState = openDrawers.get(cacheKey);
  const drawerOpenClass = openState ? "open" : "";
  const drawerInnerHtml = (openState && summaryCache.has(cacheKey))
    ? renderBoxScoreHtml(summaryCache.get(cacheKey), leaguePath, openState.tab, openState.playerTeam, openState.playsMode, event.id)
    : "";

  const renderTeam = (c, starred) => {
    const rankNum = c?.curatedRank?.current;
    const rankHtml = rankNum && rankNum <= 25 ? `<span class="rank">${rankNum}</span>` : "";
    const teamId = c?.team?.id || "";
    const shortName = c?.team?.shortDisplayName || c?.team?.displayName || "TBD";
    const fullName = c?.team?.displayName || shortName;
    const logoUrl = c?.team?.logo || c?.team?.logos?.[0]?.href || "";
    const isLoser = isFinal && c?.winner === false;
    const hasPoss = possTeamId && teamId && String(teamId) === possTeamId;
    const rawScore = (c?.score !== null && typeof c?.score === "object")
      ? (c.score.displayValue ?? c.score.value ?? "-")
      : (c?.score ?? "-");
    const scoreVal = state === "pre" ? "-" : String(rawScore);
    const isLongScore = scoreVal.length > 5;
    const recSummary = c?.records?.[0]?.summary || c?.record?.[0]?.displayValue || "";
    return `
      <div class="team-row ${isLoser ? "loser" : ""}">
        <div class="team-info">
          <button
            type="button"
            class="star-btn ${starred ? "starred" : ""}"
            data-league="${leaguePath}"
            data-fav-id="${escapeHtml(teamId)}"
            data-fav-name="${escapeHtml(shortName)}"
            data-fav-full="${escapeHtml(fullName)}"
            aria-label="Pin ${escapeHtml(shortName)}"
          >${starred ? "★" : "☆"}</button>
          <img src="${escapeHtml(logoUrl)}" alt="" />
          ${rankHtml}
          <button
            type="button"
            class="team-name-btn"
            data-league="${leaguePath}"
            data-team-id="${escapeHtml(teamId)}"
            data-team-name="${escapeHtml(shortName)}"
            data-team-full="${escapeHtml(fullName)}"
            data-team-logo="${escapeHtml(logoUrl)}"
            onclick="event.stopPropagation(); window.__openTeamPage(this)"
          >${escapeHtml(shortName)}</button>
          ${hasPoss ? `<span class="poss-ball" title="Possession">🏈</span>` : ""}
          <span class="record">${escapeHtml(recSummary)}</span>
        </div>
        <div class="score ${isLongScore ? "score-long" : ""}">${escapeHtml(scoreVal)}</div>
      </div>
    `;
  };

  return {
    isPinned,
    state,
    eventTime: new Date(event.date || 0).getTime() || 0,
    html: `
      <div class="game-card clickable ${isPinned ? "pinned" : ""}" data-event-id="${escapeHtml(event.id)}" data-league="${leaguePath}" data-state="${state}" data-box-tab="${escapeHtml(openState?.tab || "")}">
        <div class="status-row">
          <div class="status-left">
            ${showLeaguePill ? `<span class="league-pill">${leagueLabel}</span>` : ""}
            <div class="status ${isLive ? "live" : ""}">${isLive ? "● " : ""}${escapeHtml(statusText)}</div>
          </div>
          <div class="status-right">
            ${downDistText ? `<span class="down-dist-tag">${escapeHtml(downDistText)}</span>` : ""}
            ${isPinned && !showLeaguePill ? `<span class="pinned-badge">★ PINNED</span>` : ""}
          </div>
        </div>
        ${renderTeam(away, awayFav)}
        ${renderTeam(home, homeFav)}
        ${oddsHtml}
        <div class="card-footer">
          <div class="watch-list">${watchHtml}${dkHtml}${redditHtml}</div>
          <div class="tap-hint">${isFinal ? "Recap & Stats ▾" : "Details ▾"}</div>
        </div>
        <div class="box-drawer ${drawerOpenClass}">${drawerInnerHtml}</div>
      </div>
    `
  };
}

function renderLeaderboardCard(event, leaguePath, onlyPinned = false, sourceTourPath = "") {
  const isF1 = leaguePath === "racing/f1";
  const isGolf = leaguePath === "golf/pga" || leaguePath === "golf/eur";
  const actualTourPath = sourceTourPath || leaguePath;
  const leagueLabel = isGolf ? getGolfTourLabel(actualTourPath) : (leagueMap[leaguePath]?.label || "");
  const comps = event.competitions || [];

  let activeIdx = 0;
  if (isF1 && comps.length > 0) {
    const savedIdx = selectedF1Sessions.get(String(event.id));
    activeIdx = (savedIdx !== undefined && comps[savedIdx]) ? savedIdx : getDefaultF1SessionIndex(comps);
  }
  const comp = comps[activeIdx] || comps[0];
  const allSorted = (comp?.competitors || []).slice().sort((a, b) => (a.order ?? a.sortOrder ?? 999) - (b.order ?? b.sortOrder ?? 999));

  const cacheKey = `${actualTourPath}:${event.id}`;
  const isExpanded = expandedLeaderboards.has(cacheKey);
  const maxRows = isF1 ? Math.max(22, allSorted.length) : (isExpanded ? allSorted.length : 15);

  const sessionTabsHtml = (isF1 && comps.length > 1)
    ? `
      <div class="f1-session-tabs">
        ${comps.map((c, idx) => {
          const label = getF1SessionLabel(c, idx);
          const isSessLive = c.status?.type?.state === "in";
          return `
            <button
              type="button"
              class="${idx === activeIdx ? "active" : ""}"
              onclick="event.stopPropagation(); window.__switchF1Session('${escapeHtml(event.id)}', ${idx})"
            >${isSessLive ? `<span class="live-dot">●</span>` : ""}${escapeHtml(label)}</button>
          `;
        }).join("")}
      </div>
    `
    : "";

  const state = comp?.status?.type?.state || event.status?.type?.state || "post";
  const statusText = comp?.status?.type?.shortDetail || event.status?.type?.shortDetail || "";
  const isLive = state === "in";
  const watchHtml = renderWatchPills(comp);
  const dkHtml = renderDraftKingsPill(comp, actualTourPath, state);
  const eventTitle = event.name || event.shortName || "Event";
  const isMajor = isGolf && isGolfMajor(eventTitle);
  const redditHtml = renderRedditPills(isGolf ? "golf/pga" : leaguePath, "", "", event.shortName || event.name || "", { eventDate: event.date || comp?.date || "", state });

  const eventMatches = matchesSearch(eventTitle);
  const pinnedItems = [];
  const regularItems = [];

  allSorted.forEach((c, idx) => {
    const id = c.athlete?.id || "";
    const name = c.athlete?.displayName || c.athlete?.shortName || "TBD";
    const driverTeam = isF1 ? getF1DriverTeam(c, name) : "";
    const favLeagueKey = isGolf ? "golf/pga" : leaguePath;
    const starred = isFavorited(favLeagueKey, id, [name, c.athlete?.shortName, driverTeam]);
    if (searchQuery && !eventMatches && !matchesSearch(`${name} ${driverTeam}`)) return;
    const item = { c, idx, id, name, driverTeam, starred };
    if (starred) pinnedItems.push(item);
    else if (!onlyPinned && (searchQuery || regularItems.length < maxRows)) regularItems.push(item);
  });

  if (onlyPinned && pinnedItems.length === 0) return { isPinned: false, state, isMajor, html: "" };
  if (searchQuery && pinnedItems.length === 0 && regularItems.length === 0) return { isPinned: false, state, isMajor, html: "" };

  const displayList = onlyPinned ? pinnedItems : [...pinnedItems, ...regularItems];
  const hiddenCount = (!onlyPinned && !searchQuery && isGolf)
    ? Math.max(0, allSorted.length - displayList.length)
    : 0;

  const rowsHtml = displayList.length > 0
    ? displayList.map(({ c, idx, id, name, driverTeam, starred }) => {
        const pos = c.status?.position?.displayName || (idx + 1);
        const score = typeof c.score === "object" ? (c.score?.displayValue || "") : (c.score ?? "");
        const favLeagueKey = isGolf ? "golf/pga" : leaguePath;

        let nameHtml = `<span class="team-name" style="font-size:0.92rem;">${escapeHtml(name)}</span>`;
        let thruHtml = "";

        if (isGolf) {
          const lookupKey = `${actualTourPath}:${event.id}:${id || idx}`;
          golfLeaderboardLookup.set(lookupKey, {
            lookupKey,
            tourPath: actualTourPath,
            eventId: event.id,
            eventTitle,
            eventDate: event.date,
            athleteId: id,
            pos,
            competitor: c
          });
          nameHtml = `<button type="button" class="golfer-name-btn" onclick="event.stopPropagation(); window.__openGolferRoundModal('${escapeHtml(lookupKey)}')">${escapeHtml(name)}</button>`;
          const thruVal = c.status?.thru;
          if (thruVal !== undefined && thruVal !== null && thruVal !== "") {
            thruHtml = `<span class="golfer-thru">${thruVal === 18 ? "F" : `(${escapeHtml(thruVal)})`}</span>`;
          }
        }

        return `
          <div class="leader-row ${starred ? "pinned-leader" : ""}">
            <div class="team-info">
              <button type="button" class="star-btn ${starred ? "starred" : ""}" data-league="${favLeagueKey}" data-fav-id="${escapeHtml(id)}" data-fav-name="${escapeHtml(name)}" data-fav-full="${escapeHtml(name)}" aria-label="Pin ${escapeHtml(name)}">${starred ? "★" : "☆"}</button>
              <span class="pos">${escapeHtml(pos)}</span>
              ${nameHtml}
              ${driverTeam ? `<span class="driver-team">${escapeHtml(driverTeam)}</span>` : ""}
              ${thruHtml}
            </div>
            <div class="score" style="font-size:0.95rem;">${escapeHtml(score)}</div>
          </div>
        `;
      }).join("")
    : `<div class="empty" style="padding:12px 0;">Session results not posted yet.</div>`;

  const showMoreBtnHtml = (isGolf && !onlyPinned && !searchQuery && allSorted.length > 15)
    ? `<button type="button" class="show-more-lb-btn" onclick="event.stopPropagation(); window.__toggleLeaderboardExpand('${escapeHtml(cacheKey)}')">${isExpanded ? "Show Top 15 ▴" : `Show Full Leaderboard (+${hiddenCount} more) ▾`}</button>`
    : "";

  const isRecapOpen = openLeaderboardRecaps.has(cacheKey);
  const cachedRecapHtml = recapCache.get(cacheKey) || `<div class="recap-slot"><div class="empty" style="padding:18px 8px;">Loading ESPN recap...</div></div>`;

  return {
    isPinned: pinnedItems.length > 0,
    state,
    isMajor,
    eventTime: new Date(event.date || 0).getTime() || 0,
    html: `
      <div class="game-card ${isMajor ? "major-card" : (pinnedItems.length > 0 ? "pinned" : "")}" data-event-id="${escapeHtml(event.id)}" data-league="${escapeHtml(actualTourPath)}" data-event-name="${escapeHtml(eventTitle)}" data-state="${state}">
        <div class="event-title">${escapeHtml(eventTitle)}</div>
        ${sessionTabsHtml}
        <div class="status-row">
          <div class="status-left">
            ${isMajor ? `<span class="major-pill">🏆 MAJOR</span>` : ""}
            ${(onlyPinned || isGolf) ? `<span class="league-pill">${escapeHtml(leagueLabel)}</span>` : ""}
            <div class="status ${isLive ? "live" : ""}">${isLive ? "● " : ""}${escapeHtml(statusText)}</div>
          </div>
          ${pinnedItems.length > 0 && !onlyPinned ? `<span class="pinned-badge">★ ${pinnedItems.length} PINNED</span>` : ""}
        </div>
        ${rowsHtml}
        ${showMoreBtnHtml}
        <div class="card-footer">
          <div class="watch-list">${watchHtml}${dkHtml}${redditHtml}</div>
          <button type="button" class="lb-recap-btn" onclick="event.stopPropagation(); window.__toggleLeaderboardRecap(this)">${isRecapOpen ? "Hide Recap ▴" : "ESPN Recap ▾"}</button>
        </div>
        <div class="box-drawer ${isRecapOpen ? "open" : ""}">${isRecapOpen ? cachedRecapHtml : ""}</div>
      </div>
    `
  };
}

function hydrateAllOpenSlots(rootEl = contentEl) {
  rootEl.querySelectorAll(".game-card, .tp-game-item").forEach(cardEl => {
    const drawer = cardEl.querySelector(".box-drawer.open");
    if (!drawer) return;
    const leaguePath = cardEl.dataset.league;
    const eventId = cardEl.dataset.eventId;
    const cacheKey = `${leaguePath}:${eventId}`;

    if (cardEl.dataset.boxTab === "highlights" && summaryCache.has(cacheKey)) {
      hydrateYouTubeSlot(drawer, summaryCache.get(cacheKey), leaguePath);
    } else if (cardEl.dataset.boxTab === "recap" && summaryCache.has(cacheKey)) {
      hydrateRecapSlot(drawer, summaryCache.get(cacheKey), leaguePath, eventId);
    } else if (openLeaderboardRecaps.has(cacheKey) && !recapCache.has(cacheKey)) {
      hydrateRecapSlot(drawer, summaryCache.get(cacheKey) || null, leaguePath, eventId, cardEl.dataset.eventName || "");
    }
  });
}

function getEmptyStatusMessage() {
  if (statusFilter === "live") return "No games are currently live right now.";
  if (statusFilter === "final") return "No finished games for this date yet.";
  return searchQuery ? `No games matched "${escapeHtml(searchQuery)}".` : "No events scheduled for this date.";
}

function renderCurrentScoreboard() {
  const league = leagueMap[currentLeague];
  let eventsToShow = lastEvents.filter(ev => isEventOnSelectedDate(ev, league));
  if (league?.allLabel && collegeFilter === "top25") eventsToShow = eventsToShow.filter(isTop25Event);

  if (eventsToShow.length === 0) {
    updateStatusCounts([]);
    contentEl.innerHTML = `<div class="empty">No events scheduled for this date.</div>`;
    return;
  }

  if (league.type === "leaderboard") {
    const allCards = eventsToShow
      .map(ev => renderLeaderboardCard(ev, currentLeague, false, ev.__tourPath || currentLeague))
      .filter(c => c.html);
    updateStatusCounts(allCards);
    const filtered = filterCardsByStatus(allCards);
    filtered.sort((a, b) => Number(b.isMajor || false) - Number(a.isMajor || false) || getStatePriority(a.state) - getStatePriority(b.state));
    contentEl.innerHTML = filtered.length
      ? filtered.map(c => c.html).join("")
      : `<div class="empty">${getEmptyStatusMessage()}</div>`;
    hydrateAllOpenSlots(); hydrateRedditPills(); hydrateLiveOdds();
    return;
  }

  const allCards = eventsToShow.map((ev, idx) => ({ ...renderTeamCard(ev, currentLeague, false), idx })).filter(c => c.html);
  updateStatusCounts(allCards);
  const filtered = filterCardsByStatus(allCards);

  if (filtered.length === 0) {
    contentEl.innerHTML = `<div class="empty">${getEmptyStatusMessage()}</div>`;
    return;
  }

  filtered.sort((a, b) => Number(b.isPinned) - Number(a.isPinned) || getStatePriority(a.state) - getStatePriority(b.state) || a.idx - b.idx);
  contentEl.innerHTML = filtered.map(c => c.html).join("");
  hydrateAllOpenSlots(); hydrateRedditPills(); hydrateLiveOdds();
}

/* ---------- MY TEAMS & UNIVERSAL TEAM SCHEDULE FETCHER ---------- */
function eventMatchesFav(event, fav) {
  const comps = event?.competitions?.[0]?.competitors || [];
  return comps.some(c => matchesFav(fav, c?.team?.id, [
    c?.team?.shortDisplayName, c?.team?.displayName, c?.team?.abbreviation, c?.team?.name
  ]));
}

function isEventToday(ev) {
  if (!ev?.date) return false;
  const dt = new Date(ev.date);
  return !Number.isNaN(dt.getTime()) && formatLocalDateKey(dt) === formatLocalDateKey(new Date());
}

function pickBestEventForTeam(events) {
  if (!events || events.length === 0) return null;

  const liveEvents = events.filter(ev => getEventState(ev) === "in");
  if (liveEvents.length > 0) return liveEvents[0];

  const upcomingToday = events
    .filter(ev => getEventState(ev) === "pre" && isEventToday(ev))
    .sort((a, b) => new Date(a.date || 0) - new Date(b.date || 0));
  if (upcomingToday.length > 0) return upcomingToday[0];

  const postEvents = events
    .filter(ev => getEventState(ev) === "post")
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
  if (postEvents.length > 0) return postEvents[0];

  const preEvents = events
    .filter(ev => getEventState(ev) === "pre")
    .sort((a, b) => new Date(a.date || 0) - new Date(b.date || 0));
  return preEvents[0] || null;
}

async function fetchTeamScheduleCached(leaguePath, teamId, forceFresh = false) {
  const key = `${leaguePath}:${teamId}`;
  const cached = teamScheduleCache.get(key);
  if (!forceFresh && cached && (Date.now() - cached.ts < 600000)) {
    return cached.events;
  }

  const urls = [];
  if (leaguePath.startsWith("soccer/")) {
    urls.push(
      `https://site.api.espn.com/apis/site/v2/sports/${leaguePath}/teams/${teamId}/schedule`,
      `https://site.api.espn.com/apis/site/v2/sports/${leaguePath}/teams/${teamId}/schedule?fixture=true`,
      `https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/${teamId}/schedule`,
      `https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/${teamId}/schedule?fixture=true`
    );
  } else {
    urls.push(`https://site.api.espn.com/apis/site/v2/sports/${leaguePath}/teams/${teamId}/schedule`);
  }

  const seen = new Set();
  const merged = [];

  try {
    const results = await Promise.allSettled(
      urls.map(async u => {
        const res = await fetch(u);
        if (!res.ok) return [];
        const data = await res.json();
        return Array.isArray(data.events) ? data.events : [];
      })
    );

    results.forEach(r => {
      if (r.status !== "fulfilled") return;
      r.value.forEach(ev => {
        const idKey = ev?.id ? String(ev.id) : `${ev?.date || ""}|${ev?.name || ""}`;
        if (!idKey || seen.has(idKey)) return;
        seen.add(idKey);
        merged.push(ev);
      });
    });

    if (merged.length === 0 && leagueMap[leaguePath]) {
      const recent = await fetchRecentLeagueScoreboardCached(leagueMap[leaguePath], forceFresh);
      recent.forEach(ev => {
        const comps = ev?.competitions?.[0]?.competitors || [];
        if (comps.some(c => String(c?.team?.id) === String(teamId))) {
          const idKey = String(ev.id);
          if (!seen.has(idKey)) {
            seen.add(idKey);
            merged.push(ev);
          }
        }
      });
    }

    merged.sort((a, b) => new Date(a.date || 0) - new Date(b.date || 0));
    teamScheduleCache.set(key, { ts: Date.now(), events: merged });
    return merged;
  } catch {
    return [];
  }
}

async function fetchRecentLeagueScoreboardCached(league, forceFresh = false) {
  const cached = recentScoreboardCache.get(league.path);
  if (!forceFresh && cached && (Date.now() - cached.ts < 600000)) {
    return cached.events;
  }
  try {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - 14);
    const base = `https://site.api.espn.com/apis/site/v2/sports/${league.path}/scoreboard`;
    const params = new URLSearchParams(league.queryParams || "");
    params.set("dates", `${formatYYYYMMDD(start)}-${formatYYYYMMDD(end)}`);
    params.set("limit", "400");
    const res = await fetch(`${base}?${params.toString()}`);
    if (!res.ok) return [];
    const data = await res.json();
    const events = data.events || [];
    recentScoreboardCache.set(league.path, { ts: Date.now(), events });
    return events;
  } catch {
    return [];
  }
}

function renderCombinedScoreboard() {
  const activeLeagues = getActiveFavLeagues();
  if (activeLeagues.length === 0) {
    updateStatusCounts([]);
    contentEl.innerHTML = `<div class="empty">No teams or players pinned yet.<br/>Switch to any league and tap <strong>☆</strong>, or tap <strong>★ Pins</strong> above.</div>`;
    return;
  }

  const matchedCards = [];
  lastCombinedItems.forEach(({ league, event }) => {
    const card = league.type === "leaderboard"
      ? renderLeaderboardCard(event, league.path, true, event.__tourPath || league.path)
      : renderTeamCard(event, league.path, true, true);
    if (card.isPinned && card.html) {
      matchedCards.push(card);
    }
  });

  updateStatusCounts(matchedCards);
  const filtered = filterCardsByStatus(matchedCards);

  const myTeamsPriority = (st) => (st === "in" ? 0 : st === "pre" ? 1 : 2);
  filtered.sort((a, b) => {
    const pDiff = myTeamsPriority(a.state) - myTeamsPriority(b.state);
    if (pDiff !== 0) return pDiff;
    if (a.state === "pre") return a.eventTime - b.eventTime;
    return b.eventTime - a.eventTime;
  });

  if (filtered.length === 0) {
    const msg = statusFilter === "live"
      ? "None of your pinned teams are currently live."
      : statusFilter === "final"
        ? "No recent finished results found for your pinned teams."
        : searchQuery
          ? `No pinned games matched "${escapeHtml(searchQuery)}".`
          : "No recent results found for your pinned teams or players yet.";
    contentEl.innerHTML = `<div class="empty">${msg}</div>`;
    return;
  }

  contentEl.innerHTML = filtered.map(c => c.html).join("");
  hydrateAllOpenSlots(); hydrateRedditPills(); hydrateLiveOdds();
}

async function loadCombinedScores(silent = false) {
  const activeLeagues = getActiveFavLeagues();
  if (activeLeagues.length === 0) {
    lastCombinedItems = [];
    renderCombinedScoreboard();
    return;
  }
  if (!silent) contentEl.innerHTML = `<div class="empty">Loading latest results for your pinned teams...</div>`;

  const [todayResults] = await Promise.all([
    Promise.allSettled(
      activeLeagues.map(async league => {
        if (league.path === "golf/pga") {
          const [pgaRes, eurRes] = await Promise.allSettled([
            fetch(getScoreboardUrl({ path: "golf/pga", type: "leaderboard" }, true)).then(r => r.json()),
            fetch(getScoreboardUrl({ path: "golf/eur", type: "leaderboard" }, true)).then(r => r.json())
          ]);
          const merged = [
            ...(pgaRes.status === "fulfilled" ? (pgaRes.value.events || []).map(ev => ({ ...ev, __tourPath: "golf/pga" })) : []),
            ...(eurRes.status === "fulfilled" ? (eurRes.value.events || []).map(ev => ({ ...ev, __tourPath: "golf/eur" })) : [])
          ];
          return { league, events: deduplicateGolfEvents(merged.map(ev => ({ event: ev }))).map(x => x.event) };
        }
        const res = await fetch(getScoreboardUrl(league, true));
        const data = await res.json();
        return { league, events: data.events || [] };
      })
    ),
    silent ? refreshOpenDrawerSummaries() : Promise.resolve()
  ]);

  const todayByLeague = new Map();
  todayResults.forEach(r => {
    if (r.status === "fulfilled") todayByLeague.set(r.value.league.path, r.value.events);
  });

  const resolvedItems = [];
  const seenEventKeys = new Set();
  const addUniqueEvent = (league, event) => {
    if (!event) return;
    const key = `${league.path}:${event.id}`;
    if (seenEventKeys.has(key)) return;
    seenEventKeys.add(key);
    resolvedItems.push({ league, event });
  };

  const extraJobs = [];

  activeLeagues.forEach(league => {
    const todayEvents = todayByLeague.get(league.path) || [];

    if (league.type === "leaderboard") {
      todayEvents.forEach(ev => addUniqueEvent(league, ev));
      return;
    }

    const favs = getLeagueFavs(league.path);
    favs.forEach(fav => {
      const todayMatches = todayEvents.filter(ev => eventMatchesFav(ev, fav));

      const liveNow = todayMatches.find(ev => getEventState(ev) === "in");
      if (liveNow) {
        addUniqueEvent(league, liveNow);
        return;
      }

      const upcomingToday = todayMatches
        .filter(ev => getEventState(ev) === "pre" && isEventToday(ev))
        .sort((a, b) => new Date(a.date || 0) - new Date(b.date || 0))[0];
      if (upcomingToday) {
        addUniqueEvent(league, upcomingToday);
        return;
      }

      const finishedToday = todayMatches.find(ev => getEventState(ev) === "post" && isEventToday(ev));
      if (finishedToday) {
        addUniqueEvent(league, finishedToday);
        return;
      }

      extraJobs.push((async () => {
        let candidates = [];
        if (fav.id) {
          candidates = await fetchTeamScheduleCached(league.path, fav.id, false);
        } else {
          const recent = await fetchRecentLeagueScoreboardCached(league, false);
          candidates = recent.filter(ev => eventMatchesFav(ev, fav));
        }
        const best = pickBestEventForTeam(candidates) || todayMatches[0] || null;
        if (best) addUniqueEvent(league, best);
      })());
    });
  });

  await Promise.allSettled(extraJobs);
  lastCombinedItems = resolvedItems;
  renderCombinedScoreboard();
}

/* ---------- ALL LIVE EVENTS BROKEN DOWN BY SPORT ---------- */
function isEventLive(event) {
  if (event?.status?.type?.state === "in") return true;
  return (event?.competitions || []).some(c => c?.status?.type?.state === "in");
}

function renderAllLiveScoreboard() {
  const dataByPath = Object.fromEntries(lastAllLiveData.map(d => [d.league.path, d.events]));
  const ordered = getOrderedLeagues();
  const sectionsHtml = [];

  ordered.forEach(league => {
    const events = dataByPath[league.path] || [];
    const liveEvents = events.filter(isEventLive);
    if (liveEvents.length === 0) return;

    const cards = liveEvents.map((ev, idx) => {
      const card = league.type === "leaderboard"
        ? renderLeaderboardCard(ev, league.path, false, ev.__tourPath || league.path)
        : renderTeamCard(ev, league.path, false);
      return { ...card, idx };
    }).filter(c => c.html && c.state === "in");

    if (cards.length === 0) return;
    cards.sort((a, b) => Number(b.isMajor || false) - Number(a.isMajor || false) || Number(b.isPinned) - Number(a.isPinned) || a.idx - b.idx);

    sectionsHtml.push(`
      <div class="live-sport-header">
        <span class="live-sport-title">${escapeHtml(league.label)}</span>
        <span class="live-sport-count">● ${cards.length} Live</span>
      </div>
      ${cards.map(c => c.html).join("")}
    `);
  });

  if (sectionsHtml.length === 0) {
    contentEl.innerHTML = `<div class="empty">${searchQuery ? `No live events matched "${escapeHtml(searchQuery)}".` : "No events are currently live across any sport right now."}</div>`;
    return;
  }

  contentEl.innerHTML = sectionsHtml.join("");
  hydrateAllOpenSlots(); hydrateRedditPills(); hydrateLiveOdds();
}

async function loadAllLiveScores(silent = false) {
  if (!silent) contentEl.innerHTML = `<div class="empty">Checking live events across all sports...</div>`;
  const ordered = getOrderedLeagues();
  const [results] = await Promise.all([
    Promise.allSettled(
      ordered.map(async league => {
        if (league.path === "golf/pga") {
          const [pgaRes, eurRes] = await Promise.allSettled([
            fetch(getScoreboardUrl({ path: "golf/pga", type: "leaderboard" }, true)).then(r => r.json()),
            fetch(getScoreboardUrl({ path: "golf/eur", type: "leaderboard" }, true)).then(r => r.json())
          ]);
          const merged = [
            ...(pgaRes.status === "fulfilled" ? (pgaRes.value.events || []).map(ev => ({ ...ev, __tourPath: "golf/pga" })) : []),
            ...(eurRes.status === "fulfilled" ? (eurRes.value.events || []).map(ev => ({ ...ev, __tourPath: "golf/eur" })) : [])
          ];
          return { league, events: deduplicateGolfEvents(merged.map(ev => ({ event: ev }))).map(x => x.event) };
        }
        const res = await fetch(getScoreboardUrl(league, true));
        const data = await res.json();
        return { league, events: data.events || [] };
      })
    ),
    silent ? refreshOpenDrawerSummaries() : Promise.resolve()
  ]);
  lastAllLiveData = results.filter(r => r.status === "fulfilled").map(r => r.value);
  renderAllLiveScoreboard();
}

async function refreshOpenDrawerSummaries() {
  if (openDrawers.size === 0) return;
  const tasks = Array.from(openDrawers.keys()).map(key => {
    const [leaguePath, eventId] = key.split(":");
    return fetchSummary(leaguePath, eventId).catch(() => null);
  });
  await Promise.allSettled(tasks);
}

async function loadScores(silent = false) {
  const league = leagueMap[currentLeague];
  if (!silent) contentEl.innerHTML = `<div class="empty">Loading scores...</div>`;
  try {
    if (currentLeague === "golf/pga") {
      const tours = golfTourFilter === "pga"
        ? [{ path: "golf/pga", type: "leaderboard" }]
        : golfTourFilter === "eur"
          ? [{ path: "golf/eur", type: "leaderboard" }]
          : [{ path: "golf/pga", type: "leaderboard" }, { path: "golf/eur", type: "leaderboard" }];

      const [results] = await Promise.all([
        Promise.allSettled(tours.map(async t => {
          const res = await fetch(getScoreboardUrl(t));
          const data = await res.json();
          return (data.events || []).map(ev => ({ ...ev, __tourPath: t.path }));
        })),
        silent ? refreshOpenDrawerSummaries() : Promise.resolve()
      ]);

      const combined = [];
      results.forEach(r => { if (r.status === "fulfilled") combined.push(...r.value); });
      lastEvents = deduplicateGolfEvents(combined.map(ev => ({ event: ev }))).map(x => x.event);
      renderCurrentScoreboard();
      return;
    }

    if (currentLeague === "football/college-football") {
      const baseUrl = getScoreboardUrl(league);
      const sep = baseUrl.includes("?") ? "&" : "?";
      const fetchJsonSafe = (u) => fetch(u)
        .then(r => (r.ok ? r.json() : { events: [] }))
        .catch(() => ({ events: [] }));

      const [regData, postData] = await Promise.all([
        fetchJsonSafe(`${baseUrl}${sep}seasontype=2`),
        fetchJsonSafe(`${baseUrl}${sep}seasontype=3`),
        silent ? refreshOpenDrawerSummaries() : Promise.resolve()
      ]);

      let combined = [...(regData.events || []), ...(postData.events || [])];

      if (combined.length === 0) {
        const ym = formatYYYYMMDD(getSelectedDateObj()).slice(0, 6);
        const monthUrl = `https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?groups=80&limit=400&dates=${ym}`;
        const [mReg, mPost] = await Promise.all([
          fetchJsonSafe(`${monthUrl}&seasontype=2`),
          fetchJsonSafe(`${monthUrl}&seasontype=3`)
        ]);
        combined = [...(mReg.events || []), ...(mPost.events || [])];
      }

      const seen = new Set();
      lastEvents = combined.filter(ev => {
        if (!ev?.id || seen.has(String(ev.id))) return false;
        seen.add(String(ev.id));
        return true;
      });
      renderCurrentScoreboard();
      return;
    }

    const [res] = await Promise.all([
      fetch(getScoreboardUrl(league)),
      silent ? refreshOpenDrawerSummaries() : Promise.resolve()
    ]);
    const data = await res.json();
    lastEvents = data.events || [];
    renderCurrentScoreboard();
  } catch {
    if (!silent) contentEl.innerHTML = `<div class="empty">Could not load scores. Try refreshing.</div>`;
  }
}

/* ---------- FULL-SCREEN TEAM PAGE (SCHEDULES FOR ALL LEAGUES + VERIFIED NATIVE NEWS) ---------- */
function updateTeamFollowBtn() {
  if (!activeTeamPage) return;
  const fav = isFavorited(activeTeamPage.leaguePath, activeTeamPage.teamId, [activeTeamPage.name, activeTeamPage.fullName]);
  tpFollowBtnEl.textContent = fav ? "★ Following" : "Follow";
  tpFollowBtnEl.classList.toggle("following", fav);
}

navRawClosers.team = function() {
  teamPageEl.classList.remove("open");
  activeTeamPage = null;
};
window.__closeTeamPage = function() { navRequestClose("team"); };

window.__toggleTeamPageFollow = function() {
  if (!activeTeamPage) return;
  toggleFavorite(activeTeamPage.leaguePath, activeTeamPage.teamId, activeTeamPage.name, [activeTeamPage.fullName]);
  updateTeamFollowBtn();
  renderTeamSearchResults();
};

window.__openTeamPage = async function(btn) {
  const leaguePath = btn.dataset.league;
  const teamId = btn.dataset.teamId;
  if (!leaguePath || !teamId) return;

  activeTeamPage = {
    leaguePath,
    teamId,
    name: btn.dataset.teamName || "Team",
    fullName: btn.dataset.teamFull || btn.dataset.teamName || "Team",
    logo: btn.dataset.teamLogo || "",
    tab: "scores"
  };

  tpNameEl.textContent = activeTeamPage.name;
  tpSubEl.textContent = "Loading...";
  tpHeroEl.style.setProperty("--team-color", "#1c3b57");
  if (activeTeamPage.logo) {
    tpWatermarkEl.src = activeTeamPage.logo;
    tpWatermarkEl.style.display = "block";
  } else {
    tpWatermarkEl.style.display = "none";
  }
  updateTeamFollowBtn();
  document.querySelectorAll("#tp-tabs button").forEach(b => b.classList.toggle("active", b.dataset.tpTab === "scores"));
  teamPageEl.classList.add("open");
  navOpenLayer("team");
  teamPageEl.scrollTop = 0;

  const metaKey = `${leaguePath}:${teamId}`;
  let teamInfo = teamDetailCache.get(metaKey);
  if (!teamInfo) {
    try {
      let res = await fetch(`https://site.api.espn.com/apis/site/v2/sports/${leaguePath}/teams/${teamId}`);
      if (!res.ok && leaguePath.startsWith("soccer/")) {
        res = await fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/${teamId}`);
      }
      if (res.ok) {
        const json = await res.json();
        teamInfo = json.team || null;
        if (teamInfo) teamDetailCache.set(metaKey, teamInfo);
      }
    } catch {}
  }

  if (teamInfo && activeTeamPage && activeTeamPage.teamId === teamId) {
    if (teamInfo.color) tpHeroEl.style.setProperty("--team-color", `#${teamInfo.color}`);
    const logo = teamInfo.logos?.[0]?.href || activeTeamPage.logo;
    if (logo) { tpWatermarkEl.src = logo; tpWatermarkEl.style.display = "block"; }
    const rec = teamInfo.record?.items?.[0]?.summary || "";
    const standing = teamInfo.standingSummary || "";
    tpSubEl.textContent = [rec, standing].filter(Boolean).join(" · ") || (leagueMap[leaguePath]?.label || "");
  } else {
    tpSubEl.textContent = leagueMap[leaguePath]?.label || "";
  }

  window.__switchTeamTab("scores");
};


/* Team-specific news, shared by the team page landing section and News tab.
   Same rules as the main News feed: team search feed + league RSS filtered
   to the team + ESPN team news, deduped, newest first, read in-app. */
const teamNewsCache = new Map(); // league:team -> {at, articles}
async function fetchTeamNewsArticles(leaguePath, teamId, name, fullName) {
  const key = `${leaguePath}:${teamId}`;
  const cached = teamNewsCache.get(key);
  if (cached && Date.now() - cached.at < 10 * 60 * 1000) return cached.articles;
  const league = leagueMap[leaguePath] || { path: leaguePath, label: "", rss: [] };
  const leagueLabel = league.label || "";
  const teamFavs = [{ name }, ...(fullName && fullName !== name ? [{ name: fullName }] : [])];
  const jobs = [
    fetchRssFeed(buildTeamSearchFeed(fullName || name, league), leagueLabel, 6),
    ...(league.rss || []).map(feed =>
      fetchRssFeed(feed, leagueLabel, 8).then(items =>
        items.filter(item => {
          const blob = `${item.title} ${item.description}`.toLowerCase();
          return teamFavs.some(f => articleMatchesFav(blob, f));
        })
      )
    ),
    fetchEspnTeamNews(leaguePath, teamId, leagueLabel)
  ];
  const results = await Promise.allSettled(jobs);
  const seen = new Set();
  const combined = [];
  results.forEach(r => {
    if (r.status !== "fulfilled") return;
    r.value.forEach(item => {
      const k = item.link || item.title;
      if (!k || seen.has(k)) return;
      seen.add(k);
      combined.push(item);
    });
  });
  combined.sort((a, b) => new Date(b.pubDate || 0) - new Date(a.pubDate || 0));
  const articles = combined.slice(0, 25);
  teamNewsCache.set(key, { at: Date.now(), articles });
  return articles;
}
function renderTeamNewsCards(articles) {
  return articles.map((a, idx) => `
        <div class="news-card" role="button" tabindex="0" onclick="window.__openTeamNewsModal(${idx})">
          ${a.image ? `<img src="${escapeHtml(a.image)}" alt="" loading="lazy" />` : ""}
          <div class="news-body">
            <div class="news-headline">${escapeHtml(a.title || "Untitled")}</div>
            ${a.description ? `<p class="news-desc">${escapeHtml(a.description)}</p>` : ""}
            <div class="news-meta">
              <span class="source-pill">${escapeHtml(a.source || "News")}</span>
              <span>${escapeHtml(formatTimeAgo(a.pubDate))}</span>
            </div>
          </div>
        </div>
      `).join("");
}
async function fillTeamNewsSection() {
  const slot = document.getElementById("tp-team-news");
  if (!slot || !activeTeamPage) return;
  const { leaguePath, teamId, name, fullName } = activeTeamPage;
  try {
    const articles = await fetchTeamNewsArticles(leaguePath, teamId, name, fullName);
    if (!activeTeamPage || activeTeamPage.tab !== "scores" || activeTeamPage.teamId !== teamId) return;
    const liveSlot = document.getElementById("tp-team-news");
    if (!liveSlot) return;
    if (!articles.length) { liveSlot.innerHTML = ""; return; }
    displayedTeamNewsArticles = articles.slice(0, 6);
    liveSlot.innerHTML = `
      <div class="tp-news-heading">Latest ${escapeHtml(name)} News</div>
      ${renderTeamNewsCards(displayedTeamNewsArticles)}
      <button type="button" class="tp-news-more" onclick="window.__switchTeamTab('news')">All ${escapeHtml(name)} news ›</button>`;
  } catch {
    const liveSlot = document.getElementById("tp-team-news");
    if (liveSlot) liveSlot.innerHTML = "";
  }
}

window.__switchTeamTab = async function(tab) {
  if (!activeTeamPage) return;
  activeTeamPage.tab = tab;
  document.querySelectorAll("#tp-tabs button").forEach(b => b.classList.toggle("active", b.dataset.tpTab === tab));
  tpBodyEl.innerHTML = `<div class="empty" style="padding:28px 0;">Loading ${escapeHtml(tab)}...</div>`;

  const { leaguePath, teamId, name, fullName } = activeTeamPage;

  if (tab === "scores") {
    const events = await fetchTeamScheduleCached(leaguePath, teamId, false);
    if (!activeTeamPage || activeTeamPage.tab !== "scores") return;
    if (!events.length) {
      tpBodyEl.innerHTML = `<div class="empty">No schedule available for this team yet.</div><div id="tp-team-news"></div>`;
      fillTeamNewsSection();
      return;
    }

    const liveOrNext = events.filter(e => getEventState(e) !== "post");
    const completed = events.filter(e => getEventState(e) === "post").reverse();
    const ordered = [...liveOrNext.slice(0, 5), ...completed, ...liveOrNext.slice(5)];

    const rowsHtml = ordered.map(ev => {
      const comp = ev.competitions?.[0];
      const comps = comp?.competitors || [];
      const away = comps.find(c => c.homeAway === "away") || comps[0];
      const home = comps.find(c => c.homeAway === "home") || comps[1];
      const st = getEventState(ev);
      const statusObj = ev.status || comp?.status;
      const wk = ev.week?.text || ev.league?.shortName || ev.league?.name || "";
      const dt = formatEventShortDate(ev.date);
      const tv = (comp?.broadcasts?.[0]?.media?.shortName || comp?.broadcasts?.[0]?.names?.[0] || "");
      const timeStr = st === "in"
        ? `<div class="live-txt">● ${escapeHtml(statusObj?.type?.shortDetail || "LIVE")}</div>`
        : st === "post"
          ? `<div>Final</div><div>${escapeHtml(dt)}</div>`
          : `<div>${escapeHtml(statusObj?.type?.shortDetail || dt)}</div>${tv ? `<div>${escapeHtml(tv)}</div>` : ""}`;

      const renderLine = (c) => {
        const tName = c?.team?.shortDisplayName || c?.team?.displayName || "TBD";
        const tLogo = c?.team?.logos?.[0]?.href || c?.team?.logo || "";
        const isLoser = st === "post" && c?.winner === false;
        const val = st === "pre"
          ? (c?.record?.[0]?.displayValue || "")
          : (typeof c?.score === "object" ? (c.score?.displayValue ?? "-") : (c?.score ?? "-"));
        return `
          <div class="tp-team-line ${isLoser ? "loser" : ""}">
            <div class="tp-team-left">
              ${tLogo ? `<img src="${escapeHtml(tLogo)}" alt="" loading="lazy" />` : ""}
              <span class="tp-tname">${escapeHtml(tName)}</span>
            </div>
            <span class="tp-tval ${st === "pre" ? "rec" : ""}">${escapeHtml(val)}</span>
          </div>
        `;
      };

      const odds = comp?.odds?.[0];
      let oddsLine = "";
      if (st === "in" && ev.id) {
        // Live: hydrate the real live line; scoreboard odds are pregame.
        const lp = leaguePath.startsWith("soccer/")
          ? (ev.league?.slug ? `soccer/${ev.league.slug}` : leaguePath)
          : leaguePath;
        oddsLine = `<div class="odds-strip odds-strip-live" data-live-odds="${escapeHtml(lp)}:${escapeHtml(ev.id)}" data-away-abbr="${escapeHtml(away?.team?.abbreviation || "Away")}" data-home-abbr="${escapeHtml(home?.team?.abbreviation || "Home")}"><span class="odds-label">● Live Odds</span> <span class="live-odds-value">…</span></div>`;
      } else if (st === "pre" && odds) {
        const parts = [];
        if (odds.details) parts.push(`Spread: ${odds.details}`);
        if (odds.overUnder !== undefined) parts.push(`Total: ${odds.overUnder}`);
        if (parts.length) oddsLine = `<div class="tp-odds-box">${escapeHtml(parts.join(" · "))}</div>`;
      }

      const eventLeaguePath = leaguePath.startsWith("soccer/")
        ? (ev.league?.slug ? `soccer/${ev.league.slug}` : leaguePath)
        : leaguePath;
      const cacheKey = `${eventLeaguePath}:${ev.id}`;
      const openState = openDrawers.get(cacheKey);
      const drawerOpenClass = openState ? "open" : "";
      const drawerInnerHtml = (openState && summaryCache.has(cacheKey))
        ? renderBoxScoreHtml(summaryCache.get(cacheKey), eventLeaguePath, openState.tab, openState.playerTeam, openState.playsMode, ev.id)
        : "";

      return `
        <div
          class="tp-game-item ${ev.id ? "clickable" : ""}"
          data-event-id="${escapeHtml(ev.id || "")}"
          data-league="${escapeHtml(eventLeaguePath)}"
          data-state="${escapeHtml(st)}"
          data-box-tab="${escapeHtml(openState?.tab || "")}"
        >
          ${wk ? `<div class="tp-week-lbl">${escapeHtml(wk)}</div>` : ""}
          <div class="tp-match-grid">
            <div class="tp-teams-col">${renderLine(away)}${renderLine(home)}</div>
            <div class="tp-meta-col">${timeStr}</div>
          </div>
          ${oddsLine}
          ${ev.id ? `<div class="tp-tap-hint">${st === "post" ? "Recap & Stats ▾" : "Details ▾"}</div>` : ""}
          <div class="box-drawer ${drawerOpenClass}">${drawerInnerHtml}</div>
        </div>
      `;
    }).join("");

    tpBodyEl.innerHTML = `<div class="tp-sched-card"><div class="tp-sched-heading">Schedule & Results</div>${rowsHtml}</div><div id="tp-team-news"><div class="tp-news-heading">Latest ${escapeHtml(name)} News</div><div class="empty" style="padding:18px 0;">Loading team news...</div></div>`;
    hydrateAllOpenSlots(tpBodyEl);
    hydrateLiveOdds(tpBodyEl);
    fillTeamNewsSection();
    return;
  }

  if (tab === "news") {
    try {
      const articles = await fetchTeamNewsArticles(leaguePath, teamId, name, fullName);
      if (!activeTeamPage || activeTeamPage.tab !== "news") return;
      if (!articles.length) {
        displayedTeamNewsArticles = [];
        tpBodyEl.innerHTML = `<div class="empty">No readable in-app news found for ${escapeHtml(name)}.</div>`;
        return;
      }
      displayedTeamNewsArticles = articles;
      tpBodyEl.innerHTML = renderTeamNewsCards(displayedTeamNewsArticles);
    } catch {
      tpBodyEl.innerHTML = `<div class="empty">Could not load team news right now.</div>`;
    }
    return;
  }

  if (tab === "standings") {
    try {
      const groups = await fetchStandingsGroups(leaguePath, false);
      if (!activeTeamPage || activeTeamPage.tab !== "standings") return;
      const matching = groups.filter(g => (g.entries || []).some(e => String(e.team?.id) === String(teamId)));
      const toShow = matching.length ? matching : groups.slice(0, 2);
      tpBodyEl.innerHTML = toShow.map(g => renderStandingsCard(g, leaguePath, false)).join("") || `<div class="empty">Standings not available.</div>`;
    } catch {
      tpBodyEl.innerHTML = `<div class="empty">Could not load standings.</div>`;
    }
    return;
  }

  if (tab === "stats") {
    try {
      const res = await fetch(`https://site.api.espn.com/apis/site/v2/sports/${leaguePath}/teams/${teamId}/statistics`);
      const data = res.ok ? await res.json() : null;
      if (!activeTeamPage || activeTeamPage.tab !== "stats") return;
      const cats = data?.results?.stats?.categories || data?.splits?.categories || [];
      if (!cats.length) {
        tpBodyEl.innerHTML = `<div class="empty">Season team stats are not available yet.</div>`;
        return;
      }
      tpBodyEl.innerHTML = cats.slice(0, 6).map(cat => `
        <div class="standings-card">
          <div class="standings-title" style="margin-bottom:10px;">${escapeHtml(cat.displayName || cat.name || "Stats")}</div>
          <div class="pstat-grid">
            ${(cat.stats || []).slice(0, 9).map(s => `
              <div class="pstat-tile">
                <div class="pstat-val">${escapeHtml(s.displayValue ?? "-")}</div>
                <div class="pstat-lbl">${escapeHtml(s.shortDisplayName || s.abbreviation || s.displayName || "")}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `).join("");
    } catch {
      tpBodyEl.innerHTML = `<div class="empty">Could not load team stats.</div>`;
    }
    return;
  }

  if (tab === "roster") {
    try {
      const res = await fetch(`https://site.api.espn.com/apis/site/v2/sports/${leaguePath}/teams/${teamId}/roster`);
      const data = res.ok ? await res.json() : null;
      if (!activeTeamPage || activeTeamPage.tab !== "roster") return;
      const groups = data?.athletes || [];
      if (!groups.length) {
        tpBodyEl.innerHTML = `<div class="empty">Roster not available right now.</div>`;
        return;
      }
      const normalized = groups[0]?.items ? groups : [{ position: "Roster", items: groups }];
      tpBodyEl.innerHTML = normalized.map(grp => `
        <div class="standings-card">
          <div class="standings-title" style="margin-bottom:8px;">${escapeHtml(grp.position || "Players")}</div>
          ${(grp.items || []).map(p => `
            <div class="tp-roster-row">
              ${p.headshot?.href ? `<img class="tp-roster-img" src="${escapeHtml(p.headshot.href)}" alt="" loading="lazy" />` : ""}
              <div style="flex:1;min-width:0;">
                <button
                  type="button"
                  class="player-link-btn"
                  data-league="${escapeHtml(leaguePath)}"
                  data-athlete-id="${escapeHtml(p.id || "")}"
                  data-athlete-name="${escapeHtml(p.fullName || p.displayName || "")}"
                  data-athlete-pos="${escapeHtml(p.position?.abbreviation || "")}"
                  data-team-name="${escapeHtml(name)}"
                  data-headshot="${escapeHtml(p.headshot?.href || "")}"
                  onclick="window.__openPlayerModal(this)"
                >${escapeHtml(p.fullName || p.displayName || "Player")}</button>
                <div style="font-size:0.74rem;color:var(--text-sec);">${escapeHtml([p.jersey ? `#${p.jersey}` : "", p.position?.abbreviation || "", p.displayHeight || "", p.displayWeight || ""].filter(Boolean).join(" · "))}</div>
              </div>
            </div>
          `).join("")}
        </div>
      `).join("");
    } catch {
      tpBodyEl.innerHTML = `<div class="empty">Could not load roster.</div>`;
    }
    return;
  }

  if (tab === "depth") {
    try {
      const res = await fetch(`https://site.api.espn.com/apis/site/v2/sports/${leaguePath}/teams/${teamId}/depthcharts`);
      const data = res.ok ? await res.json() : null;
      if (!activeTeamPage || activeTeamPage.tab !== "depth") return;
      const items = data?.items || [];
      if (!items.length) {
        tpBodyEl.innerHTML = `<div class="empty">Depth chart is not published for this team/league.</div>`;
        return;
      }
      tpBodyEl.innerHTML = items.map(unit => {
        const positions = Object.values(unit.positions || {});
        return `
          <div class="standings-card">
            <div class="standings-title" style="margin-bottom:8px;">${escapeHtml(unit.name || "Depth Chart")}</div>
            <table class="player-table">
              <thead><tr><th>Pos</th><th>Starter</th><th>2nd</th></tr></thead>
              <tbody>
                ${positions.map(pos => {
                  const aths = pos.athletes || [];
                  return `
                    <tr>
                      <td>${escapeHtml(pos.position?.abbreviation || "")}</td>
                      <td style="text-align:right;">${escapeHtml(aths[0]?.displayName || "-")}</td>
                      <td style="text-align:right;color:var(--text-sec);">${escapeHtml(aths[1]?.displayName || "-")}</td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        `;
      }).join("");
    } catch {
      tpBodyEl.innerHTML = `<div class="empty">Depth chart is not available for this league.</div>`;
    }
  }
};

/* ---------- MULTI-SOURCE NEWS (VERIFIED NATIVE IN-APP ARTICLES ONLY) ---------- */
async function fetchJsonWithTimeout(url, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchRssFeed(feed, leagueLabel, limit = 8) {
  const apiUrl = `${NEWS_WORKER_URL}/rss?url=${encodeURIComponent(feed.url)}&verify=1&limit=${limit}`;
  const data = await fetchJsonWithTimeout(apiUrl, 12000);
  if (!data || data.status !== "ok" || !Array.isArray(data.items)) return [];

  return data.items
    .filter(item => item.readable && item.articleHtml && stripHtml(item.articleHtml).length >= 450)
    .map(item => ({
      title: stripHtml(item.title),
      description: stripHtml(item.description).slice(0, 180),
      contentHtml: item.content || item.description || "",
      articleHtml: item.articleHtml,
      link: item.link,
      pubDate: item.pubDate,
      image: item.thumbnail || item.enclosure?.link || "",
      source: (feed.useItemSource && item.source) ? item.source : (feed.source || item.source || "News"),
      leagueLabel
    }))
    .filter(item => item.title && item.link && !isGamblingAd(item));
}

function buildTeamSearchFeed(favName, league) {
  const sportHint = {
    "football/college-football": "college football",
    "basketball/mens-college-basketball": "college basketball",
    "football/nfl": "NFL",
    "soccer/eng.1": "Premier League",
    "soccer/uefa.champions": "Champions League",
    "racing/f1": "F1",
    "golf/pga": "golf",
    "hockey/nhl": "NHL",
    "basketball/nba": "NBA",
    "baseball/mlb": "MLB",
    "baseball/college-baseball": "college baseball",
    "cricket/8048": "IPL cricket"
  }[league.path] || league.label;

  const q = `${favName} ${sportHint}`.trim();
  return {
    source: league.label,
    useItemSource: true,
    url: `https://www.bing.com/news/search?q=${encodeURIComponent(q)}&format=rss`
  };
}

function mapEspnArticleToNewsItem(a, leagueLabel) {
  return {
    title: stripHtml(a.headline || "Untitled"),
    description: stripHtml(a.description || "").slice(0, 180),
    contentHtml: a.story || a.description || "",
    articleHtml: a.story || "",
    link: toHttps(a.links?.web?.href || ""),
    pubDate: a.published || a.lastModified || "",
    image: a.images?.[0]?.url || "",
    source: "ESPN",
    leagueLabel,
    espnObj: a
  };
}

async function verifyEspnArticles(rawArticles, leagueLabel, maxItems = 6) {
  const candidates = (rawArticles || [])
    .filter(a => {
      if (!a || a.premium) return false;
      if ((a.type || "").toLowerCase() === "media") return false;
      const webUrl = toHttps(a?.links?.web?.href || "");
      if (/\/insider\//i.test(webUrl)) return false;
      return !isGamblingAd({ title: a.headline, description: a.description, link: webUrl });
    })
    .slice(0, maxItems);

  const verified = await Promise.allSettled(
    candidates.map(async a => {
      if (a.story && stripHtml(a.story).length >= 450) {
        return mapEspnArticleToNewsItem(a, leagueLabel);
      }
      const webUrl = toHttps(a?.links?.web?.href || "");
      const storyId = String(a?.id || extractEspnStoryId(webUrl) || "");
      const apiUrl = toHttps(
        a?.links?.api?.news?.href
        || a?.links?.api?.self?.href
        || (storyId ? `https://content.core.api.espn.com/v1/sports/news/${storyId}` : "")
      );
      if (!apiUrl) return null;
      const json = await fetchJsonWithTimeout(apiUrl, 5000);
      const full = json?.headlines?.[0] || json;
      if (!full?.story || stripHtml(full.story).length < 450) return null;
      const hydrated = {
        ...a,
        story: full.story,
        byline: full.byline || a.byline,
        images: (a.images && a.images.length) ? a.images : (full.images || [])
      };
      return mapEspnArticleToNewsItem(hydrated, leagueLabel);
    })
  );

  return verified
    .filter(r => r.status === "fulfilled" && r.value)
    .map(r => r.value);
}

function articleMatchesFav(textBlob, fav) {
  const full = (fav?.name || "").trim().toLowerCase();
  if (!full) return false;
  if (textBlob.includes(full)) return true;

  const ignore = new Set(["the", "and", "state", "city", "united", "fc", "sc", "cf", "ac", "real", "new", "san", "los", "las", "st", "saint", "north", "south", "east", "west", "bay", "university", "college", "tech"]);
  const tokens = full.split(/[\s\-.'’]+/).filter(w => w.length >= 4 && !ignore.has(w));
  if (tokens.length === 0) return false;
  const primary = tokens[tokens.length - 1];
  return textBlob.includes(primary) || tokens.some(t => t.length >= 5 && textBlob.includes(t));
}

async function fetchEspnTeamNews(leaguePath, teamId, leagueLabel) {
  const data = await fetchJsonWithTimeout(
    `https://site.api.espn.com/apis/site/v2/sports/${leaguePath}/news?team=${encodeURIComponent(teamId)}&limit=10`,
    6000
  );
  if (!data || !Array.isArray(data.articles)) return [];
  return verifyEspnArticles(data.articles, leagueLabel, 6);
}

function renderNewsCard(article, idx, showLeaguePill = false) {
  const timeAgo = formatTimeAgo(article.pubDate);
  return `
    <div class="news-card" role="button" tabindex="0" onclick="window.__openNewsModal(${idx})">
      ${article.image ? `<img src="${escapeHtml(article.image)}" alt="" loading="lazy" />` : ""}
      <div class="news-body">
        <div class="news-headline">${escapeHtml(article.title || "Untitled")}</div>
        ${article.description ? `<p class="news-desc">${escapeHtml(article.description)}</p>` : ""}
        <div class="news-meta">
          <span class="source-pill">${escapeHtml(article.source)}</span>
          ${showLeaguePill && article.leagueLabel ? `<span class="league-pill">${escapeHtml(article.leagueLabel)}</span>` : ""}
          <span>${escapeHtml(timeAgo)}</span>
        </div>
      </div>
    </div>
  `;
}

function renderNewsList(showLeaguePill) {
  const filtered = searchQuery
    ? lastNewsArticles.filter(a => matchesSearch(`${a.title} ${a.description} ${a.source} ${a.leagueLabel}`))
    : lastNewsArticles;
  displayedNewsArticles = filtered.slice(0, 30);
  contentEl.innerHTML = displayedNewsArticles.length
    ? displayedNewsArticles.map((a, idx) => renderNewsCard(a, idx, showLeaguePill)).join("")
    : `<div class="empty">${searchQuery ? `No headlines matched "${escapeHtml(searchQuery)}".` : "No readable in-app news stories available right now."}</div>`;
}

async function loadNews(silent = false) {
  const league = leagueMap[currentLeague];
  if (!silent) contentEl.innerHTML = `<div class="empty">Loading readable news...</div>`;

  const rssJobs = (league.rss || []).map(feed => fetchRssFeed(feed, league.label, 8));
  const espnJob = fetchEspnLeagueNews(league.path).then(list => verifyEspnArticles(list, league.label, 6));

  const results = await Promise.allSettled([...rssJobs, espnJob]);
  const seen = new Set();
  const articles = [];
  results.forEach(r => {
    if (r.status !== "fulfilled") return;
    r.value.forEach(item => {
      const key = item.link || item.title;
      if (!seen.has(key)) { seen.add(key); articles.push(item); }
    });
  });
  articles.sort((a, b) => new Date(b.pubDate || 0) - new Date(a.pubDate || 0));
  lastNewsArticles = articles;
  renderNewsList(false);
}

async function loadCombinedNews(silent = false) {
  const activeLeagues = getActiveFavLeagues();
  if (activeLeagues.length === 0) {
    lastNewsArticles = [];
    contentEl.innerHTML = `<div class="empty">Pin a few teams or players first to see a combined news feed here.</div>`;
    return;
  }
  if (!silent) contentEl.innerHTML = `<div class="empty">Loading readable news for your pinned teams...</div>`;

  try {
    const teamFeedJobs = [];
    const leagueFilterJobs = [];

    activeLeagues.forEach(league => {
      const favs = getLeagueFavs(league.path);

      favs.forEach(fav => {
        if (!fav?.name) return;
        const teamFeed = buildTeamSearchFeed(fav.name, league);
        teamFeedJobs.push(fetchRssFeed(teamFeed, league.label, 6));
      });

      (league.rss || []).forEach(feed => {
        leagueFilterJobs.push(
          fetchRssFeed(feed, league.label, 8).then(items => ({ favs, items }))
        );
      });
    });

    const [teamResults, leagueResults] = await Promise.all([
      Promise.allSettled(teamFeedJobs),
      Promise.allSettled(leagueFilterJobs)
    ]);

    const seen = new Set();
    const matched = [];
    const addItem = (item) => {
      const key = item.link || item.title;
      if (!key || seen.has(key)) return;
      seen.add(key);
      matched.push(item);
    };

    leagueResults.forEach(r => {
      if (r.status !== "fulfilled") return;
      const { favs, items } = r.value;
      items.forEach(item => {
        const textBlob = `${item.title} ${item.description}`.toLowerCase();
        if (favs.some(fav => articleMatchesFav(textBlob, fav))) {
          addItem(item);
        }
      });
    });

    teamResults.forEach(r => {
      if (r.status === "fulfilled") {
        r.value.slice(0, 5).forEach(addItem);
      }
    });

    matched.sort((a, b) => new Date(b.pubDate || 0) - new Date(a.pubDate || 0));
    lastNewsArticles = matched;
    renderNewsList(true);
  } catch {
    if (!silent) contentEl.innerHTML = `<div class="empty">Could not load pinned team news right now. Try refreshing.</div>`;
  }
}

/* ---------- GLOBAL TEAM SEARCH (ESPN SEARCH API) ---------- */
const teamSearchCache = new Map();
let teamSearchTimer = null;
let teamSearchSeq = 0;

function getSearchTeamResultsEl() {
  let el = document.getElementById("search-team-results");
  if (!el && searchWrapEl) {
    el = document.createElement("div");
    el.id = "search-team-results";
    el.className = "search-team-results";
    searchWrapEl.appendChild(el);
  }
  return el;
}

function mapEspnSearchItemToTeam(item) {
  const id = String(item?.id || "").trim();
  const fullName = item?.displayName || item?.name || "";
  if (!id || !fullName) return null;

  const sport = String(item?.sport || "").toLowerCase();
  const league = String(item?.league || "").toLowerCase();
  let leaguePath = sport && league ? `${sport}/${league}` : "";

  if (!leagueMap[leaguePath]) {
    const aliasMap = {
      "nfl": "football/nfl",
      "ncaaf": "football/college-football",
      "college-football": "football/college-football",
      "nba": "basketball/nba",
      "ncaam": "basketball/mens-college-basketball",
      "mens-college-basketball": "basketball/mens-college-basketball",
      "nhl": "hockey/nhl",
      "mlb": "baseball/mlb",
      "college-baseball": "baseball/college-baseball",
      "ncaabaseball": "baseball/college-baseball",
      "eng.1": "soccer/eng.1",
      "eng.2": "soccer/eng.1",
      "premier-league": "soccer/eng.1",
      "uefa.champions": "soccer/uefa.champions",
      "ipl": "cricket/8048",
      "8048": "cricket/8048",
      "indian-premier-league": "cricket/8048"
    };
    leaguePath = aliasMap[league] || (sport === "soccer" ? "soccer/eng.1" : "");
  }

  if (!leaguePath || !leagueMap[leaguePath]) return null;

  const logo = item?.image?.default || item?.images?.[0]?.url || item?.logo || "";
  const abbr = item?.abbreviation || "";
  const shortName = item?.shortDisplayName || fullName;

  return {
    id,
    name: shortName,
    fullName,
    abbr,
    logo,
    leaguePath,
    leagueLabel: leagueMap[leaguePath].label
  };
}

async function searchTeamsViaEspn(q) {
  if (teamSearchCache.has(q)) return teamSearchCache.get(q);
  try {
    const url = `https://site.web.api.espn.com/apis/common/v3/search?region=us&lang=en&query=${encodeURIComponent(q)}&limit=25&mode=prefix&type=team`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    const rawItems = Array.isArray(data?.items)
      ? data.items
      : (Array.isArray(data?.results) ? data.results.flatMap(r => r.contents || r.items || []) : []);

    const seen = new Set();
    const teams = [];
    rawItems.forEach(item => {
      const mapped = mapEspnSearchItemToTeam(item);
      if (!mapped) return;
      const key = `${mapped.leaguePath}:${mapped.id}`;
      if (seen.has(key)) return;
      seen.add(key);
      teams.push(mapped);
    });

    if (teams.length > 0) teamSearchCache.set(q, teams);
    return teams;
  } catch {
    return [];
  }
}

function renderTeamSearchList(resultsEl, teams, q) {
  if (!teams || teams.length === 0) {
    resultsEl.classList.remove("open");
    resultsEl.innerHTML = "";
    return;
  }

  const scored = teams.map(t => {
    let score = 0;
    if (t.leaguePath === currentLeague) score += 50;
    if (t.abbr && t.abbr.toLowerCase() === q) score += 40;
    if (t.fullName.toLowerCase().startsWith(q) || t.name.toLowerCase().startsWith(q)) score += 20;
    if (isFavorited(t.leaguePath, t.id, [t.name, t.fullName, t.abbr])) score += 10;
    return { ...t, _score: score };
  }).sort((a, b) => b._score - a._score || a.fullName.localeCompare(b.fullName));

  const top = scored.slice(0, 12);
  resultsEl.classList.add("open");
  resultsEl.innerHTML = `
    <div class="search-team-header">
      <span>Teams (${scored.length})</span>
      <span>Tap for full team page</span>
    </div>
    ${top.map(t => {
      const starred = isFavorited(t.leaguePath, t.id, [t.name, t.fullName, t.abbr]);
      return `
        <div class="search-team-row">
          <button
            type="button"
            class="star-btn ${starred ? "starred" : ""}"
            data-league="${escapeHtml(t.leaguePath)}"
            data-fav-id="${escapeHtml(t.id)}"
            data-fav-name="${escapeHtml(t.name)}"
            data-fav-full="${escapeHtml(t.fullName)}"
            aria-label="Pin ${escapeHtml(t.fullName)}"
          >${starred ? "★" : "☆"}</button>
          <button
            type="button"
            class="search-team-btn"
            data-league="${escapeHtml(t.leaguePath)}"
            data-team-id="${escapeHtml(t.id)}"
            data-team-name="${escapeHtml(t.name)}"
            data-team-full="${escapeHtml(t.fullName)}"
            data-team-logo="${escapeHtml(t.logo)}"
            onclick="window.__openTeamPage(this)"
          >
            ${t.logo ? `<img src="${escapeHtml(t.logo)}" alt="" loading="lazy" />` : ""}
            <span class="search-team-name">${escapeHtml(t.fullName)}</span>
            ${t.abbr ? `<span class="search-team-abbr">${escapeHtml(t.abbr)}</span>` : ""}
          </button>
          <span class="league-pill">${escapeHtml(t.leagueLabel)}</span>
        </div>
      `;
    }).join("")}
  `;
}

function renderTeamSearchResults() {
  const resultsEl = getSearchTeamResultsEl();
  if (!resultsEl) return;

  const q = searchQuery.trim().toLowerCase();
  if (teamSearchTimer) {
    clearTimeout(teamSearchTimer);
    teamSearchTimer = null;
  }

  if (q.length < 2) {
    resultsEl.classList.remove("open");
    resultsEl.innerHTML = "";
    return;
  }

  if (teamSearchCache.has(q)) {
    renderTeamSearchList(resultsEl, teamSearchCache.get(q), q);
    return;
  }

  const seq = ++teamSearchSeq;
  resultsEl.classList.add("open");
  resultsEl.innerHTML = `<div class="search-team-status">Searching all teams...</div>`;

  teamSearchTimer = setTimeout(async () => {
    const teams = await searchTeamsViaEspn(q);
    if (seq !== teamSearchSeq || searchQuery.trim().toLowerCase() !== q) return;
    renderTeamSearchList(resultsEl, teams, q);
  }, 220);
}

function applySearchToCurrentView() {
  renderTeamSearchResults();
  if (currentLeague === "live-all") {
    renderAllLiveScoreboard();
  } else if (currentView === "scores") {
    if (currentLeague === "my-teams") renderCombinedScoreboard();
    else renderCurrentScoreboard();
  } else if (currentView === "standings") {
    if (standingsMode === "bracket") return;
    if (currentLeague === "my-teams") renderCombinedStandingsList();
    else if (currentLeague === "golf/pga") loadStandings(true);
    else {
      const cached = standingsCache.get(currentLeague);
      if (cached) renderLeagueStandings(cached, currentLeague);
    }
  } else {
    renderNewsList(currentLeague === "my-teams");
  }
}

async function loadCurrentView(silent = false) {
  renderFavChips();
  updateDateUI();
  updateCollegeFilterUI();
  if (currentLeague === "live-all") {
    await loadAllLiveScores(silent);
  } else if (currentLeague === "my-teams") {
    if (currentView === "scores") await loadCombinedScores(silent);
    else if (currentView === "standings") await loadCombinedStandings(silent);
    else await loadCombinedNews(silent);
  } else {
    if (currentView === "scores") await loadScores(silent);
    else if (currentView === "standings") await loadStandings(silent);
    else await loadNews(silent);
  }
}

async function triggerManualRefresh() {
  refreshBtnEl.classList.add("spinning");
  ytChannelCache.clear();
  ytHighlightSearchCache.clear();
  playerStatsCache.clear();
  golferRoundCache.clear();
  articleBodyCache.clear();
  espnArticleCache.clear();
  recapCache.clear();
  espnLeagueNewsCache.clear();
  teamScheduleCache.clear();
  teamDetailCache.clear();
  recentScoreboardCache.clear();
  liveSummarySignatures.clear();
  lastRefreshAt = Date.now();
  try {
    await loadCurrentView(true);
  } finally {
    refreshBtnEl.classList.remove("spinning");
  }
}

/* ---------- PULL-TO-REFRESH (WORKS IN iOS HOME SCREEN MODE) ---------- */
(function setupPullToRefresh() {
  let startY = 0;
  let pulling = false;
  let triggered = false;
  const THRESHOLD = 58;

  document.addEventListener("touchstart", (e) => {
    if (window.scrollY > 0) return;
    if (
      playerModalBackdropEl.classList.contains("open") ||
      newsModalBackdropEl.classList.contains("open") ||
      teamPageEl.classList.contains("open")
    ) return;
    if (e.target.closest("#league-buttons")) return;
    startY = e.touches[0].clientY;
    pulling = true;
    triggered = false;
    ptrIndicatorEl.style.transition = "none";
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    if (!pulling) return;
    const delta = e.touches[0].clientY - startY;
    if (delta <= 0 || window.scrollY > 0) {
      pulling = false;
      ptrIndicatorEl.style.height = "0px";
      return;
    }
    const height = Math.min(delta * 0.55, 68);
    ptrIndicatorEl.style.height = `${height}px`;
    if (height >= THRESHOLD) {
      triggered = true;
      ptrIndicatorEl.classList.add("ready");
      ptrIndicatorEl.textContent = "↻ Release to refresh";
    } else {
      triggered = false;
      ptrIndicatorEl.classList.remove("ready");
      ptrIndicatorEl.textContent = "↓ Pull to refresh";
    }
  }, { passive: true });

  document.addEventListener("touchend", async () => {
    if (!pulling) return;
    pulling = false;
    ptrIndicatorEl.style.transition = "height 0.18s ease";
    if (triggered) {
      ptrIndicatorEl.classList.remove("ready");
      ptrIndicatorEl.classList.add("refreshing");
      ptrIndicatorEl.style.height = "44px";
      ptrIndicatorEl.textContent = "Refreshing...";
      await triggerManualRefresh();
      ptrIndicatorEl.classList.remove("refreshing");
    }
    ptrIndicatorEl.style.height = "0px";
  }, { passive: true });
})();

/* ---------- EVENT LISTENERS ---------- */
searchInputEl.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  searchClearEl.classList.toggle("visible", searchQuery.length > 0);
  applySearchToCurrentView();
});

searchClearEl.addEventListener("click", () => {
  searchInputEl.value = "";
  searchQuery = "";
  searchClearEl.classList.remove("visible");
  applySearchToCurrentView();
});

if (searchWrapEl) {
  searchWrapEl.addEventListener("click", (e) => {
    const starBtn = e.target.closest(".search-team-results .star-btn");
    if (!starBtn) return;
    e.stopPropagation();
    toggleFavorite(
      starBtn.dataset.league,
      starBtn.dataset.favId || null,
      starBtn.dataset.favName,
      [starBtn.dataset.favFull]
    );
    renderTeamSearchResults();
  });
}

leagueButtonsEl.addEventListener("click", (e) => {
  if (suppressLeagueClick) return;
  const btn = e.target.closest("button");
  if (!btn) return;
  document.querySelectorAll("#league-buttons button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentLeague = btn.dataset.path;

  // Always return to the Scores tab when switching sports
  currentView = "scores";
  document.querySelectorAll("#view-tabs button").forEach(b => {
    b.classList.toggle("active", b.dataset.view === "scores");
  });

  selectedStandingsGroup = "all";
  openDrawers.clear();
  openLeaderboardRecaps.clear();
  lastEvents = [];
  lastRefreshAt = Date.now();
  loadCurrentView(false);
  if (searchQuery.length >= 2) renderTeamSearchResults();
});

resetOrderBtnEl.addEventListener("click", () => resetLeagueOrder());

document.getElementById("view-tabs").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  document.querySelectorAll("#view-tabs button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentView = btn.dataset.view;
  loadCurrentView(false);
});

document.getElementById("standings-mode-tabs").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  standingsMode = btn.dataset.stMode;
  updateDateUI();
  loadStandings(false);
});

document.getElementById("date-tabs").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  dateMode = btn.dataset.dateMode;
  customDateStr = "";
  customDateInputEl.value = "";
  statusFilter = "all";
  openDrawers.clear();
  openLeaderboardRecaps.clear();
  loadCurrentView(false);
});

/* Desktop browsers only open the calendar from the input's icon, which
   is invisible here (opacity overlay) — explicitly show the picker. */
document.querySelector(".custom-date-wrap")?.addEventListener("click", () => {
  try {
    if (typeof customDateInputEl.showPicker === "function") customDateInputEl.showPicker();
    else customDateInputEl.focus();
  } catch {
    try { customDateInputEl.focus(); } catch {}
  }
});

customDateInputEl.addEventListener("change", (e) => {
  if (!e.target.value) return;
  dateMode = "custom";
  customDateStr = e.target.value;
  statusFilter = "all";
  openDrawers.clear();
  openLeaderboardRecaps.clear();
  loadCurrentView(false);
});

document.getElementById("status-filter-tabs").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  statusFilter = btn.dataset.status;
  document.querySelectorAll("#status-filter-tabs button").forEach(b => {
    b.classList.toggle("active", b.dataset.status === statusFilter);
  });
  if (currentLeague === "my-teams") renderCombinedScoreboard();
  else renderCurrentScoreboard();
});

document.getElementById("college-filter-tabs").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  document.querySelectorAll("#college-filter-tabs button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  collegeFilter = btn.dataset.filter;
  renderCurrentScoreboard();
});

document.getElementById("golf-filter-tabs").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  golfTourFilter = btn.dataset.golfTour;
  document.querySelectorAll("#golf-filter-tabs button").forEach(b => {
    b.classList.toggle("active", b.dataset.golfTour === golfTourFilter);
  });
  loadCurrentView(false);
});

document.getElementById("fav-toggle-btn").addEventListener("click", (e) => {
  const isOpen = favPanelEl.classList.toggle("open");
  e.target.classList.toggle("active", isOpen);
  renderFavChips();
});

document.getElementById("fav-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const val = favInputEl.value.trim();
  if (!val) return;
  const targetLeague = (currentLeague === "my-teams" || currentLeague === "live-all") ? favLeagueSelectEl.value : currentLeague;
  toggleFavorite(targetLeague, null, val, [val]);
  favInputEl.value = "";
});

favChipsEl.addEventListener("click", (e) => {
  const idx = e.target.dataset.removeIdx;
  const leaguePath = e.target.dataset.removeLeague;
  if (idx !== undefined && leaguePath) removeFavorite(leaguePath, Number(idx));
});

contentEl.addEventListener("change", (e) => {
  if (e.target.id === "standings-group-select") {
    selectedStandingsGroup = e.target.value;
    const cached = standingsCache.get(currentLeague);
    if (cached) renderLeagueStandings(cached, currentLeague);
  }
});

contentEl.addEventListener("click", (e) => {
  if (
    e.target.closest(".watch-pill") ||
    e.target.closest(".dk-pill") ||
    e.target.closest(".reddit-pill") ||
    e.target.closest("a.x-action-btn") ||
    e.target.closest(".recap-story a") ||
    e.target.closest(".recap-ext-link") ||
    e.target.closest(".lb-recap-btn") ||
    e.target.closest(".team-name-btn") ||
    e.target.closest(".golfer-name-btn") ||
    e.target.closest(".show-more-lb-btn")
  ) return;

  const starBtn = e.target.closest(".star-btn");
  if (starBtn) {
    e.stopPropagation();
    toggleFavorite(
      starBtn.dataset.league || currentLeague,
      starBtn.dataset.favId || null,
      starBtn.dataset.favName,
      [starBtn.dataset.favFull]
    );
    return;
  }

  if (e.target.closest(".box-drawer")) return;

  const cardEl = e.target.closest(".game-card.clickable");
  if (cardEl) toggleBoxScore(cardEl);
});

tpBodyEl.addEventListener("click", (e) => {
  if (e.target.closest(".box-drawer") || e.target.closest("a") || e.target.closest("button")) return;
  const gameItem = e.target.closest(".tp-game-item.clickable");
  if (gameItem && gameItem.dataset.eventId) {
    toggleBoxScore(gameItem);
  }
});

refreshBtnEl.addEventListener("click", () => triggerManualRefresh());

/* ---------- GLOBAL INTERCEPTOR FOR INLINE ESPN ARTICLE LINKS ---------- */
document.addEventListener("click", (e) => {
  const link = e.target.closest("a[href]");
  if (!link || link.dataset.external === "true") return;
  if (isEspnArticleUrl(link.href)) {
    e.preventDefault();
    e.stopPropagation();
    window.__openEspnUrlInApp(link.href, link.textContent.trim() || "ESPN Article");
  }
});

function isWatchingVideo() {
  const hasPlayingVideo = Array.from(document.querySelectorAll("video")).some(v => !v.paused && !v.ended);
  const hasOpenYouTube = Boolean(document.querySelector(".yt-iframe-wrap iframe"));
  const onClipsTab = Array.from(openDrawers.values()).some(s => s.tab === "highlights");
  const inFullscreen = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  return hasPlayingVideo || hasOpenYouTube || onClipsTab || inFullscreen;
}

let lastRefreshAt = 0;

function refreshTodayScoresIfReady(minGapMs = 0) {
  if (document.hidden || isWatchingVideo()) return;
  const isLiveAll = currentLeague === "live-all";
  const isMyTeamsScores = currentLeague === "my-teams" && currentView === "scores";
  const isLeagueTodayScores = currentLeague !== "my-teams" && currentLeague !== "live-all" && currentView === "scores" && dateMode === "today";
  const isPlayoffStandings = currentView === "standings" && PLAYOFF_LEAGUES.has(currentLeague);
  if (!isLiveAll && !isMyTeamsScores && !isLeagueTodayScores && !isPlayoffStandings) return;

  const now = Date.now();
  if (now - lastRefreshAt < minGapMs) return;
  lastRefreshAt = now;

  if (isLiveAll) loadAllLiveScores(true);
  else if (isPlayoffStandings) loadStandings(true);
  else if (isMyTeamsScores) loadCombinedScores(true);
  else loadScores(true);
}

buildNavigation();
lastRefreshAt = Date.now();
loadCurrentView(false);

// Refresh immediately when returning to the app (with 15s cooldown)
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refreshTodayScoresIfReady(15000);
});
window.addEventListener("pageshow", (e) => {
  if (e.persisted) refreshTodayScoresIfReady(15000);
});

// Keep 30-second background refresh while open
setInterval(() => refreshTodayScoresIfReady(25000), 30000);

/* ---------- DESKTOP KEYBOARD SHORTCUTS (ESC & SEARCH) ---------- */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (newsModalBackdropEl.classList.contains("open")) {
      window.__closeNewsModal();
    } else if (playerModalBackdropEl.classList.contains("open")) {
      window.__closePlayerModal();
    } else if (teamPageEl.classList.contains("open")) {
      window.__closeTeamPage();
    } else if (searchQuery) {
      searchInputEl.value = "";
      searchQuery = "";
      searchClearEl.classList.remove("visible");
      applySearchToCurrentView();
    }
  } else if (
    e.key === "/" &&
    document.activeElement?.tagName !== "INPUT" &&
    document.activeElement?.tagName !== "TEXTAREA" &&
    document.activeElement?.tagName !== "SELECT"
  ) {
    e.preventDefault();
    searchInputEl.focus();
  }
});

/* ---------- 6-SECOND SURGICAL LIVE GAMECAST POLLER ---------- */
const LIVE_POLL_MS = 6000;
const liveSummarySignatures = new Map();
const inFlightLivePolls = new Set();

function buildLiveSummarySignature(data) {
  const comp = data?.header?.competitions?.[0] || {};
  const status = comp.status?.type || {};
  const comps = comp.competitors || [];
  const scores = comps.map(c => `${c.homeAway || ""}:${c.score ?? ""}`).join("|");

  const curPlays = data?.drives?.current?.plays || [];
  const prevDrives = data?.drives?.previous || [];
  const prevPlays = prevDrives.length ? (prevDrives[prevDrives.length - 1].plays || []) : [];
  const lastDrivePlay = curPlays[curPlays.length - 1] || prevPlays[prevPlays.length - 1] || null;
  const lastPlay = (data?.plays && data.plays.length) ? data.plays[data.plays.length - 1] : null;
  const lastKeyEvent = (data?.keyEvents && data.keyEvents.length) ? data.keyEvents[data.keyEvents.length - 1] : null;
  const commentary = Array.isArray(data?.commentary) ? data.commentary : [];
  const firstComm = commentary[0] || null;
  const lastComm = commentary.length ? commentary[commentary.length - 1] : null;
  const boxTeamsSig = (data?.boxscore?.teams || [])
    .map(bt => (bt.statistics || []).slice(0, 12).map(s => `${s.name || s.label || ""}=${s.displayValue ?? ""}`).join(","))
    .join("|");
  const sit = data?.situation || comp.situation || {};

  return [
    status.state || "",
    status.shortDetail || "",
    scores,
    data?.drives?.current?.id || "",
    curPlays.length,
    prevDrives.length,
    lastDrivePlay?.id || lastDrivePlay?.text || "",
    data?.plays?.length || 0,
    lastPlay?.id || lastPlay?.text || "",
    data?.keyEvents?.length || 0,
    lastKeyEvent?.id || lastKeyEvent?.text || "",
    commentary.length,
    firstComm?.id || firstComm?.text || "",
    lastComm?.id || lastComm?.text || "",
    boxTeamsSig,
    sit.balls ?? "",
    sit.strikes ?? "",
    sit.outs ?? "",
    sit.onFirst ? 1 : 0,
    sit.onSecond ? 1 : 0,
    sit.onThird ? 1 : 0,
    sit.possession || "",
    (data?.videos || []).length,
    (data?.videos || []).map(v => v.id || "").join(",")
  ].join("::");
}

function updateCardHeaderInPlace(cardEl, data, leaguePath) {
  const comp = data?.header?.competitions?.[0];
  if (!comp) return;

  const state = comp.status?.type?.state || cardEl.dataset.state || "in";
  const statusText = comp.status?.type?.shortDetail || comp.status?.type?.detail || "";
  const isLive = state === "in";
  const isFinal = state === "post";
  cardEl.dataset.state = state;

  const competitors = comp.competitors || [];
  const away = competitors.find(c => c.homeAway === "away") || competitors[0];
  const home = competitors.find(c => c.homeAway === "home") || competitors[1];

  const statusEl = cardEl.querySelector(":scope > .status-row .status");
  if (statusEl && statusText) {
    statusEl.classList.toggle("live", isLive);
    statusEl.textContent = `${isLive ? "● " : ""}${statusText}`;
  }

  const teamRows = cardEl.querySelectorAll(":scope > .team-row");
  if (teamRows.length >= 2) {
    [away, home].forEach((c, idx) => {
      if (!c) return;
      const row = teamRows[idx];
      const scoreEl = row.querySelector(".score");
      if (scoreEl && c.score !== undefined && c.score !== null) {
        const val = state === "pre" ? "-" : String(c.score);
        scoreEl.textContent = val;
        scoreEl.classList.toggle("score-long", val.length > 5);
      }
      row.classList.toggle("loser", isFinal && c.winner === false);
    });

    const isFootball = leaguePath === "football/nfl" || leaguePath === "football/college-football";
    if (isFootball) {
      const activeDrive = data.drives?.current || null;
      const curPlays = activeDrive?.plays || [];
      const lastPlay = curPlays[curPlays.length - 1] || {};
      const possTeamId = isLive
        ? String(comp.situation?.possession || data.situation?.possession || activeDrive?.team?.id || "")
        : "";

      teamRows.forEach(row => {
        const btn = row.querySelector(".team-name-btn");
        const existingBall = row.querySelector(".poss-ball");
        const hasPoss = Boolean(possTeamId && btn?.dataset.teamId && String(btn.dataset.teamId) === possTeamId);
        if (hasPoss && !existingBall && btn) {
          const span = document.createElement("span");
          span.className = "poss-ball";
          span.title = "Possession";
          span.textContent = "🏈";
          btn.insertAdjacentElement("afterend", span);
        } else if (!hasPoss && existingBall) {
          existingBall.remove();
        }
      });

      const statusRight = cardEl.querySelector(":scope > .status-row .status-right");
      if (statusRight) {
        const downDist = isLive
          ? (
              comp.situation?.downDistanceText
              || [
                lastPlay.end?.shortDownDistanceText || lastPlay.start?.shortDownDistanceText || "",
                (lastPlay.end?.possessionText || lastPlay.start?.possessionText)
                  ? `@ ${lastPlay.end?.possessionText || lastPlay.start?.possessionText}`
                  : ""
              ].filter(Boolean).join(" ")
            )
          : "";
        let tagEl = statusRight.querySelector(".down-dist-tag");
        if (downDist) {
          if (!tagEl) {
            tagEl = document.createElement("span");
            tagEl.className = "down-dist-tag";
            statusRight.prepend(tagEl);
          }
          tagEl.textContent = downDist;
        } else if (tagEl) {
          tagEl.remove();
        }
      }
    }
  }

  const tpLines = cardEl.querySelectorAll(":scope > .tp-match-grid .tp-team-line");
  if (tpLines.length >= 2) {
    [away, home].forEach((c, idx) => {
      if (!c) return;
      const valEl = tpLines[idx].querySelector(".tp-tval");
      if (valEl && c.score !== undefined && c.score !== null) {
        valEl.textContent = state === "pre" ? "" : String(c.score);
      }
      tpLines[idx].classList.toggle("loser", isFinal && c.winner === false);
    });
    const metaLive = cardEl.querySelector(":scope > .tp-match-grid .live-txt");
    if (metaLive && statusText) {
      metaLive.textContent = `${isLive ? "● " : ""}${statusText}`;
    }
  }
}

async function pollSingleLiveDrawer(cardEl) {
  const leaguePath = cardEl.dataset.league;
  const eventId = cardEl.dataset.eventId;
  if (!leaguePath || !eventId) return;

  const cacheKey = `${leaguePath}:${eventId}`;
  const drawerState = openDrawers.get(cacheKey);
  if (!drawerState) return;

  const activeTab = drawerState.tab || "tracker";
  if (activeTab === "recap") return;
  if (inFlightLivePolls.has(cacheKey)) return;

  inFlightLivePolls.add(cacheKey);
  try {
    const res = await fetch(
      `https://site.api.espn.com/apis/site/v2/sports/${leaguePath}/summary?event=${eventId}`,
      { cache: "no-store" }
    );
    if (!res.ok) return;
    const data = await res.json();

    const latestState = openDrawers.get(cacheKey);
    const drawer = cardEl.querySelector(".box-drawer.open");
    if (!latestState || !drawer || latestState.tab === "recap") return;
    // Never yank a playing clip out from under the viewer; the next
    // tick after it pauses/ends picks up new ESPN clips.
    if (latestState.tab === "highlights") {
      const playing = [...drawer.querySelectorAll("video")].some(v => !v.paused && !v.ended);
      if (playing) return;
    }

    const prevSig = liveSummarySignatures.get(cacheKey)
      || (summaryCache.has(cacheKey) ? buildLiveSummarySignature(summaryCache.get(cacheKey)) : "");
    const nextSig = buildLiveSummarySignature(data);

    summaryCache.set(cacheKey, data);
    liveSummarySignatures.set(cacheKey, nextSig);

    if (prevSig && prevSig === nextSig) return;

    updateCardHeaderInPlace(cardEl, data, leaguePath);

    const tmp = document.createElement("div");
    tmp.innerHTML = renderBoxScoreHtml(
      data,
      leaguePath,
      latestState.tab,
      latestState.playerTeam,
      latestState.playsMode,
      eventId
    );
    const newBody = tmp.querySelector(".box-body");
    const curBody = drawer.querySelector(".box-body");
    if (newBody && curBody) {
      curBody.innerHTML = newBody.innerHTML;
      if (latestState.tab === "highlights") hydrateYouTubeSlot(drawer, data, leaguePath);
      const playBox = curBody.querySelector(".last-play-box");
      if (playBox) {
        playBox.classList.add("play-flash");
        setTimeout(() => playBox.classList.remove("play-flash"), 900);
      }
    }
  } catch {
    // Ignore transient network hiccups; next 6s tick will retry
  } finally {
    inFlightLivePolls.delete(cacheKey);
  }
}

function runSurgicalLivePoll() {
  if (document.hidden || openDrawers.size === 0 || isWatchingVideo()) return;
  const openLiveCards = document.querySelectorAll(
    '.game-card[data-state="in"][data-event-id], .tp-game-item[data-state="in"][data-event-id]'
  );
  openLiveCards.forEach(cardEl => {
    if (cardEl.querySelector(".box-drawer.open")) {
      pollSingleLiveDrawer(cardEl);
    }
  });
}

setInterval(runSurgicalLivePoll, LIVE_POLL_MS);


/* ============================================================
   SPORTS V3 CHROME
   Appearance (auto / dark / light), header date,
   and a flash on any score that changes under the live poller.
   Purely additive: no V2 state or rendering is touched, and
   favorites / tab order keep their V2 localStorage keys, so
   pins carry over between versions on the same origin.
   ============================================================ */
(function setupV3Chrome() {
  /* Pro design is permanent (Dec 18); class set pre-paint in index. */
const THEME_KEY = "sportsHubTheme_v3";
  const themeBtn = document.getElementById("theme-btn");
  const dateEl = document.getElementById("v3-date");
  const content = document.getElementById("content");

  function currentTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch {}
    return "auto";
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try {
      if (theme === "auto") localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, theme);
    } catch {}
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        `Appearance: ${theme === "auto" ? "automatic" : theme}. Tap to change.`
      );
      themeBtn.title = `Appearance: ${theme}`;
    }
  }

  applyTheme(currentTheme());
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const order = ["auto", "dark", "light"];
      const next = order[(order.indexOf(currentTheme()) + 1) % order.length];
      applyTheme(next);
      if (navigator.vibrate) { try { navigator.vibrate(8); } catch {} }
    });
  }

  function renderHeader() {
    if (dateEl) {
      dateEl.textContent = new Date().toLocaleDateString(undefined, {
        weekday: "long", month: "long", day: "numeric"
      });
    }
  }

  renderHeader();
  setInterval(renderHeader, 60000);

  // Play-in-action: send a ball/puck traveling along every tracker
  // shot/play arc as it renders. The 6s surgical poller only
  // re-renders the drawer when the summary signature changes, so
  // the flight replays exactly when a new play lands.
  let flightSeq = 0;
  function hydrateTrackerFlights(root) {
    try {
      root.querySelectorAll(".tracker-shot-arc:not([data-flight])").forEach((arc) => {
        arc.dataset.flight = "1";
        const svg = arc.ownerSVGElement;
        if (!svg) return;
        const NS = "http://www.w3.org/2000/svg";
        let path = arc;
        if (arc.tagName.toLowerCase() === "line") {
          path = document.createElementNS(NS, "path");
          path.setAttribute("d", `M ${arc.getAttribute("x1")} ${arc.getAttribute("y1")} L ${arc.getAttribute("x2")} ${arc.getAttribute("y2")}`);
          path.setAttribute("fill", "none");
          path.setAttribute("stroke", "none");
          svg.appendChild(path);
        }
        if (!path.id) path.id = `tracker-flight-${++flightSeq}`;
        const isFootball = arc.classList.contains("tracker-play-path");
        const makeBall = (r, fill, opacity, begin, dur) => {
          const ball = document.createElementNS(NS, "circle");
          ball.setAttribute("r", String(r));
          ball.setAttribute("fill", fill);
          ball.setAttribute("stroke", "rgba(0,0,0,0.45)");
          ball.setAttribute("stroke-width", "0.35");
          ball.setAttribute("opacity", String(opacity));
          ball.setAttribute("class", "tracker-flight-ball");
          const motion = document.createElementNS(NS, "animateMotion");
          motion.setAttribute("dur", dur);
          motion.setAttribute("begin", begin);
          motion.setAttribute("fill", "freeze");
          motion.setAttribute("calcMode", "spline");
          motion.setAttribute("keyTimes", "0;1");
          motion.setAttribute("keySplines", "0.25 0.6 0.35 1");
          const mpath = document.createElementNS(NS, "mpath");
          mpath.setAttribute("href", `#${path.id}`);
          motion.appendChild(mpath);
          ball.appendChild(motion);
          svg.appendChild(ball);
        };
        // Trail ghost, then the ball itself
        makeBall(1.05, "#ffffff", 0.35, "0.28s", "0.95s");
        makeBall(isFootball ? 1.55 : 1.45, isFootball ? "#a05a2c" : "#ffffff", 1, "0.18s", "0.95s");
      });
    } catch { /* animation must never break the tracker */ }
  }

  if (content && "MutationObserver" in window) {
    const observer = new MutationObserver((mutations) => {
      hydrateTrackerFlights(content);
      for (const m of mutations) {
        if (m.type === "characterData") {
          const el = m.target.parentElement;
          if (el && el.classList && el.classList.contains("score")) {
            el.classList.remove("v3-flash");
            // Restart the animation on the next frame
            requestAnimationFrame(() => el.classList.add("v3-flash"));
            setTimeout(() => el.classList.remove("v3-flash"), 1150);
          }
        }
      }
    });
    observer.observe(content, { childList: true, subtree: true, characterData: true });
  }
})();
