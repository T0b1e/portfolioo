export interface Project {
  name: string
  description: string
  tags: string[]
  category: string
  year: string
  icon: string
  image?: string
  githubUrl?: string
  liveUrl?: string
  url?: string
  featured?: boolean
  wip?: boolean
}

export const categoryGradient: Record<string, string> = {
  'Full Stack': 'from-[#EFF6FF] to-[#DBEAFE]',
  Mobile: 'from-[#ECFEFF] to-[#CFFAFE]',
  Backend: 'from-[#F0FDF4] to-[#DCFCE7]',
  Tool: 'from-[#FAF5FF] to-[#EDE9FE]',
}

export function cardBg(cat: string) {
  return categoryGradient[cat] ?? 'from-[#F9FAFB] to-[#F3F4F6]'
}

export function yearToNum(year: string): number {
  if (/present/i.test(year)) return 9999
  const match = year.match(/\d{4}/)
  return match ? parseInt(match[0]) : 0
}

export const projects: Project[] = [
  {
    name: 'Payment-Api',
    icon: '💰',
    description:
      'My proudest project — a personal ledger that evolved through 4 versions. Final version combines FastAPI, Firebase, and Google Apps Script to display data on Sheets in real-time. iOS Shortcut integration auto-prompts after banking apps close to eliminate human-error in cash logging.',
    tags: ['Python', 'FastAPI', 'Firebase', 'Google Apps Script', 'iOS Shortcut'],
    category: 'Backend',
    year: '2022–Present',
    githubUrl: 'https://github.com/T0b1e/Payment-Api',
    featured: true,
  },
  {
    name: 'Fakwainaijai',
    icon: '🖨️',
    description:
      'Fix for the print-shop privacy leak — uploading to Drive and logging in on a public machine, or sending via LINE and forgetting to log out. Upload your file, get a 6-digit PIN, walk in, type the PIN, download and print. No accounts, no saved sessions, nothing left behind on a stranger\'s machine.',
    tags: ['Next.js 16', 'IndexedDB', 'TypeScript', 'Tailwind'],
    category: 'Full Stack',
    year: 'Apr 2026',
    githubUrl: 'https://github.com/T0b1e/fakwainaijai',
    featured: true,
    url: "fakwainaijai.narongkorn.com"
  },
  {
    name: 'ChitChat',
    icon: '💬',
    description:
      'AirDrop-style file and message sharing over local Wi-Fi — no app logins needed. The room auto-dismisses every hour for privacy. Built so teammates can pass files between machines without touching Messenger, LINE, or Drive.',
    tags: ['HTML', 'CSS', 'JS', 'Socket.io'],
    category: 'Full Stack',
    year: 'Sep 2025',
    githubUrl: 'https://github.com/T0b1e/ChitChat',
    featured: true,
  },
  {
    name: 'Where I Parked',
    icon: '🅿️',
    description:
      'Location-based utility app that stores your parking coordinates in SQLite and navigates you back to your vehicle. Built and deployed with Flutter.',
    tags: ['Flutter', 'Dart', 'Geolocation APIs', 'SQLite'],
    category: 'Mobile',
    year: 'Jan–Feb 2024',
    githubUrl: 'https://github.com/T0b1e/where-i-parked',
    featured: true,
  },
  {
    name: 'Withub',
    icon: '🗂️',
    description:
      'Git-style version control for .docx files — add, commit, stash, and more without ever renaming a file. Kills the "final_ACTUALLY_FINAL" naming cycle. Roadmap: diff previews between versions.',
    tags: ['Python', 'Desktop App'],
    category: 'Tool',
    year: 'Apr 2026',
    githubUrl: 'https://github.com/T0b1e/withub',
    featured: true,
  },
  {
    name: 'Bill Share',
    icon: '🧾',
    description:
      'Drag-and-drop bill splitter for group meals. Drop friend icons onto dishes to assign portions, get instant per-person totals. Future plan: OCR receipt scanning + real-time multi-user access.',
    tags: ['HTML', 'CSS', 'JS'],
    category: 'Full Stack',
    year: 'Feb 2025',
    githubUrl: 'https://github.com/T0b1e/bill-share',
    featured: true,
    url: "bill.narongkorn.com"
  },
  {
    name: 'fak-tuan',
    icon: '🔔',
    description:
      'Bridges Google Calendar and your LINE group so nobody misses a thing. ครูลา วันนี้ใส่เสื้ออะไร ส่งงานวันไหน — everything lives in the group chat but nobody remembers it all. Connect once and the bot handles reminders automatically. No manual forwarding, no depending on someone to remember.',
    tags: ['LINE Bot API', 'Google Calendar API', 'Node.js'],
    category: 'Backend',
    year: '2025',
    githubUrl: 'https://github.com/T0b1e/fak-tuan',
    url: "fak-tuan.narongkorn.com"
  },
  {
    name: 'red-line-api',
    icon: '🚆',
    description:
      'Free, open timetable API for the SRT Red Line commuter rail at Lak Hok Station (RN09), Bangkok. Gives developers clean, structured access to departure schedules without scraping.',
    tags: ['REST API', 'Node.js', 'Open Source'],
    category: 'Backend',
    year: '2025',
    githubUrl: 'https://github.com/T0b1e/red-line-api',
  },
  {
    name: 'container-tracker',
    icon: '📦',
    description:
      'ERP-style web dashboard for tracking shipping containers through their logistics lifecycle. Covers intake, location, status updates, and movement history in one centralised view.',
    tags: ['Full Stack', 'ERP', 'Dashboard'],
    category: 'Full Stack',
    year: '2025',
    githubUrl: 'https://github.com/T0b1e/container-tracker',
  },
  {
    name: 'translate-extension',
    icon: '🌐',
    description:
      'Browser extension for translating selected text on any webpage. Prioritised use-case coverage and translation correctness over the crop of existing extensions — handles edge cases they miss.',
    tags: ['Browser Extension', 'JavaScript', 'Chrome API'],
    category: 'Tool',
    year: '2025',
    githubUrl: 'https://github.com/T0b1e/translate-extension',
  },
  {
    name: 'rsu-register-assistance',
    icon: '🗓️',
    description:
      'Built so friends could actually coordinate before enrollment opens. Each person inputs their target classes and the site lays everyone\'s timetable side-by-side for the week — you can see at a glance which slots overlap and plan to register the same section together.',
    tags: ['HTML', 'CSS', 'JS'],
    category: 'Full Stack',
    year: '2024',
    githubUrl: 'https://github.com/T0b1e/rsu-register-assistance',
  },
  {
    name: 'Grade Prediction',
    icon: '📊',
    description:
      'Built for a friend in exam stress — scrapes his current grades via Selenium, then calculates the minimum final-exam score needed to hit each GPA tier. Prediction was correct.',
    tags: ['Python', 'HTML', 'CSS', 'JS', 'Selenium'],
    category: 'Full Stack',
    year: 'Jan 2026',
    githubUrl: 'https://github.com/T0b1e/grade-prediction',
  },
  {
    name: 'Taxi Fare (Flutter)',
    icon: '🚕',
    description:
      'Mobile app that calculates real-time taxi fares based on Thai pricing models. Uses continuous geolocation tracking from origin to current position.',
    tags: ['Flutter', 'Dart', 'Geolocation APIs'],
    category: 'Mobile',
    year: 'Dec 2023',
    githubUrl: 'https://github.com/T0b1e/taxi-fare-flutter',
    url: "taxi.narongkorn.com"

  },
  {
    name: 'Taxi Fare (Web)',
    icon: '🚖',
    description:
      'Web version addressing Thai taxi scams — gives passengers a real-time fare reference so they can spot tampered meters or overcharging on the spot.',
    tags: ['HTML', 'CSS', 'JS'],
    category: 'Full Stack',
    year: 'Aug 2025',
    githubUrl: 'https://github.com/T0b1e/taxi-fare-web',
  },
  {
    name: 'RandomPeeRaHad',
    icon: '🎴',
    description:
      'Randomised Thai สายรหัส (code-line) pairing system. Seniors fill a form with their detail and a hint; juniors get matched randomly. Each card reveals just enough to make the reveal fun.',
    tags: ['Next.js', 'Swiper.js', 'Google Apps Script'],
    category: 'Full Stack',
    year: 'Sep 2023',
    githubUrl: 'https://github.com/T0b1e/RandomPeeRaHad',
  },
  {
    name: 'Kmap 3D',
    icon: '🧊',
    description:
      'A 3D K-map solver built with Three.js. The cube matrix renders correctly, but the grouping algorithm proved non-trivial — K-map can return multiple valid groupings, making a definitive solution hard to pin down.',
    tags: ['Three.js'],
    category: 'Full Stack',
    year: 'Jul 2025',
    githubUrl: 'https://github.com/T0b1e/kmap-3d',
    wip: true,
  },
  {
    name: 'Sudoku Solver',
    icon: '🔢',
    description:
      'Started with brute-force backtracking, then researched true ML approaches for Sudoku (nearly impossible). Ended up learning a new model and foundational AI math through MDN as a side effect.',
    tags: ['Python', 'ML'],
    category: 'Full Stack',
    year: 'Mar 2025',
    githubUrl: 'https://github.com/T0b1e/sudoku-solver',
  },
  {
    name: 'Library System',
    icon: '📚',
    description:
      'Offline desktop app for university library operations — book rentals, catalogue browsing, availability checks, and seat/room reservations with time-slot visibility.',
    tags: ['C#', '.NET', 'Windows Form'],
    category: 'Tool',
    year: 'Dec 2023',
    githubUrl: 'https://github.com/T0b1e/library-system',
  },
  {
    name: 'takeOutBullet',
    icon: '✂️',
    description:
      'Strips bullet points, broken indentation, and stray characters from lecture-slide code before you paste it into your IDE — saves five minutes of manual cleanup per session.',
    tags: ['C#', '.NET', 'Windows Form'],
    category: 'Tool',
    year: 'Aug 2024',
    githubUrl: 'https://github.com/T0b1e/takeOutBullet',
  },
  {
    name: 'Reality Font-Size',
    icon: '🔤',
    description:
      'Tool to preview font sizes at real-world scale for large-format printing. Built while managing grad arch design — cuts out the paper-printout-and-hold-up loop entirely.',
    tags: ['HTML', 'CSS', 'JS'],
    category: 'Tool',
    year: 'Dec 2024',
    githubUrl: 'https://github.com/T0b1e/reality-font-size',
  },
  {
    name: 'Discord Server Bot',
    icon: '🤖',
    description:
      'Discord bot that verifies users as students against a JSON roster and assigns roles automatically. Built for a major faculty server.',
    tags: ['Python'],
    category: 'Backend',
    year: 'Jul 2023',
    githubUrl: 'https://github.com/T0b1e/discord-server-bot',
  },
  {
    name: 'Guess the Color',
    icon: '🎨',
    description:
      'Classic RGB colour-guessing game — built to cement HTML, CSS, and JS fundamentals through hands-on practice.',
    tags: ['HTML', 'CSS', 'JS'],
    category: 'Full Stack',
    year: 'Aug 2024',
    githubUrl: 'https://github.com/T0b1e/guess-the-color',
  },
  {
    name: 'QuickMath',
    icon: '➗',
    description: 'Fast arithmetic practice tool built in C as a class project.',
    tags: ['C'],
    category: 'Tool',
    year: 'Sep 2023',
    githubUrl: 'https://github.com/T0b1e/quickmath',
  },
  {
    name: 'Color Meter (Color Picker)',
    icon: '➗',
    description: "I have a problem: when trying to find the color code of my wall for a decorating project, all I could find were app-only options, no browser-based tools. That's why I decided to make my own.",
    tags: ['Vue.js'],
    category: 'Tool',
    year: 'Sep 2023',
    url: 'https://color-meter.narongkorn.com',
    githubUrl: 'https://github.com/T0b1e/color-meter',
  },
  {
    name: 'Cam2c',
    icon: '➗',
    description: "Machine learning project for real-time detection and counting of ice bags on a conveyor belt, using CCTV via the RTSP protocol.",
    tags: ['Vue.js'],
    category: 'Tool',
    year: 'Sep 2023',
    githubUrl: 'https://github.com/T0b1e/cam2c',
  },
  {
    name: 'Faktuan',
    icon: '➗',
    description: "Back in school, did you ever forget your homework, wear the wrong outfit for a special day, miss a class, or not know when a teacher was absent or a day was free? That's why I built this — a helper that reminds you of upcoming tasks right in your chat group or personal chat (currently supports the LINE app only).",
    tags: ['Vue.js'],
    category: 'Tool',
    year: 'Sep 2023',
    url: 'https://fak-tuan.narongkorn.com',
    githubUrl: 'https://github.com/T0b1e/fak-tuan',
  },
]
