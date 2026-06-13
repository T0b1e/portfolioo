export interface Post {
  slug: string
  title: string
  titleThai?: string
  excerpt: string
  date: string
  tags: string[]
  readTime: number
  content: string
}

export const posts: Post[] = [
  {
    slug: 'the-print-shop-problem',
    title: 'The Print Shop Problem',
    titleThai: 'ปัญหาร้านปริ้น',
    excerpt:
      "You upload your file to Google Drive, log in on the shop's shared computer, print it — then walk out and realise you forgot to log out. Here's why I built a throwaway file room to fix it.",
    date: '2026-04-15',
    tags: ['Project', 'Privacy', 'Web'],
    readTime: 4,
    content: `
<p>It happened to me once. I uploaded a document to Google Drive, opened it on the print shop's public machine, printed it, and left. Ten minutes later on the bus I got that sinking feeling — <em>did I log out?</em> I hadn't.</p>

<p>I went back, logged out, nothing bad happened. But the friction was real: every time I needed to print something, I was forced to either trust a public machine with my Google account, or do the LINE-message-to-myself dance and hope the shop's LINE app wasn't already logged into someone else's account.</p>

<h2>The actual problem</h2>

<p>Print shops in Thailand (and everywhere, really) share a single public computer. The problem isn't the shops — it's that the file-transfer tools we reach for by default (Drive, LINE, Messenger) all carry identity. You don't just share the file, you share a doorway into your account.</p>

<p>What I actually needed was a throwaway channel. Upload the file, get a short code, type the code somewhere else, download, print. No accounts anywhere in the chain.</p>

<h2>How Fakwainaijai works</h2>

<p>The name is Thai for roughly "store it in your heart" — which is a mild joke about PIN memorisation.</p>

<p>The flow is deliberately simple:</p>
<ol>
  <li>Open the site on your own phone or laptop</li>
  <li>Upload the file you want to print</li>
  <li>Get a 6-digit PIN</li>
  <li>Walk into the shop, open the same site on the public machine</li>
  <li>Type the PIN, download, print</li>
  <li>The file auto-expires — nothing lingers</li>
</ol>

<p>No login, no account, no email. The file lives in IndexedDB on the server side, keyed to a PIN, and gets wiped on retrieval or expiry.</p>

<h2>What I learned</h2>

<p>The interesting engineering challenge wasn't storage — it was the ephemeral-by-design constraint. Most web storage is built to persist. I had to deliberately make something forget. IndexedDB gave me fine-grained control over TTL in a way that session cookies or localStorage alone couldn't match cleanly.</p>

<p>The other lesson: sometimes the right product is a <em>reduction</em>. The temptation was to add QR codes, progress bars, a history page. I removed all of it. The simpler it is, the more it can be trusted by a stranger in a shop in two seconds.</p>
    `.trim(),
  },
  {
    slug: 'building-erp-as-a-student',
    title: 'Building an ERP as a Final-Year Student',
    titleThai: 'สร้าง ERP ตอนปี 4',
    excerpt:
      "A logistics firm in Songkhla hired me to build their warehouse management system from the ground up. This is what it's actually like to own an entire production system while still in university.",
    date: '2026-03-01',
    tags: ['Freelance', 'ERP', 'Backend'],
    readTime: 6,
    content: `
<p>The project brief was deceptively short: "we need a system to manage our warehouse." That sentence turned into 14 months of continuous work, a production PostgreSQL database handling real logistics data, and more lessons than any course I took at university.</p>

<h2>Scope creep is just scope</h2>

<p>The first version was a simple inventory tracker. Then came Goods Receipt (GR), Goods Issue (GI), inventory movement between locations. Then a dashboard. Then a PWA for the warehouse floor staff. Then an integrated calendar for shift scheduling.</p>

<p>In retrospect, this wasn't creep — it was the client understanding their own needs better as they used the system. The lesson: treat a growing scope as a sign that you built something people actually want to use, not a failure of requirements gathering.</p>

<h2>Choosing the stack</h2>

<p>I went with Next.js on the frontend and ElysiaJS (Bun runtime) on the backend, backed by PostgreSQL. The choice of Elysia was partly curiosity — it was new, fast, and had a TypeScript-first API that made the data contracts between frontend and backend clean to maintain.</p>

<p>The riskier call was the PWA. Warehouse staff needed to walk the floor with their phones, scan QR codes on shelves, and update inventory in real time. A native app would have been the safe choice. The PWA worked — offline sync, camera access for QR, install prompt on Android — but the debugging story on low-end Android devices required patience.</p>

<h2>The thing nobody tells you about production</h2>

<p>Your clever migration script that worked perfectly on localhost will encounter a 40,000-row table in production and take long enough that someone calls you. Write idempotent migrations. Test on a data scale that approximates real usage. And always, always have a rollback plan before you run anything on the production database.</p>

<h2>What I'd do differently</h2>

<p>I'd invest in better observability earlier. For the first six months, debugging production issues meant SSH-ing in and reading logs manually. Adding structured logging and a simple dashboard would have saved hours. The tools aren't hard — I just underestimated how much time I'd spend in the dark without them.</p>

<p>That said: shipping real software to a real business while still in university, watching people use it daily, fixing real bugs that affect real work — there's nothing that compresses learning faster.</p>
    `.trim(),
  },
  {
    slug: 'my-personal-ledger-v4',
    title: 'My Personal Ledger, Version 4',
    titleThai: 'บัญชีส่วนตัว เวอร์ชัน 4',
    excerpt:
      "I've rebuilt my personal finance tracker four times. Each version taught me something different. The current one uses FastAPI, Firebase, and an iOS Shortcut that auto-prompts the moment you close a banking app.",
    date: '2026-01-20',
    tags: ['Automation', 'Python', 'iOS'],
    readTime: 5,
    content: `
<p>I have a terrible memory for money. Not the big amounts — the small ones. The 45-baht coffee, the 12-baht convenience store bag fee, the split dinner where I paid for everyone and forgot to collect. Over a month, those add up to a number I'd rather know than not know.</p>

<p>So I built a ledger. Then rebuilt it. Then rebuilt it again. Four times now, each version fixing the thing the previous one got wrong.</p>

<h2>v1 — Google Sheets (2022)</h2>

<p>Just a spreadsheet. It worked until I stopped updating it because opening Sheets and typing a row was too many steps after a transaction. The problem wasn't the data model — it was the friction.</p>

<h2>v2 — A simple web form</h2>

<p>I built a quick HTML form that posted to a Google Apps Script endpoint, which wrote to the Sheet. Faster to enter. Still not fast enough. I'd remember three transactions later and try to reconstruct what happened.</p>

<h2>v3 — FastAPI + Firebase</h2>

<p>Rewrote the backend in FastAPI (Python), moved storage to Firebase Realtime Database, and added a real-time dashboard that displayed totals and categories. This was genuinely useful. The problem: I still had to open the app and enter data manually, and I kept forgetting right after the moment of purchase.</p>

<h2>v4 — The iOS Shortcut layer</h2>

<p>The breakthrough was realising the right trigger isn't time-based — it's event-based. Every time I use a banking app (KBank, SCB, PromptPay), I've just transacted. That's the moment to log it.</p>

<p>iOS Shortcuts has an automation that fires when an app closes. I set one up for every banking app I use. It pops up a simple prompt: amount, category, note. Takes four seconds. The data goes straight to the FastAPI endpoint.</p>

<p>The result: I log nearly every transaction because the friction is lower than ignoring the prompt. The data in Firebase is now actually accurate enough to be useful for monthly reviews.</p>

<h2>The real lesson</h2>

<p>The engineering wasn't hard. What was hard was understanding that the problem wasn't the data model or the backend or the frontend — it was the moment of data entry. Everything else was just infrastructure around that one user interaction. Get the trigger right, and the rest follows.</p>
    `.trim(),
  },
]

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}

export function getAdjacentPosts(slug: string): { prev: Post | null; next: Post | null } {
  const idx = posts.findIndex((p) => p.slug === slug)
  return {
    prev: idx > 0 ? (posts[idx - 1] ?? null) : null,
    next: idx < posts.length - 1 ? (posts[idx + 1] ?? null) : null,
  }
}
