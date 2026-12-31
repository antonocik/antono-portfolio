/* =========================================================================
   EDIT ME — all of the site's content lives here.
   Pulled from github.com/antonocik (profile, README, repos) and LinkedIn (linkedin.com/in/antono).
   Values marked "estimate" are guesses — adjust them.
   ========================================================================= */
/* Site-wide settings that are not content: the live address, the contact
   address, and which analytics (if any) to use. Change them here only. */
const SITE = {
  // Where the site is served. Used for canonical links and social previews.
  url: 'https://antonocik.github.io/antono-portfolio/',
  // Shown in the menu, on the CV and in Ronie's "email me" steps. Leave empty
  // and every contact link points at GitHub and LinkedIn instead of a dead address.
  email: '',
  // 'goatcounter' with a site code (e.g. 'antono' for antono.goatcounter.com),
  // or 'plausible' with a domain. Empty switches analytics off.
  analytics: { provider: '', code: '' },
};

window.PORTFOLIO = {
  site: SITE,
  name: 'Antono',
  shortName: 'A',
  tagline: 'AI Engineer & Designer',   // under the name on the arrival screen
  timezone: 'Asia/Jakarta', // used for the live clock in the menu
  // what Ronie leads with: newer than anything else in this file, so it wins wherever they disagree
  status: "Open to work, looking for his next role. Living in Jakarta, Indonesia right now. He's no longer at Sigma AI (he was an AI Quality Engineer there from Apr 2024).",
  bio: 'AI Quality Engineer (LLM & Generative AI), auditing RAG systems, evaluating LLMs and building RLHF quality frameworks, most recently at Sigma AI in Purbalingga. Now based in Jakarta, Indonesia and open to work. MSc Data Science & AI, University of Liverpool.',

  links: [
    ...(SITE.email ? [{ label: 'Email', href: `mailto:${SITE.email}` }] : []),
    { label: 'GitHub', href: 'https://github.com/antonocik' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/antono' },
    { label: 'CV', href: 'cv.html' },
  ],

  /* Card 1 — greeting + ASCII art.
     Set asciiImage to a portrait (ideally on a plain/dark background, e.g. 'img/me.png')
     to render it as ASCII. Leave empty for the spinning ASCII torus.
     Local images need the site served over http (see README). */
  hello: {
    greeting: ['Hello', 'Stranger'],
  },

  /* Card 2 — hours dial. The total keeps growing by a random-but-fixed 4–6 h every day
     after `since` (the same number for every visitor), and creeps up through the day.
     Hover a marker to see each era: `start.hours` is time spent there; the rest is `end`. */
  time: {
    title: 'Time spent in AI / ML',
    hours: 8200,           // total on the `since` date (estimate)
    since: '2026-10-08',
    perDay: [4, 6],        // hours added per day
    unit: 'Hours',
    start: { year: 2021, city: 'Bekasi', region: 'Indonesia', lat: -6.2383, lon: 106.9756, hours: 1900 }, // estimate
    end: { year: 2026, city: 'Purbalingga', region: 'Indonesia', lat: -7.3881, lon: 109.3639 },   // up to now
  },

  /* Card 3 — skill matrix: the skills (each an equal band of the bar strip, no scores). `tools` lists which entries
     from the tools column each skill uses — they light up when the skill is hovered (and vice versa). */
  skills: {
    title: 'AI skill matrix',
    items: [
      { name: 'Generative AI & LLMs', tools: ['Hugging Face', 'LangChain', 'OpenAI / Azure AI', 'Gemini', 'PyTorch'] },
      { name: 'RAG Pipelines', tools: ['LangChain', 'LlamaIndex', 'OpenAI / Azure AI', 'Hugging Face'] },
      { name: 'LLM Evaluation & RLHF', tools: ['Hugging Face', 'PyTorch', 'MLflow', 'OpenAI / Azure AI'] },
      { name: 'Python', tools: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'LangChain', 'LlamaIndex'] },
      { name: 'Machine Learning', tools: ['Scikit-learn', 'PyTorch', 'TensorFlow', 'MLflow', 'XGBoost'] },
      { name: 'AI Agents', tools: ['LangChain', 'Gemini', 'OpenAI / Azure AI', 'Cloudflare Workers'] },
      { name: 'Prompt Engineering', tools: ['OpenAI / Azure AI', 'Gemini'] },
      { name: 'Data Quality & Analysis', tools: ['SQL · R', 'Power BI'] },
      { name: 'Deep Learning', tools: ['PyTorch', 'TensorFlow', 'Hugging Face'] },
      { name: 'Data Visualization', tools: ['Power BI', 'SQL · R'] },
      { name: 'Full-stack (React / Next.js)', tools: ['React / Next.js', 'Gemini', 'Firebase'] },
      // (from the projects: Ronie, Radar, TriviaFlux and Zeul on serverless; Ronie's and YAAS's voices; the Titanic
      // predictor's SHAP explanations; Ronie's 3D body)
      { name: 'AI Deployment & Serverless', tools: ['Cloudflare Workers', 'Firebase', 'Gemini'] },
      { name: 'Voice & Speech AI', tools: ['Kokoro TTS', 'Hugging Face'] },
      { name: 'Explainable AI', tools: ['SHAP', 'XGBoost', 'Scikit-learn'] },
      { name: '3D & WebGPU', tools: ['three.js', 'Blender'] },
    ],
    tools: ['PyTorch', 'TensorFlow', 'Hugging Face', 'LangChain', 'LlamaIndex', 'OpenAI / Azure AI', 'Gemini', 'Scikit-learn', 'MLflow', 'XGBoost', 'SHAP', 'Power BI', 'SQL · R', 'React / Next.js', 'Cloudflare Workers', 'Firebase', 'Kokoro TTS', 'three.js', 'Blender'],
  },

  /* Card 4 — 3D tunnel of floating projects (uses the projects list below).
     Every hover on the answer reveals the next one (shuffled, never the same twice in a row). */
  tunnel: {
    question: 'Who are you?',
    answers: [
      'A dreamer who debugs.',
      'A teacher to machines.',
      'A hallucination hunter.',
      'The one who asks the model, "are you sure?"',
      'A translator between humans and models.',
      'A signals engineer who fell for neural nets.',
      'A detective of edge cases.',
      'A coach for stubborn language models.',
      'A guardian of honest AI.',
      'A builder of things that think.',
      'A storyteller with data.',
      'A tinkerer since the soldering iron.',
      'An explorer of latent space.',
      'A seeker of signal in the noise.',
      'A maker of free tools for everyone.',
      'A friend to robots, a critic of their facts.',
      'A night owl with a GPU.',
      'Fluent in Python, Bahasa Indonesia and English.',
      'From Bekasi to Purbalingga to Jakarta, still curious.',
      'A student who never logged off.',
    ],
  },

  /* Card 5 — world map. Pins are placed by lat/lon and cycle in order; without mapBounds
     the map frames itself around them. This box is Java and its neighbours, where both
     roles are: the MSc in Liverpool keeps its line in the CV but not a pin here. */
  mapBounds: { w: 99, e: 118, n: -0.8, s: -12.8 },
  experience: [
    { years: 'Feb 2021 – Jan 2022', org: 'Junior Data Scientist · Zummit Infolabs', role: 'Internship: predictive maintenance ML, TensorFlow, DNNs', place: 'Bekasi, ID', lat: -6.2383, lon: 106.9756 },
    { years: 'Sep 2022 – Sep 2023', org: 'MSc Data Science & AI · University of Liverpool', role: 'Dissertation: Multi-Agent Reinforcement Learning (MARL)', place: 'Liverpool, UK', lat: 53.4084, lon: -2.9916 },
    { years: 'Apr 2024 – 2026', org: 'AI Quality Engineer · Sigma AI', role: 'LLM & Generative AI: RAG auditing, RLHF, LLM QA', place: 'Purbalingga, ID', lat: -7.3881, lon: 109.3639 },
  ],


  /* Projects page. category drives the filter chips and the generated thumbnail style
     (AI Agents → terminal, Dashboard, App, Website, Visual; anything else → pattern).
     Add image: 'img/your-shot.jpg' to use a real screenshot instead.
     tunnelImage / tunnelImageMobile: the dashboard tunnel's own pictures (a dark object floating in the void, made to
     sit in it; 16:9 and 4:3); without them the tunnel uses image / imageMobile. */
  projects: [
    {
      title: 'Ronie: 3D AI Agent', category: 'AI Agents', year: 2026, image: 'img/projects/ronie.webp?v=5', imageMobile: 'img/projects/ronie-mobile.webp?v=2', tunnelImage: 'img/tunnel/ronie.webp?v=2', tunnelImageMobile: 'img/tunnel/ronie-mobile.webp?v=2', colors: ['#ff7a1a', '#7c5cff'],
      tags: ['three.js', 'WebGPU', 'Kokoro TTS', 'Cloudflare Workers', 'Gemini', 'Blender'],
      description: "The 3D AI agent who lives on this website: he answers visitors' questions from real facts only, speaks in a neural voice that runs on their own GPU, reacts with 23 expressions and 23 moves I authored in Blender with Python, and plays a mind-reading game, free to run. Works with any 3D character; the code is an open template.",
      link: 'https://github.com/antonocik/ronie-3d-ai-website-agent', linkText: 'See the case study ↗',
      demo: '#assistant', demoText: 'Meet Ronie →',
    },
    {
      title: 'Raka: Human AI Host', aka: ['Raka', 'Raka human AI host', 'Sagara Studio host'], category: 'AI Agents', year: 2026, image: 'img/projects/raka.webp', imageMobile: 'img/projects/raka-mobile.webp', tunnelImage: 'img/tunnel/raka.webp', tunnelImageMobile: 'img/tunnel/raka-mobile.webp', colors: ['#e8a33d', '#1a1208'],
      tags: ['three.js', 'BM25', 'TTS + lip-sync', 'Ready Player Me', 'Vanilla JS', 'GitHub Pages'],
      description: "A human 3D host who stands beside a website's own pitch and answers for it: a Ready Player Me character in three.js who turns toward the cursor with his neck, head and eye bones, speaks with a lip-sync timeline generated from phonemes, and emotes through smile and eyelid morphs. The answers come from the studio's documents only — BM25 over 44 signed chunks with section synonyms — and when the best score falls under a threshold he says he does not know instead of inventing a figure; every reply carries clickable sources, and inline directives let him scroll to a section, raise a project card or open mail. The brain is swappable between a deterministic local one that needs no API key and OpenAI, Gemini, Anthropic, DeepSeek or Ollama behind the same guardrails, with 101 node:test tests over the core and no runtime dependencies.",
      link: 'https://github.com/antonocik/raka-human-ai-host', linkText: 'See the code on GitHub ↗',
      demo: 'https://antonocik.github.io/raka-human-ai-host/', demoText: 'Meet Raka ↗',
    },
    {
      title: 'Smart Glasses AI Agent', aka: ['Smart Glasses AI Agent', 'smart glasses'], category: 'AI Agents', year: 2026, image: 'img/projects/smart-glasses.webp', imageMobile: 'img/projects/smart-glasses-mobile.webp', tunnelImage: 'img/tunnel/smart-glasses.webp', tunnelImageMobile: 'img/tunnel/smart-glasses-mobile.webp', video: 'media/smart-glasses-film.mp4?v=2', videoPoster: 'img/projects/smart-glasses-film.webp?v=2',
      colors: ['#e879f9', '#111111'],
      tags: ['Python', 'FastAPI', 'Kotlin', 'Gemini Live', 'Meta Wearables SDK', 'Android TV'],
      description: 'An open-source, hands-free AI agent for Ray-Ban Meta glasses: say "Ronie" and just talk. It sees what you see, plays things on your TV and opens them on your laptop, reads a chess board, whispers answer points in interviews and remembers what matters, in Bahasa Indonesia, English or a mix of both. Works with Gemini, Claude, ChatGPT and DeepSeek, free to run.',
      link: 'https://github.com/antonocik/smart-glasses-ai-agent',
      demo: 'https://youtu.be/EHEmLr-u0OI', demoText: 'Watch the launch film ↗',
    },
    {
      title: 'Ronie Pocket: Offline AI on Your Phone', aka: ['Ronie Pocket'], category: 'App', year: 2026, image: 'img/projects/ronie-pocket.webp?v=2', imageMobile: 'img/projects/ronie-pocket-mobile.webp?v=2', tunnelImage: 'img/tunnel/ronie-pocket.webp', tunnelImageMobile: 'img/tunnel/ronie-pocket-mobile.webp',
      colors: ['#8b5cff', '#ff2bd6'],
      tags: ['Kotlin', 'Jetpack Compose', 'llama.cpp', 'Gemma 4', 'Vulkan', 'Stable Diffusion'],
      description: 'An AI assistant and image generator that runs entirely on your phone: Gemma 4 on the phone\'s own GPU through llama.cpp and Vulkan, ready in about 5 seconds, with on-device drawing, voice, encrypted memory, reminders and tools, and optional private web search. No account, no cloud, no tracking, and it works in flight mode.',
      link: 'https://github.com/antonocik/ronie-pocket-offline-mobile-ai',
      demo: 'https://github.com/antonocik/ronie-pocket-offline-mobile-ai/releases/latest', demoText: 'Download the APK ↗',
    },
    {
      title: 'Olist E-Commerce Data Warehouse', aka: ['Olist', 'data warehouse'], category: 'Data Engineering', year: 2026, image: 'img/projects/olist-warehouse.webp', imageMobile: 'img/projects/olist-warehouse-mobile.webp', tunnelImage: 'img/tunnel/olist-warehouse.webp', tunnelImageMobile: 'img/tunnel/olist-warehouse-mobile.webp',
      colors: ['#2f80ed', '#e5484d'],
      tags: ['PostgreSQL', 'SQL', 'dbt', 'Dagster', 'Python', 'Docker'],
      description: 'An end-to-end SQL data warehouse on about 100k real orders from Olist, a Brazilian marketplace: raw CSVs loaded into PostgreSQL, tested by an 80-check data-quality framework, modelled into a star schema that reconciles to the cent, analysed with cohorts, RFM and LTV, tuned with indexes and materialized views (up to about 6,000 times faster), rebuilt in dbt with 88 passing tests, and turned into a dashboard. Its headline finding: a late delivery drops the average review from 4.29 to 2.27 stars.',
      demo: '/projects/olist-dashboard.html', demoText: 'View the dashboard ↗',
      more: '/warehouse', moreText: 'Learn how it\'s made ↗',
    },
    {
      title: 'Radar: Best AI Tools', aka: ['Radar', 'Best AI Tools on the Radar'], category: 'Website', year: 2026, image: 'img/projects/radar.webp?v=2', imageMobile: 'img/projects/radar-mobile.webp?v=2', tunnelImage: 'img/tunnel/radar.webp', tunnelImageMobile: 'img/tunnel/radar-mobile.webp',
      colors: ['#ff7a1a', '#7cc4ff'],
      tags: ['JavaScript', 'Cloudflare Workers', 'Workers AI', 'GitHub Actions', 'SEO', 'Open data'],
      description: 'The best AI tools on the radar, updated every week: 6,300+ AI tools ranked by category, a Top 50 and new releases, plus the latest AI news and the open models trending on Hugging Face. Ask it what you need in plain words and it suggests the tools that fit, even with typos. Rebuilt twice a week by GitHub Actions, with 1,200 pages for search engines and an open list on GitHub.',
      link: 'https://github.com/antonocik/best-ai-tools', linkText: 'See the list on GitHub ↗',
      demo: '#radar', demoText: 'Open Radar →',
    },
    {
      title: 'Marbel AI', aka: ['Marbel AI v2', 'Marbel AI v2.1', 'MarbelAI v2'], category: 'App', year: 2026, image: 'img/projects/marbel-ai.webp', imageMobile: 'img/projects/marbel-ai-mobile.webp', tunnelImage: 'img/tunnel/marbel-ai.webp', tunnelImageMobile: 'img/tunnel/marbel-ai-mobile.webp',
      colors: ['#ff4d8d', '#7c5cff'],
      tags: ['Vanilla JS', 'Node.js', 'AI Chat', 'Image Generation', 'a0.dev'],
      description: 'A free AI workspace with no account and no key: chat across seven free models, the fastest picked for you and a failover across four upstreams when one is rate-limited, then flip the same box to image mode and it draws, or to video mode and it pans slowly across the drawing. Around the chat sit the panels a workspace needs, Files, Terminal, Browser and a sandboxed Canvas preview, served by a small Node process.',
      demo: 'https://antonocik.github.io/MarbelAIv2/', demoText: 'Open Marbel AI ↗',
      link: 'https://github.com/antonocik/MarbelAIv2', linkText: 'See the code on GitHub ↗',
    },
    {
      title: 'Marbel AI v1', aka: ['Marbel AI v1', 'MarbelAI', 'Marbel AI web and Android'], category: 'App', year: 2026, image: 'img/projects/marbel-ai-v1.webp', imageMobile: 'img/projects/marbel-ai-v1-mobile.webp', tunnelImage: 'img/tunnel/marbel-ai-v1.webp', tunnelImageMobile: 'img/tunnel/marbel-ai-v1-mobile.webp',
      colors: ['#7c5cff', '#00b8a9'],
      tags: ['Vanilla JS', 'Node.js', 'Capacitor', 'Android', 'AI Chat', 'a0.dev'],
      description: 'The earlier Marbel AI, built for the web and Android: a free multi-model chat that picks the fastest model for you and fails over across four upstreams when one is rate-limited, then flips to image generation or a slow Ken Burns video illustration. It runs without a backend on GitHub Pages and inside a Capacitor Android shell, keeps several conversation threads, follows the system light or dark theme, and stays comfortable on a phone. Vanilla JavaScript in front, a small Node proxy behind it, and an APK built from the same code.',
      demo: 'https://antonocik.github.io/MarbelAI/', demoText: 'Open Marbel AI v1 ↗',
      link: 'https://github.com/antonocik/MarbelAI', linkText: 'See the code on GitHub ↗',
    },
    {
      title: 'An AV', aka: ['An AV', 'ANAv', 'An AV security suite'], category: 'App', year: 2026, image: 'img/projects/an-av.webp', imageMobile: 'img/projects/an-av-mobile.webp', tunnelImage: 'img/tunnel/an-av.webp', tunnelImageMobile: 'img/tunnel/an-av-mobile.webp',
      colors: ['#22d3ee', '#0e7490'],
      tags: ['Python', 'YARA', 'ClamAV', 'SQLite', 'CustomTkinter'],
      description: 'An antivirus you can inspect: seven independently switchable shields over hash, YARA and PE analysis, from the real-time file and download guard to USB, ransomware canaries, startup persistence, hosts, privacy and the network, with a quarantine vault that is encrypted, HMAC-checked and hands a file back intact. A Python desktop agent on CustomTkinter and SQLite, plus a web console that shows the perimeter live: posture score, threats blocked, and the source IPs ranked by risk.',
      demo: 'https://antonocik.github.io/ANAv/', demoText: 'Open the console ↗',
      link: 'https://github.com/antonocik/ANAv', linkText: 'See the code on GitHub ↗',
    },
    {
      title: 'Sorai', aka: ['Sorai', 'Sorai social'], category: 'Website', year: 2026, image: 'img/projects/sorai.webp', imageMobile: 'img/projects/sorai-mobile.webp', tunnelImage: 'img/tunnel/sorai.webp', tunnelImageMobile: 'img/tunnel/sorai-mobile.webp',
      colors: ['#ff6900', '#ff2d6f'],
      tags: ['Next.js', 'Expo', 'Fastify', 'PostgreSQL', 'MediaMTX'],
      description: 'A self-hosted social platform that refuses to pick a format: microblog, gallery, 16:9 video and 9:16 shorts, live streaming with OBS stream keys, tips, and a creator wallet that actually pays out, as one Next.js web app and one Expo app over one typed API. Underneath sits a Turborepo monorepo of Fastify, Prisma and PostgreSQL, with Redis-cached feed ranking, BullMQ transcodes to adaptive HLS through FFmpeg, MediaMTX turning RTMP into HLS, MinIO for the media, and Socket.IO carrying the DMs.',
      demo: 'https://antonocik.github.io/sorai/', demoText: 'Open the live demo ↗',
      link: 'https://github.com/antonocik/sorai', linkText: 'See the code on GitHub ↗',
    },
    {
      title: 'Zeul: Wallpaper App', aka: ['Zeul'], category: 'App', year: 2026, image: 'img/projects/zeul.webp', imageMobile: 'img/projects/zeul-mobile.webp', tunnelImage: 'img/tunnel/zeul.webp', tunnelImageMobile: 'img/tunnel/zeul-mobile.webp', colors: ['#eb6834', '#111111'],
      tags: ['Kotlin', 'Jetpack Compose', 'Supabase', 'Edge Functions', 'Android'],
      description: 'A free, open-source Android wallpaper app: hand-picked HD and AMOLED wallpapers, a For You feed that learns your style, search with colour filters, community uploads with built-in moderation, and an auto wallpaper changer, in a soft, tactile UI with a hamster mascot. Open source (GPL-3.0).',
      link: 'https://github.com/antonocik/ZeulWallpaperApp',
      demo: 'https://github.com/antonocik/ZeulWallpaperApp/releases/latest', demoText: 'Download the APK ↗',
    },
    {
      title: 'YouTube Agentic AI Studio', category: 'AI Agents', year: 2026, image: 'img/projects/youtube-agentic-ai-studio.webp', imageMobile: 'img/projects/youtube-agentic-ai-studio-mobile.webp', tunnelImage: 'img/tunnel/youtube-agentic-ai-studio.webp', tunnelImageMobile: 'img/tunnel/youtube-agentic-ai-studio-mobile.webp', colors: ['#c6f432', '#7c5cff'],
      tags: ['Python', 'Gemini', 'LangChain', 'Edge TTS', 'YouTube API'],
      description: 'A 100% free AI pipeline that researches, scripts, narrates, animates and auto-uploads faceless YouTube videos, one command, zero cost per video. 96★ on GitHub.',
      link: 'https://github.com/antonocik/youtube-agentic-ai-studio',
    },
    {
      title: 'ResRescue', category: 'App', year: 2026, image: 'img/projects/resrescue.webp', imageMobile: 'img/projects/resrescue-mobile.webp', tunnelImage: 'img/tunnel/resrescue.webp', tunnelImageMobile: 'img/tunnel/resrescue-mobile.webp', colors: ['#7c5cff', '#22d3ee'],
      tags: ['React 18', 'Electron', 'Gemini API', 'Vite', 'Tailwind'],
      description: 'A free AI-powered app, in your browser or on Windows, that rewrites your resume to beat Applicant Tracking Systems, finds skill gaps, writes cover letters and exports pixel-perfect PDF & DOCX. The Windows app also searches job boards.',
      link: 'https://github.com/antonocik/Resrescue-ats-resume-optimizer',
      demo: '/resrescue/', demoText: 'Open the web version ↗',
    },
    {
      title: 'TriviaFlux', category: 'App', year: 2026, image: 'img/projects/triviaflux.webp', imageMobile: 'img/projects/triviaflux-mobile.webp', tunnelImage: 'img/tunnel/triviaflux.webp', tunnelImageMobile: 'img/tunnel/triviaflux-mobile.webp', colors: ['#ff4fd8', '#22d3ee'],
      tags: ['Next.js 15', 'TypeScript', 'Firebase', 'Genkit'],
      description: 'An AI-powered trivia game with Genkit-generated questions, four game modes, real-time leaderboards, a cyberpunk UI and a full Android APK release.',
      link: 'https://github.com/antonocik/triviaflux',
    },
    {
      title: 'Titanic Survival Predictor', category: 'Dashboard', year: 2026, image: 'img/projects/titanic-survival-predictor.webp', imageMobile: 'img/projects/titanic-survival-predictor-mobile.webp', tunnelImage: 'img/tunnel/titanic-survival-predictor.webp', tunnelImageMobile: 'img/tunnel/titanic-survival-predictor-mobile.webp', colors: ['#3b82f6', '#5eead4'],
      tags: ['XGBoost', 'SHAP', 'Streamlit', 'Plotly'],
      description: 'An interactive ML explainability dashboard: survival prediction, passenger search, a fairness audit and model insights powered by XGBoost and SHAP.',
      link: 'https://github.com/antonocik/titanic-survival-predictor',
    },
    {
      title: 'Interdimensional Cable', category: 'Website', year: 2026, image: 'img/projects/interdimensional-cable.webp', imageMobile: 'img/projects/interdimensional-cable-mobile.webp', tunnelImage: 'img/tunnel/interdimensional-cable.webp', tunnelImageMobile: 'img/tunnel/interdimensional-cable-mobile.webp', colors: ['#4ade80', '#a78bfa'],
      tags: ['Vanilla JS', 'Canvas', 'Web Audio API', 'YouTube API'],
      description: 'A nostalgic analog-TV simulator inspired by Rick and Morty, no algorithm, no grid, just a non-stop stream of curated rabbit holes behind a CSS CRT and a 60fps canvas static engine.',
      link: 'https://antonocik.github.io/InterdimentionalCable/',
    },
    {
      title: 'Jukebox', aka: ['Jukebox', 'the jukebox'], category: 'Website', year: 2026, image: 'img/projects/jukebox.webp', imageMobile: 'img/projects/jukebox-mobile.webp', tunnelImage: 'img/tunnel/jukebox.webp', tunnelImageMobile: 'img/tunnel/jukebox-mobile.webp', colors: ['#ffb257', '#ff4f8b'],
      tags: ['three.js', 'WebGL', 'Web Audio API', 'Canvas', 'Vanilla JS'],
      description: 'A room you can play: six records of mine on a turntable, and each one lights a small city that rises out of the groove. The room, the sleeve art and the music are all drawn and synthesised in the browser, three.js for the scene and Web Audio for the records, so nothing streams and nothing is sampled. Space plays and pauses, the arrows skip, and a code panel shows the track playing.',
      demo: 'https://antonocik.github.io/jukebox/', demoText: 'Play the jukebox ↗',
      link: 'https://github.com/antonocik/jukebox', linkText: 'See the code on GitHub ↗',
    },
    {
      title: 'Lumora: Film Studio', aka: ['Lumora', 'Lumora Studio', 'Lumora film studio'], category: 'Website', year: 2026, image: 'img/projects/lumora.webp', imageMobile: 'img/projects/lumora-mobile.webp', tunnelImage: 'img/tunnel/lumora.webp', tunnelImageMobile: 'img/tunnel/lumora-mobile.webp', colors: ['#ff5b2e', '#f0a53d'],
      tags: ['TypeScript', 'React', 'Vite', 'Web Audio API', 'MediaRecorder'],
      description: 'A film studio that runs in a browser tab: one brief becomes a six-scene storyboard with captions written for each scene, licence-clean archive visuals pulled from Wikimedia Commons, a generative score and a WebM master, all in one workspace. No login, no credits, no watermark, and a local director engine that keeps working without an API key. TypeScript and React over Vite, MediaRecorder for the export, Web Audio for the music, nine visual styles, from Pixar 3D to Noir.',
      demo: 'https://antonocik.github.io/lumora-studio/', demoText: 'Open the studio ↗',
      link: 'https://github.com/antonocik/lumora-studio', linkText: 'See the code on GitHub ↗',
    },
    {
      title: 'ChemScreen', aka: ['ChemScreen', 'chem screen'], category: 'Dashboard', year: 2026, image: 'img/projects/chemscreen.webp', imageMobile: 'img/projects/chemscreen-mobile.webp', tunnelImage: 'img/tunnel/chemscreen.webp', tunnelImageMobile: 'img/tunnel/chemscreen-mobile.webp', colors: ['#5fe0b8', '#0f766e'],
      tags: ['TypeScript', 'React', 'FastAPI', 'RDKit', 'Python'],
      description: 'A compound screening console: 1346 candidates, from 64 reference drugs to 1174 analogs and a 108-compound challenge set, filtered live as you drag. Presets cover Rule of Five, lead-like, fragment-like, CNS-penetrant, clean-ADMET and oral-exposure screens; physicochemical sliders carry their own histograms, so you can see how much of the library each cut keeps. The triage row tracks matched count, pass rate, median QED and logS, hERG-safe and PAINS-free share, and the property space scatters molecular weight against logP. Results sort by QED into a compound dossier, every run lands in a history you can reproduce, and the export is a CSV or SDF that matches the run. TypeScript and React in front, FastAPI and RDKit behind the data.',
      demo: 'https://antonocik.github.io/chemscreen/', demoText: 'Open the console ↗',
      link: 'https://github.com/antonocik/chemscreen', linkText: 'See the code on GitHub ↗',
    },
    {
      title: 'Lumina: Finance Analytics Dashboard', aka: ['Lumina', 'Lumina Dashboard', 'finance dashboard'], category: 'Dashboard', year: 2026, image: 'img/projects/lumina.webp', imageMobile: 'img/projects/lumina-mobile.webp', colors: ['#3a63f5', '#22d3ee'],
      tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'SVG charts'],
      description: 'A finance analytics dashboard in Bahasa Indonesia: revenue, customers, traffic and transactions across six views, custom SVG charts with hover tooltips, a command palette, and a light or dark theme that remembers the choice. Built with React, TypeScript, Vite and Tailwind, with every figure demo data and the interface as the product.',
      demo: 'https://antonocik.github.io/lumina-dashboard/', demoText: 'Open the dashboard ↗',
      link: 'https://github.com/antonocik/lumina-dashboard', linkText: 'See the code on GitHub ↗',
    },
    {
      title: 'NUSA: Architecture Studio', aka: ['NUSA', 'NUSA studio', 'architecture studio'], category: 'Website', year: 2026, image: 'img/projects/nusa.webp', imageMobile: 'img/projects/nusa-mobile.webp', colors: ['#c4552e', '#1f4d3f'],
      tags: ['HTML', 'CSS', 'JavaScript', 'Responsive', 'GitHub Pages'],
      description: 'A fictional Jakarta architecture and interior studio, drawn and written from scratch: an editorial grid, a live WIB clock, a building illustration in the hero, project and studio pages, and a contact flow. No stock photos and no placeholder copy, just HTML, CSS and JavaScript on GitHub Pages.',
      demo: 'https://antonocik.github.io/NUSA/', demoText: 'Visit the studio ↗',
      link: 'https://github.com/antonocik/NUSA', linkText: 'See the code on GitHub ↗',
    },
    {
      title: 'Nebula AI: Creative Studio', aka: ['Nebula AI', 'Nebula', 'Nebula studio'], category: 'App', year: 2026, image: 'img/projects/nebula-ai.webp', imageMobile: 'img/projects/nebula-ai-mobile.webp', colors: ['#7c5cff', '#22d3ee'],
      tags: ['JavaScript', 'AI Chat', 'Image Generation', 'Video', 'Prompt Library'],
      description: 'An AI workspace that stays in one tab: streaming chat, image generation, short video clips, a gallery of what you made, saved conversations and a prompt library. Pick a model, switch between talking, drawing and animating, and keep the thread.',
      demo: 'https://antonocik.github.io/NebulaAI/', demoText: 'Open the studio ↗',
      link: 'https://github.com/antonocik/NebulaAI', linkText: 'See the code on GitHub ↗',
    },
    {
      title: 'Sahabat Belajar AI', aka: ['Sahabat Belajar AI', 'Sahabat AI'], category: 'App', year: 2026, image: 'img/projects/sahabat-belajar-ai.webp', imageMobile: 'img/projects/sahabat-belajar-ai-mobile.webp', colors: ['#38bdf8', '#fbbf24'],
      tags: ['HTML', 'Gemini API', 'Text-to-Speech', 'Image Generation', 'Education'],
      description: 'A friendly study companion for students: ask a question in plain Indonesian, get an answer, turn a prompt into a picture, or have the reply read aloud. One HTML file, a user-supplied Gemini key and no backend, built to make practice feel like a conversation.',
      demo: 'https://antonocik.github.io/sahabat-belajar-ai/', demoText: 'Start learning ↗',
      link: 'https://github.com/antonocik/sahabat-belajar-ai', linkText: 'See the code on GitHub ↗',
    },
  ],

  /* Library page, case studies — shown as standing 3D books. Built from the experience highlights
     on your GitHub README.
       spine      — spine colour; ink = spine text colour; coverInk = title colour on the cover
       coverTitle — short title printed on the generated cover
       cover      — cover art (3:4, e.g. 900×1200; WebP keeps it small). Until that file exists,
                    a generated cover is shown instead — just save your image at this path. */
  caseStudies: [
    {
      title: 'Auditing RAG systems to cut hallucinations', coverTitle: 'Fewer Hallucinations', year: 2025,
      spine: '#e8553b', ink: '#fff4ec', coverInk: '#d8432a', colors: ['#f6b9c4', '#2f6b3a'], cover: 'img/covers/rag-hallucinations.webp?v=2',
      tags: ['RAG', 'Generative AI', 'Evaluation'],
      description: 'Audited RAG-based NLP and Generative AI systems, tracing hallucinations back to their sources and improving dataset accuracy by 18%.',
      link: '#',
    },
    {
      title: 'Keeping 14+ multilingual LLM projects on-guideline', coverTitle: 'Fourteen Languages, One Rulebook', year: 2025,
      spine: '#1c1c1c', ink: '#f2f0ea', coverInk: '#1c1c1c', colors: ['#efede6', '#1c1c1c'], cover: 'img/covers/multilingual-llm.webp?v=2',
      tags: ['LLM alignment', 'RLHF', 'Team lead'],
      description: 'As Data Controller across 14+ multilingual LLM training projects, held 100% compliance with safety and alignment guidelines while leading a team of 4 reviewers through prompt-response and RLHF datasets.',
      link: '#',
    },
    {
      title: 'A QA framework that made sprints 27% more consistent', coverTitle: '27% More Consistent', year: 2024,
      spine: '#2f6fd6', ink: '#f6e27a', coverInk: '#f6e27a', colors: ['#3a78dd', '#f28c38'], cover: 'img/covers/qa-framework.webp?v=2',
      tags: ['Power BI', 'Quality', 'Agile'],
      description: 'Built Power BI QA tracking that made reviewer output measurable sprint over sprint, and lifted consistency by 27%.',
      link: '#',
    },
    {
      title: 'From clusters to conversions', coverTitle: 'From Clusters to Conversions', year: 2021,
      spine: '#f2e58c', ink: '#2b3fa8', coverInk: '#2b3fa8', colors: ['#f8e1e4', '#2b3fa8'], cover: 'img/covers/clusters-conversions.webp?v=2',
      tags: ['K-Means', 'DBSCAN', 'Predictive ML'],
      description: 'Customer segmentation with K-Means and DBSCAN drove a 27% increase in conversions; behaviour analysis lifted engagement 36%; predictive-maintenance models cut downtime 15%.',
      link: '#',
    },
  ],

  /* Certificates & courses — books on the Library's second shelf, like the case studies.
     `short` is the title on the cover and spine; spine / ink / coverInk / colors are the book's colours; the cover window
     shows `photo` (a picture in img/certs/) or `logo` (an issuer's emblem, in img/logos/) — unless `cover` (a full
     cover in img/covers/) replaces the lot. Opening a book shows the
     one-line `brief`, the skills and the credential id — over `scan` (a picture of the actual certificate, in
     img/certs/scans/) if there is one, else over the book's cover.
     url: link for "Show credential" (leave '' to hide the link). */
  certifications: [
    { short: 'RAG: Retrieval-augmented generation', cover: 'img/covers/cert-rag.webp?v=2', spine: '#2b3fa8', ink: '#f2f0ea', coverInk: '#2b3fa8', colors: ['#dfe6f5', '#2b3fa8'], brief: 'How retrieval-augmented generation works: embeddings and vector databases, retrieval, building RAG pipelines and keeping hallucinations in check.', title: 'RAG: Retrieval-augmented generation', issuer: 'Great Learning', date: 'Oct 2026', id: 'SUYFCKKU', skills: ['RAG Pipelines', 'Embeddings & Vector DBs', 'Information Retrieval', 'LLMs & Prompting'], url: 'https://www.mygreatlearning.com/certificate/SUYFCKKU' },
    { short: 'Generative AI & LLMs', cover: 'img/covers/cert-gen-ai.webp?v=2', spine: '#e8553b', ink: '#fff4ec', coverInk: '#1c1c1c', colors: ['#f6e27a', '#e8553b'], photo: 'img/certs/generative-ai.webp', brief: 'How transformer models and large language models work, and how to put them to work.', title: 'Generative AI: Working with Large Language Models', issuer: 'LinkedIn Learning', date: 'Apr 2026', skills: ['Transformer Models', 'NLP', 'LLMs'], url: 'https://www.linkedin.com/in/antono/details/certifications/' },
    { short: 'Agentic AI', cover: 'img/covers/cert-agentic-ai.webp?v=2', spine: '#1c1c1c', ink: '#f2f0ea', coverInk: '#f2f0ea', colors: ['#1c1c1c', '#ff7a1a'], photo: 'img/certs/agentic-ai.webp', brief: 'Architectures and frameworks for AI agents that plan, use tools and act on their own.', title: 'Agentic AI Fundamentals: Architectures, Frameworks, and Applications', issuer: 'LinkedIn Learning', date: 'Apr 2026', skills: ['AI Agents', 'Agentic AI', 'AI Frameworks'], url: 'https://www.linkedin.com/in/antono/details/certifications/' },
    { short: 'AI in Project Management', cover: 'img/covers/cert-ai-pm.webp?v=2', spine: '#2f6fd6', ink: '#f6e27a', coverInk: '#f6e27a', colors: ['#2f6fd6', '#f6e27a'], photo: 'img/certs/ai-project-management.webp', brief: 'Using AI to plan, track and steer projects.', title: 'AI in Project Management', issuer: 'LinkedIn Learning', date: 'Apr 2026', skills: ['AI for Business', 'Project Management', 'AI'], url: 'https://www.linkedin.com/in/antono/details/certifications/' },
    { short: 'DTS ProA · AI', cover: 'img/covers/cert-dts.webp?v=1', spine: '#2f6b3a', ink: '#f2f0ea', coverInk: '#2f6b3a', colors: ['#efede6', '#2f6b3a'], brief: "AI and machine learning, deep neural networks and SQL, through Kominfo's Digital Talent Scholarship Professional Academy.", title: 'Professional Academy: Artificial Intelligence', issuer: 'Kementerian Komunikasi dan Informatika (Kominfo)', date: 'Jul 2021', skills: ['SQL', 'Deep Neural Networks', 'AI / ML'], url: '' },
    { short: 'Python for AI', cover: 'img/covers/cert-python-ai.webp?v=2', spine: '#f2e58c', ink: '#2b3fa8', coverInk: '#2b3fa8', colors: ['#f2e58c', '#2b3fa8'], photo: 'img/certs/python-for-ai.webp', brief: 'Python programming for AI work.', title: 'Python: Python Programming for Artificial Intelligence', issuer: 'Datai Team', date: 'Aug 2021', id: 'UC-13e67c75-000f-4b88-ae98-24036e560021', skills: ['Python', 'AI'], url: 'https://www.udemy.com/certificate/UC-13e67c75-000f-4b88-ae98-24036e560021/' },
    { short: 'Dicoding · Python', cover: 'img/covers/cert-dicoding.webp?v=1', spine: '#f6b9c4', ink: '#1c1c1c', coverInk: '#1c1c1c', colors: ['#f8e1e4', '#e8553b'], brief: 'Programming in Python, certified by Dicoding Indonesia, the developer academy.', title: 'Memulai Pemrograman dengan Python', issuer: 'Dicoding Indonesia', date: 'Jul 2021', skills: ['Python'], url: '' },
    { short: 'Elements of AI', cover: 'img/covers/cert-elements-ai.webp?v=3', spine: '#ff7a1a', ink: '#1c1c1c', coverInk: '#1c1c1c', colors: ['#f3efe6', '#ff7a1a'], logo: 'img/logos/helsinki.svg', brief: "The basics of AI: what it is, what it can and can't do, and how it learns.", title: 'Elements of AI: Introduction to AI', issuer: 'University of Helsinki', date: 'Jul 2021', skills: ['AI fundamentals'], url: 'https://www.elementsofai.com/' },
  ],

  /* My Profile page (open it from the menu, or go to #profile). */
  profile: {
    // Top row: four cards, each with an icon, a short line, tags and a big title.
    traits: [
      { icon: 'chip', title: 'Rooted in Electronics', text: 'From signals and embedded systems in Bekasi to models and data, I like understanding a system from the hardware up.', tags: ['Signal Processing', 'Embedded Systems', 'Edge AI'] },
      { icon: 'code', title: 'Curiosity = Code', text: 'I turn ideas into working tools, free desktop apps, agent pipelines and games, shipped end to end.', tags: ['Python', 'React', 'Electron', 'Next.js'] },
      { icon: 'shield', title: 'AI Quality Engineer', text: 'In a world of confident models, I make them trustworthy, auditing RAG systems, evaluating LLMs and building RLHF quality frameworks.', tags: ['RAG', 'RLHF', 'LLM Evaluation'] },
      { icon: 'people', title: 'People', text: 'I lead reviewers, work across English and Bahasa Indonesia, and like making complex AI make sense to everyone.', tags: ['Team Lead', 'Multilingual', 'Communicator'] },
    ],
    // Flip card. Front: radar of self-assessed traits (0–100) + goals. Back: photo, quote, mindset.
    persona: {
      traits: [
        { label: 'Analytical', value: 90 },
        { label: 'Curious', value: 95 },
        { label: 'Detail-focused', value: 88 },
        { label: 'Collaborative', value: 78 },
        { label: 'Builder', value: 85 },
      ],
      goal: ['Builds AI people can trust', 'Finds signal in the noise', 'Ships tools that are free for everyone'],
      role: 'AI Engineer · Open to work',
      photo: 'img/profile.webp?v=2',
      quote: 'The best AI system is one that knows what it doesn\'t know.',
      mindset: ['Learns best by building', 'Measures before guessing', 'Treats edge cases as the real test'],
    },
    // Right column. These are measured results from your experience.
    // To show LinkedIn recommendations instead, use { title: 'Their role', sub: 'Company', text: '"Their words…"' }.
    highlightsTitle: 'Impact',
    highlights: [
      { title: '+18% dataset accuracy', sub: 'RAG auditing · Sigma AI', text: 'Traced hallucinations in RAG-based NLP and Generative AI systems back to their sources.' },
      { title: '14+ multilingual LLM projects', sub: 'Data Controller · Sigma AI', text: 'Held 100% compliance with safety and alignment guidelines while leading a team of 4 reviewers.' },
      { title: '27% more consistent sprints', sub: 'Power BI QA framework', text: 'Made reviewer output measurable sprint over sprint across Agile teams.' },
      { title: '15% less downtime', sub: 'Predictive maintenance · Zummit Infolabs', text: 'Python ML models built through feature engineering and model iteration.' },
    ],
  },

  /* R.O.N.I.E. ("Ronie") — Ronie's Own Neural Intelligence Engine: the assistant that opens when
     someone clicks "Hello Stranger".
     Each step: `say` (one line is picked at random), then either `choices`, an `input`,
     or `next` (auto-continues). `progress` fills the bar (0–1).
     {name} is replaced with the visitor's name once they've given it.
     Choices: `to` = next step, `href` = go to a page/link, `set` = remember an answer.
     Steps with `send: 'hire' | 'word'` open the visitor's email app, addressed to `email`. */
  assistant: {
    name: 'Ronie', // R.O.N.I.E. — Ronie's Own Neural Intelligence Engine
    chatUrl: '', // chat backend off: the local clone has no worker
    email: SITE.email, // empty: Ronie points at GitHub instead of a dead mailto
    model: {
      src: 'models/rai-robot.glb',
      credit: 'Sci-fi O.B. Robot Unit TH-ICC02 (animated)',
      creditUrl: 'https://sketchfab.com/3d-models/sci-fi-ob-robot-unit-th-icc02-animated-6c0764c2bc4c4aaa8e03ba1653f455a6',
      author: 'Jungle Jim',
      authorUrl: 'https://sketchfab.com/jungle_jim',
      license: 'CC BY 4.0',
      licenseUrl: 'http://creativecommons.org/licenses/by/4.0/',
    },
    start: 'intro',
    steps: {
      intro: {
        progress: 0.05, next: 'your-name', skipIfName: 'welcome-back', face: 'happy', icon: 'sparkle',
        say: [
          "Hi {visitor}, I'm R.O.N.I.E., Ronie's Own Neural Intelligence Engine. Ronie, to friends.",
          "Oh! A visitor. I'm Ronie, Ronie's Own Neural Intelligence Engine. I basically run this place.",
          "Beep. Boop. Kidding, I'm Ronie, Ronie's Own Neural Intelligence Engine, and I'm fully awake now.",
          "Sorry, I was in sleep mode. Very deep sleep mode. I'm Ronie, Ronie's Own Neural Intelligence Engine.",
          "Whoa, that was a big jump. Hi! I'm Ronie, short for Ronie's Own Neural Intelligence Engine. Long name, small robot.",
          "System check: lights on, fans spinning, dignity mostly intact. Hello, {visitor}! I'm Ronie.",
          "Oh, hi {visitor}. You caught me napping. I'm R.O.N.I.E., Ronie's Own Neural Intelligence Engine, and I was definitely not drooling coolant.",
          "Rebooting charm module… done. Hi, I'm Ronie, Ronie's Own Neural Intelligence Engine. I know everything about him. It's a little awkward.",
          "Hello! I'm Ronie. Antono built me to talk about him, which sounds vain, but I volunteered.",
          "Hi {visitor}! I'm Ronie, Ronie's Own Neural Intelligence Engine. Think of me as his tour guide, with more blinking.",
          "Good timing, I just finished updating myself. Hi, I'm Ronie, Ronie's Own Neural Intelligence Engine.",
        ],
      },
      greeting: {
        progress: 0.12,
        say: [
          "Finally, some company. Talking to my own logs was getting weird. What can I do for you?",
          "You have questions. I have… mostly answers. Pick one.",
          "I've cleared my calendar. Well, I don't have one. But still, how can I help?",
          "Speak, and the model shall respond. Accurately. Antono checks.",
          "Neural engine warm, opinions fully loaded. What brings you here?",
        ],
        choices: [
          { label: 'Work with Antono', to: 'hire-intro', set: { goal: 'hire' } },
          { label: 'Ask me anything', to: 'ask' },
          { label: 'Get to know him', to: 'story-menu' },
          { label: 'Drop a quick word', to: 'word-message', set: { goal: 'word' } },
          { label: 'Show me his work', to: 'work' },
        ],
      },

      // ---------- work with Antono ----------
      'hire-intro': {
        progress: 0.2, next: 'hire-name',
        say: [
          "Ooh, an opportunity. Let me grab my notepad. It's imaginary, but it's very organised.",
          "A collaboration? Now we're talking. Antono will be thrilled, I'll act casual.",
          "Excellent taste. Let's get you on his radar.",
        ],
      },
      'hire-name': {
        progress: 0.3, next: 'hire-post-name',
        input: { name: 'name', label: 'Your name', type: 'text' },
        say: [
          "First things first, who am I talking to?",
          "Let's not be strangers. What's your name?",
          "Name, please. I need something to say dramatically when I tell Antono about this.",
        ],
      },
      'hire-post-name': {
        progress: 0.35, next: 'hire-company',
        say: [
          "Nice to meet you, {name}. I'll remember that. Probably.",
          "{name}. Strong name. Main-character energy.",
          "Got it, {name}. We're officially on a first-name basis.",
        ],
      },
      'hire-company': {
        progress: 0.45, next: 'hire-type',
        input: { name: 'company', label: 'Company or team', type: 'text', optional: true },
        say: [
          "Where are you reaching out from? Company, team, secret lab, all welcome.",
          "Which company or team are you with? You can skip this if it's top secret.",
        ],
      },
      'hire-type': {
        progress: 0.55,
        say: [
          "What kind of thing are we talking about?",
          "Give it to me straight, what's the mission?",
          "So what are we building? A team? A model? A miracle?",
        ],
        choices: [
          { label: 'A full-time role', to: 'hire-brief', set: { kind: 'A full-time role' } },
          { label: 'Contract / freelance', to: 'hire-brief', set: { kind: 'Contract / freelance work' } },
          { label: 'AI quality or LLM evaluation', to: 'hire-brief', set: { kind: 'An AI quality / LLM evaluation project' } },
          { label: 'Something else', to: 'hire-brief', set: { kind: 'Something else' } },
        ],
      },
      'hire-brief': {
        progress: 0.7, next: 'hire-email',
        input: { name: 'brief', label: 'A few lines about it', type: 'text', multiline: true },
        say: [
          "Tell me a little about it. A few lines is perfect, I'll do the rest.",
          "What's the story? The more context, the better Antono's reply.",
        ],
      },
      'hire-email': {
        progress: 0.85, next: 'hire-processing',
        input: { name: 'email', label: 'Your email', type: 'email' },
        say: [
          "And where should Antono reply?",
          "Last thing, your email, so he can get back to you.",
          "Email, please. I promise not to sign you up for my newsletter. I don't have one. Yet.",
        ],
      },
      'hire-processing': {
        progress: 0.95, next: 'hire-completion', send: 'hire',
        say: [
          "Drafting… formatting… adding exactly one polite exclamation mark…",
          "Compiling your message. Running a hallucination check. Clean.",
        ],
      },
      'hire-completion': {
        progress: 1,
        say: [
          "Done! Your email app should be open with everything filled in, just hit send.",
          "Your email is drafted and waiting. One click on send and it's in Antono's inbox.",
        ],
        choices: [
          { label: 'Open the email again', send: 'hire' },
          { label: 'Get to know him', to: 'story-menu' },
          { label: 'Back to the start', to: 'greeting' },
        ],
      },

      // ---------- quick word ----------
      'word-message': {
        progress: 0.4, next: 'word-email',
        input: { name: 'message', label: 'Your message', type: 'text', multiline: true },
        say: [
          "Go on, what's on your mind?",
          "Short and sweet, I'm all ears. Metaphorically.",
          "Type away. I'll pass it on word for word.",
        ],
      },
      'word-email': {
        progress: 0.75, next: 'word-processing',
        input: { name: 'email', label: 'Your email', type: 'email' },
        say: [
          "Where should he reply?",
          "And your email, so this doesn't become a one-way conversation.",
        ],
      },
      'word-processing': {
        progress: 0.95, next: 'word-completion', send: 'word',
        say: ["Packaging your message with care…", "Folding it into a nice little email…"],
      },
      'word-completion': {
        progress: 1,
        say: [
          "Your email app is open with your note, hit send and you're done.",
          "Drafted and ready. Press send and Antono's on it.",
        ],
        choices: [
          { label: 'Open the email again', send: 'word' },
          { label: 'Get to know him', to: 'story-menu' },
          { label: 'Back to the start', to: 'greeting' },
        ],
      },

      // ---------- his work ----------
      work: {
        progress: 0.5,
        say: ["Straight to the good stuff. Where to?", "Pick a door. They all lead somewhere impressive."],
        choices: [
          { label: 'Projects', href: '#projects' },
          { label: 'His library', href: '#library' },
          { label: 'His profile', href: '#profile' },
          { label: 'Back', to: 'greeting' },
        ],
      },

      // ---------- get to know him ----------
      // the conversation starts by asking the visitor's name (remembered on this device), then it's a free chat
      'your-name': {
        progress: 0.15, next: 'ask', skipIfName: 'welcome-back', face: 'curious', icon: 'question',
        input: { name: 'name', label: 'Your name', type: 'text' },
        say: [
          "Before we start, what should I call you?",
          "First things first: who am I talking to?",
          "I'm terrible with names. Mostly because nobody tells me theirs. What's yours?",
          "What's your name? I'll remember it. That's my one party trick.",
          "Quick question before the big ones: what do I call you?",
          "Let's do introductions properly. You know my name, what's yours?",
        ],
      },
      // a returning visitor: one line instead of the intro, then straight to the chat (it shares ask's settings)
      'welcome-back': {
        progress: 0.3, chat: true, face: 'love', icon: 'heart',
        say: [
          "Wait, {name}? You came back! I'm… not crying. That's coolant. Ask me anything about Antono.",
          "{name}! Welcome back. I kept your seat warm, well, my fans did. What do you want to know about Antono?",
          "Oh, hi {name}. I remembered your name. I've been practising. Ask away about Antono.",
          "{name}! You're back. I'd hug you, but I'm mostly sharp edges. So, what about Antono?",
          "Look who it is, {name}! My memory banks lit up. Literally, check my chest. Ask me anything about him.",
          "Hey {name}. I told the other robots you'd come back. There are no other robots. Still, I was right. What shall we talk about?",
          "Welcome back, {name}. Pick up where we left off, or start fresh, ask me anything about Antono.",
        ],
      },
      // free chat: questions go to a small AI model (worker/), grounded only in this file's facts
      ask: {
        progress: 0.3, chat: true, face: 'happy', icon: 'speech',
        say: [
          "Right, {name}. Ask me anything about Antono, his work, projects, skills, or how to reach him.",
          "Okay {name}, ask me anything about him. I've read everything he's written. Twice.",
          "So, {name} – questions about Antono? Fire away. I'll answer as honestly as a robot can.",
          "Alright {name}, I'm all yours. Ask me about Antono, work, projects, skills, anything.",
          "Go ahead, {name}. Ask me anything about Antono. I promise to only overshare a little.",
          "Okay {name}, the floor is yours. What do you want to know about him?",
        ],
        fallback: "Sorry {name}, my chat brain is taking a nap right now (free-tier robots need sleep too). Try again in a bit, or email Antono at {email}.",
        quota: "Okay, confession, {name}: I've talked so much today that I've used up my free brain juice. I recharge overnight, or email Antono at {email}.",
        // tap-to-ask questions under the box, for anyone who'd rather not type (shown two at a time, best first)
        suggest: [
          'What has he built?',
          'Is he open to new roles?',
          'What does Antono do?',
          "What's his tech stack?",
          'Where has he worked?',
          'Why should I hire him?',
          'What did he study?',
          'How do I contact him?',
          'Tell me a fun fact about him',
        ],
      },

      'story-menu': {
        progress: 0.2,
        say: [
          "What do you want to know? I have opinions on all of it.",
          "Pick a topic. I've read his entire LinkedIn. Twice.",
          "Where should we start?",
        ],
        choices: [
          { label: 'His journey', to: 'journey-1' },
          { label: 'What he builds', to: 'builds-1' },
          { label: 'How he works', to: 'works-1' },
          { label: 'Fun facts', to: 'facts-1' },
          { label: 'Back to the start', to: 'greeting' },
        ],
      },
      'journey-1': { progress: 0.25, story: 'journey-2', say: ["It started in Bekasi, with electronics: signals, embedded systems, the hardware underneath."] },
      'journey-2': { progress: 0.4, story: 'journey-3', say: ["Signals and circuits by day… and a growing obsession with machine learning by night."] },
      'journey-3': { progress: 0.55, story: 'journey-4', say: ["In 2021 he joined Zummit Infolabs in Bekasi as a Junior Data Scientist. His models cut equipment downtime by 15%."] },
      'journey-4': { progress: 0.7, story: 'journey-5', say: ["Then the UK: an MSc in Data Science & AI at the University of Liverpool, with a dissertation on multi-agent reinforcement learning."] },
      'journey-5': { progress: 0.85, story: 'story-done', say: ["Most recently he was an AI Quality Engineer at Sigma AI in Purbalingga, making large language models more trustworthy. Now he's in Jakarta, and open to work."] },
      'builds-1': { progress: 0.3, story: 'builds-2', say: ["He builds free tools. Like ResRescue, a desktop app that rewrites résumés to get past applicant tracking systems."] },
      'builds-2': { progress: 0.5, story: 'builds-3', say: ["And a YouTube Agentic AI Studio that researches, scripts, narrates and uploads videos on its own. 96 stars on GitHub."] },
      'builds-3': { progress: 0.7, story: 'builds-4', say: ["There's TriviaFlux, an AI trivia game, and a Titanic survival predictor that explains its own decisions with SHAP."] },
      'builds-4': { progress: 0.85, story: 'story-done', say: ["And Interdimensional Cable, a retro TV that streams random rabbit holes. The man has range."] },
      'works-1': { progress: 0.3, story: 'works-2', say: ["At Sigma AI he audited RAG systems, tracing hallucinations back to their source. Dataset accuracy went up 18%."] },
      'works-2': { progress: 0.5, story: 'works-3', say: ["He's been data controller on 14+ multilingual LLM projects, with 100% compliance on safety and alignment guidelines."] },
      'works-3': { progress: 0.7, story: 'works-4', say: ["He led a team of four reviewers on RLHF datasets, and built Power BI tracking that made the team 27% more consistent."] },
      'works-4': { progress: 0.85, story: 'story-done', say: ["His rule of thumb: the best AI system is one that knows what it doesn't know. I'm working on it."] },
      'facts-1': { progress: 0.3, story: 'facts-2', say: ["He speaks English and Bahasa Indonesia. And Python. Fluent in all three."] },
      'facts-2': { progress: 0.5, story: 'facts-3', say: ["He's an AI Professional out of the Digital Talent Scholarship, Kominfo's professional academy."] },
      'facts-3': { progress: 0.7, story: 'facts-4', say: ["He runs a YouTube channel, Eldritch Lore, where an AI pipeline does the heavy lifting."] },
      'facts-4': { progress: 0.85, story: 'story-done', say: ["He built this whole website. Including me. I'm still deciding how I feel about that."] },
      'story-done': {
        progress: 1,
        say: ["Want to hear about something else?", "There's more where that came from. Pick another?", "Not bad for one human, right? What next?"],
        choices: [
          { label: 'His journey', to: 'journey-1' },
          { label: 'What he builds', to: 'builds-1' },
          { label: 'How he works', to: 'works-1' },
          { label: 'Fun facts', to: 'facts-1' },
          { label: 'Work with Antono', to: 'hire-intro', set: { goal: 'hire' } },
        ],
      },
    },
    // the guessing game (like Akinator): the visitor thinks of someone or something, Ronie asks and guesses
    game: {
      // the invite under the chat
      offer: { kicker: 'Mini game · 20 questions or so', title: 'Want me to read your mind?', sub: "Think of anyone, real or fictional. I'll guess who." },
      first: 'Is it a real person, not a fictional character?',
      intro: [
        "Okay {name}: think of a famous person, a character, an animal or a thing. Don't tell me. I'll read your mind. With questions. Ready?",
        "Game time! Think of someone or something famous, real or fictional. I'll guess it. Probably. Ready?",
      ],
      win: [
        "I knew it! I mean, I calculated it. Same thing. Another round, {name}?",
        "Yes! Mind: read. Fans: spinning with joy. Again?",
        "Got it! Don't tell Antono, but that was my favourite part of today.",
      ],
      lose: [
        "Okay, you beat me, {name}. My circuits are humbled. Who was it?",
        "I give up. That's… not something I say often. Who were you thinking of?",
      ],
      reveal: [
        "{answer}! Of course. I was one question away. Probably. Rematch?",
        "{answer}?! That's… fine. That's fine. I'm fine. Rematch?",
      ],
      fallback: "My guessing brain just went to sleep, {name}. Let's try again in a bit.",
      quota: "I've played so much today that my free brain juice ran out, {name}. Rematch tomorrow?",
    },
  },
};

// the welcome-back line opens the chat too: it takes ask's suggestions and messages (its own lines, face and icon win)
{ const S = window.PORTFOLIO.assistant.steps; S['welcome-back'] = { ...S.ask, ...S['welcome-back'] }; }
