import { WebGLShader } from "./components/ui/web-gl-shader"
import { AnimatedGallery } from "./components/ui/animated-gallery"
import { useState, useEffect } from "react"
import "./index.css"

// Base URL for assets (handles GitHub Pages subdirectory)
const BASE = import.meta.env.BASE_URL

function App() {
  const [activeTab, setActiveTab] = useState("martial")
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')
    const revealOnScroll = () => {
      reveals.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 80) {
          el.classList.add('active')
        }
      })
    }
    window.addEventListener('scroll', revealOnScroll)
    revealOnScroll()

    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]')
    anchorLinks.forEach(anchor => {
      anchor.addEventListener('click', function (e: Event) {
        e.preventDefault()
        const href = (e.currentTarget as HTMLAnchorElement).getAttribute('href')
        if (href) {
          const target = document.querySelector(href)
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' })
          }
        }
      })
    })

    return () => {
      window.removeEventListener('scroll', revealOnScroll)
    }
  }, [])

  const toggleStory = (id: string, btn: HTMLButtonElement) => {
    const content = document.getElementById(id)
    if (content && btn) {
      content.classList.toggle('expanded')
      btn.classList.toggle('expanded')
      btn.innerHTML = content.classList.contains('expanded')
        ? 'Collapse <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>'
        : 'Read more <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>'
    }
  }

  return (
    <div className="relative min-h-screen bg-white">
      {/* WebGL Shader Background - fixed behind everything */}
      <div className="fixed inset-0 z-0 bg-white">
        <WebGLShader />
      </div>

      {/* Original Portfolio Content - on top of WebGL background */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="glass fixed top-6 left-1/2 -translate-x-1/2 px-7 py-3 z-[100] flex gap-8 items-center">
          <a href="#story" className="text-text-secondary text-sm font-medium transition-colors hover:text-text-primary">Story</a>
          <a href="#channel" className="text-text-secondary text-sm font-medium transition-colors hover:text-text-primary">Channel</a>
          <a href="#dev" className="text-text-secondary text-sm font-medium transition-colors hover:text-text-primary">Projects</a>
          <a href="#achievements" className="text-text-secondary text-sm font-medium transition-colors hover:text-text-primary">Achievements</a>
          <a href="#sports" className="text-text-secondary text-sm font-medium transition-colors hover:text-text-primary">Sports</a>
        </nav>

        {/* Hero Section */}
        <section className="hero min-h-screen flex items-center justify-center pt-0 px-8">
          <div className="hero-container grid grid-cols-1 md:grid-cols-2 gap-16 items-center w-full max-w-6xl">
            <div className="hero-content text-text-primary">
              <p className="hero-greeting mb-4 opacity-0 animate-fadeUp">Hi, I'm</p>
              <h1 className="hero-name mb-6 opacity-0 animate-fadeUp" style={{animationDelay: '0.2s'}}>
                Roman<br/><em>Makarov</em>
              </h1>
              <p className="hero-description max-w-md opacity-0 animate-fadeUp" style={{animationDelay: '0.4s'}}>
                15 years old. Irkutsk, Russia. Earning since age 10, building projects, creating content, and never afraid to work hard.
              </p>
              <div className="hero-tags flex flex-wrap gap-2.5 mt-8 opacity-0 animate-fadeUp" style={{animationDelay: '0.6s'}}>
                <span className="hero-tag glass">Developer</span>
                <span className="hero-tag glass">Content Creator</span>
                <span className="hero-tag glass">Athlete</span>
                <span className="hero-tag glass">Olympiad Medalist</span>
                <span className="hero-tag glass">Awarded by EN+</span>
                <span className="hero-tag glass">Aspiring International Student</span>
              </div>
            </div>
            <div className="hero-photo-wrapper relative opacity-0 animate-fadeIn" style={{animationDelay: '0.5s'}}>
              <img src={`${BASE}images/hero.webp`} alt="Roman Makarov" className="hero-photo w-full aspect-[4/5] object-cover rounded-3xl shadow-2xl" />
              <div className="hero-decoration absolute -top-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-br from-blue-300/60 to-purple-300/50 backdrop-blur-sm border border-white/40 -z-10"></div>
              <div className="hero-decoration-2 absolute bottom-8 -left-6 w-16 h-16 rounded-full bg-gradient-to-br from-yellow-300/50 to-red-300/40 backdrop-blur-sm border border-white/40 -z-10"></div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section id="story" className="story bg-[#f5f5f0] rounded-[32px] p-12 md:p-16 my-12 mx-auto max-w-6xl relative overflow-hidden">
          <div className="story::before absolute -top-12 -right-12 w-48 h-48 rounded-full bg-gradient-to-br from-blue-300/30 to-purple-300/20 backdrop-blur-[30px] border border-white/30"></div>

          <div className="section-header text-center mb-12 reveal">
            <p className="section-label text-accent text-xs font-semibold tracking-widest uppercase mb-2">My path</p>
            <h2 className="section-title">My Story</h2>
          </div>

          <div className="story-timeline flex flex-col gap-0 relative z-10">
            {/* Story Item 1 */}
            <div className="story-item grid grid-cols-1 md:grid-cols-[180px_1fr] gap-10 py-10 border-b border-black/6 reveal">
              <div className="story-meta text-right pr-6 border-r-2 border-accent md:text-right md:pr-6 md:border-r-2 md:border-b-0 text-left pl-0 border-l-0 border-b-2 pb-3">
                <div className="story-year">2019</div>
                <div className="story-age text-xs text-text-muted">10 years old</div>
              </div>
              <div className="story-content">
                <h3 className="story-heading">First Earnings & Crypto Mining</h3>
                <p className="story-preview text-text-secondary text-sm leading-relaxed">
                  I earned my first money through sports — pull-ups. My dad motivated me: 10 pull-ups = 100 rubles. Over time I saved 20,000 rubles and made a risky investment...
                </p>
                <div className="story-full max-h-0 overflow-hidden transition-all duration-500 opacity-0" id="story-1">
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    I earned my first money through sports — specifically, pull-ups. I always struggled with them despite doing judo since age 4 and winning first places in competitions. So my dad decided to motivate me with money: 10 pull-ups = 100 rubles. It was incredibly hard — I still remember pushing through the pain just to earn money for toys I wanted so badly.
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    But after a while, I decided that 1,000-ruble toys weren't enough, and the question arose: "How can I earn more?" The simplest answer was to do more pull-ups — which I did. Through competitions, I saved up a significant amount for me — 20,000 rubles.
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    That's when my dad saw an opportunity to teach me how to multiply income with brains and patience. He proposed a deal: I buy two mining machines at 20,000 rubles each. I pay for one in full, and he loans me the money for the second — which I'd pay back from the first profits.
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    It was incredibly hard to take that risk since the money was earned through so much effort. But I trusted my dad and went for it. That was probably the best decision of my life. From that moment, the Bitcoin I was mining started growing, and having bought it at the old price, I was earning enough to afford a computer at age 10 with my own money, then a watch, VR headset, and a new phone.
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    My crypto wallet could hold tens of thousands, sometimes over a hundred thousand rubles — all at an age when my peers were asking for pocket money. Since then, my worldview has fundamentally changed. My last purchase with that money was about two years ago when I sold my VR headset and old phone to buy a new one.
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    But nothing lasts forever — my equipment became obsolete about three years ago, and new electricity tariffs would have killed whatever income remained. So my cryptocurrency mining story ended there. But it was only the beginning of my journey in earning money.
                  </p>
                  <div className="photo-gallery flex gap-3 mt-6 overflow-x-auto pb-2">
                    <img src={`${BASE}images/mining-wallet.webp`} alt="Crypto wallet" className="w-36 h-24 object-cover rounded-xl flex-shrink-0 transition-transform hover:scale-105 cursor-pointer" loading="lazy" />
                    <img src={`${BASE}images/mining-childhood.webp`} alt="Childhood" className="w-36 h-24 object-cover rounded-xl flex-shrink-0 transition-transform hover:scale-105 cursor-pointer" loading="lazy" />
                  </div>
                </div>
                <button
                  className="story-toggle inline-flex items-center gap-2 mt-4 px-4 py-2 bg-accent-soft rounded-full text-accent text-xs font-medium transition-all hover:bg-accent hover:text-white"
                  onClick={(e) => toggleStory('story-1', e.currentTarget)}
                >
                  Read more <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                </button>
              </div>
            </div>

            {/* Story Item 2 */}
            <div className="story-item grid grid-cols-1 md:grid-cols-[180px_1fr] gap-10 py-10 border-b border-black/6 reveal">
              <div className="story-meta text-right pr-6 border-r-2 border-accent md:text-right md:pr-6 md:border-r-2 md:border-b-0 text-left pl-0 border-l-0 border-b-2 pb-3">
                <div className="story-year">2024</div>
                <div className="story-age text-xs text-text-muted">14 years old</div>
              </div>
              <div className="story-content">
                <h3 className="story-heading">Working at a Car Wash</h3>
                <p className="story-preview text-text-secondary text-sm leading-relaxed">
                  My second earning experience was even harder. Working at a robot car wash with a three-two schedule, including night shifts from 8 PM to 8 AM. For three months I pretended to be 18...
                </p>
                <div className="story-full max-h-0 overflow-hidden transition-all duration-500 opacity-0" id="story-2">
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    This was my second earning experience, but it was even tougher than the first since I worked at a robot car wash. It's a large chain with premium additional detailing services that set it apart from competitors, keeping the queue constant.
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    How I got there is an interesting story. My dad regularly washes his car there, and during one visit they tore his floor mat while cleaning it. He asked for the manager's number, and after discussing the mat, they continued talking about other topics. They both manage people at work, which led to a conversation about the labor shortage in our city. That's when my dad suggested me as a summer worker.
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    My first workday was like a New York City movie: everything moving so fast, people walking around, shouting, replacing each other, everything buzzing — and simultaneously they're explaining what I'll be doing. Hours flew by like minutes at that pace. The first day wrung me out like a rag, and I wanted to say I couldn't do it. But I realized: if I quit — I lose and disappoint my dad, which I didn't want.
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    My schedule was three-two. First day I worked 8 to 8, second — 8 AM to midnight, and the third (night shift) — 8 PM to 8 AM. The night shift was the hardest. The most pleasant was 8 to 12, since I earned 4,000 rubles per shift, and looking at the money, I had no regrets.
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    That's how the entire summer went, except for a two-week boxing camp at Lake Baikal. I spent the summer of 2024 working. Earned a decent amount. Right now I'm writing from the computer I worked for — it costs 155,000 rubles, exactly the one I wanted. No regrets whatsoever.
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    I gained enormous experience that summer. And my acting skills improved since for three months I made up a story about being 18 and in 11th grade, because my coworkers couldn't know my real age. I'm deeply grateful to my dad, my boss, and my colleagues for the experience of working and communicating with adults as equals.
                  </p>
                  <div className="photo-gallery flex gap-3 mt-6 overflow-x-auto pb-2">
                    <img src={`${BASE}images/carwash.webp`} alt="Car wash" className="w-auto h-36 object-contain rounded-xl flex-shrink-0 transition-transform hover:scale-105 cursor-pointer" onClick={() => setSelectedImage(`${BASE}images/carwash.webp`)} loading="lazy" />
                  </div>
                </div>
                <button
                  className="story-toggle inline-flex items-center gap-2 mt-4 px-4 py-2 bg-accent-soft rounded-full text-accent text-xs font-medium transition-all hover:bg-accent hover:text-white"
                  onClick={(e) => toggleStory('story-2', e.currentTarget)}
                >
                  Read more <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                </button>
              </div>
            </div>

            {/* Story Item 3 */}
            <div className="story-item grid grid-cols-1 md:grid-cols-[180px_1fr] gap-10 py-10 border-b border-black/6 reveal">
              <div className="story-meta text-right pr-6 border-r-2 border-accent md:text-right md:pr-6 md:border-r-2 md:border-b-0 text-left pl-0 border-l-0 border-b-2 pb-3">
                <div className="story-year">2023</div>
                <div className="story-age text-xs text-text-muted">13 years old</div>
              </div>
              <div className="story-content">
                <h3 className="story-heading">Discovering AI</h3>
                <p className="story-preview text-text-secondary text-sm leading-relaxed">
                  My introduction to artificial intelligence started in 6th grade. That's when I first tried working with ChatGPT 3.5 and wrote my first prompt...
                </p>
                <div className="story-full max-h-0 overflow-hidden transition-all duration-500 opacity-0" id="story-3">
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    My introduction to artificial intelligence started in 6th grade. That's when I first tried working with ChatGPT 3.5 and wrote my first prompt. Even after that initial experience, it became clear to me that technologies like this represent the future. I was amazed that a program could understand text, reason, and help solve problems that previously required human involvement.
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    From that point, I became interested not just in using AI, but in understanding how a technology capable of replacing or radically changing a huge number of professions actually works. Over time, my interest only grew: neural networks began to be actively used in programming, design, and data analysis. I tried vibe-coding myself and saw firsthand that today even someone without programming knowledge can create a simple website or program with the help of AI.
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    However, I quickly realized an important thing: using AI tools is one thing, but understanding how they work inside is something entirely different. When I started reading articles about neural networks and machine learning, I encountered math I don't yet fully understand. Linear algebra, matrices, gradient descent, activation functions — all of this is currently a complex but extremely fascinating area for me.
                  </p>
                </div>
                <button
                  className="story-toggle inline-flex items-center gap-2 mt-4 px-4 py-2 bg-accent-soft rounded-full text-accent text-xs font-medium transition-all hover:bg-accent hover:text-white"
                  onClick={(e) => toggleStory('story-3', e.currentTarget)}
                >
                  Read more <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                </button>
              </div>
            </div>

            {/* Story Item 4 */}
            <div className="story-item grid grid-cols-1 md:grid-cols-[180px_1fr] gap-10 py-10 reveal">
              <div className="story-meta text-right pr-6 border-r-2 border-accent md:text-right md:pr-6 md:border-r-2 md:border-b-0 text-left pl-0 border-l-0 border-b-2 pb-3">
                <div className="story-year">2025</div>
                <div className="story-age text-xs text-text-muted">15 years old</div>
              </div>
              <div className="story-content">
                <h3 className="story-heading">Today</h3>
                <p className="story-preview text-text-secondary text-sm leading-relaxed mb-3">
                  Building IT projects, growing the RZ_RM channel with a team of 9 people, competing in academic olympiads. Working out at the gym, snowboarding, and looking ahead to the future.
                </p>
                <p className="text-text-secondary text-sm leading-relaxed mb-3">
                  Participated in the "Artificial Intelligence and Machine Learning" program at the Perseus Educational Center, successfully defended my project and received an award from EN+. Became a medalist at the Regional Stage of the All-Russian Academic Olympiad in Social Studies, and participated in Economics and History. Currently competing in the "Big Challenges" contest by Sirius.
                </p>
                <p className="text-text-secondary text-sm leading-relaxed">
                  My goal is to pursue higher education abroad — I'm actively preparing to apply to international universities where I can study computer science and AI at the highest level, gain global experience, and bring my skills to meaningful projects worldwide.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Channel Section */}
        <section id="channel" className="channel-section bg-gradient-to-br from-[#1a1a2e] to-[#2d2d44] rounded-[32px] p-12 md:p-16 my-12 mx-auto max-w-6xl text-white relative overflow-hidden">
          <div className="channel-section::before absolute top-1/5 -left-24 w-64 h-64 rounded-full bg-gradient-to-br from-indigo-500/30 to-purple-500/20 backdrop-blur-[40px]"></div>

          <div className="section-header text-center mb-12 reveal">
            <p className="section-label text-white/50 text-xs font-semibold tracking-widest uppercase mb-2">Content</p>
            <h2 className="section-title text-white">RZ_RM Channel</h2>
          </div>

          <div className="channel-grid grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-12 items-center relative z-10">
            <div className="channel-info reveal">
              <h3 className="text-3xl mb-4 font-display">Moto Adventures & ATVs</h3>
              <p className="text-white/75 leading-relaxed mb-4">
                We created this channel with my friend, united by our passion for traveling and filming everything. That's how our channel was born — now with 9 team members genuinely invested in growing our community, and 522 real subscribers following our adventures.
              </p>
              <p className="text-white/75 leading-relaxed mb-4">
                The videos below were shot and edited by me. If you want to see more — there's a link to our Telegram channel below.
              </p>
              <div className="channel-stats flex gap-8 my-6">
                <div className="channel-stat text-center">
                  <div className="channel-stat-value text-3xl text-white">522</div>
                  <div className="channel-stat-label text-xs text-white/50 uppercase tracking-wider">subscribers</div>
                </div>
                <div className="channel-stat text-center">
                  <div className="channel-stat-value text-3xl text-white">9</div>
                  <div className="channel-stat-label text-xs text-white/50 uppercase tracking-wider">team members</div>
                </div>
              </div>
              <a href="https://t.me/rayzekss_makarov" className="channel-cta inline-flex items-center gap-2.5 px-6 py-3.5 bg-white text-text-primary rounded-full font-semibold text-sm transition-transform hover:scale-105 mt-4" target="_blank">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                Watch channel
              </a>
            </div>
            <div className="channel-gallery grid grid-cols-2 gap-4 reveal">
              <img src={`${BASE}images/channel-team.webp`} alt="Team" className="w-full h-auto rounded-2xl transition-transform hover:scale-105 cursor-pointer" style={{ objectFit: 'contain' }} loading="lazy" />
              <img src={`${BASE}images/channel-1.webp`} alt="Trip" className="w-full h-auto rounded-2xl transition-transform hover:scale-105 cursor-pointer" style={{ objectFit: 'contain' }} loading="lazy" />
            </div>
          </div>

          {/* Channel Videos */}
          <div className="channel-videos mt-12 reveal">
            <h4 className="text-xl font-display text-center mb-6 text-white/80">My Work</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((num) => (
                <div
                  key={num}
                  className="video-card relative aspect-video rounded-2xl overflow-hidden bg-white/10 shadow-lg hover:shadow-xl transition-all group cursor-pointer"
                  onClick={() => setSelectedVideo(`${BASE}videos/channel-${num}.mp4`)}
                >
                  <video
                    src={`${BASE}videos/channel-${num}.mp4`}
                    className="w-full h-full object-cover"
                    muted
                    playsInline
                    loop
                    preload="metadata"
                    onMouseEnter={(e) => {
                      const video = e.target as HTMLVideoElement
                      video.play().catch(() => {})
                    }}
                    onMouseLeave={(e) => {
                      const video = e.target as HTMLVideoElement
                      video.pause()
                      video.currentTime = 0
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/80 transition-colors flex items-center justify-center pointer-events-none">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all shadow-lg">
                      <svg className="w-7 h-7 text-text-primary ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Perseus Section */}
        <section id="persey" className="bg-[#f5f5f0] rounded-[32px] p-12 md:p-16 my-12 mx-auto max-w-6xl relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-gradient-to-br from-[#7c7fff]/15 to-purple-400/10 blur-2xl"></div>
          <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-gradient-to-tr from-blue-400/10 to-cyan-300/8 blur-2xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#7c7fff]/5 to-transparent blur-3xl"></div>

          <div className="relative z-10">
            <div className="section-header text-center mb-12 reveal">
              <p className="section-label text-accent text-xs font-semibold tracking-widest uppercase mb-2">Education</p>
              <h2 className="section-title">Perseus Educational Center</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 items-start">
              {/* Text left */}
              <div className="reveal">
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  I discovered Perseus by accident while thinking about how to gain experience that would strengthen my portfolio. On the center's website, I was very interested in the <span className="text-accent font-medium">"Artificial Intelligence and Machine Learning"</span> program — I applied and got accepted.
                </p>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  After arriving, I immediately felt a level far beyond regular school. Classes were fascinating, teachers worked professionally at top companies and studied at Moscow universities. We spent a week studying machine learning and building our own LLM models.
                </p>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  After a week of intensive preparation, we split into teams and were given projects to choose from — we chose <span className="text-accent font-medium">"Intelligent Assistant for Creating Educational Materials"</span>. We were nervous because the final defense panel included experts from top Russian IT companies.
                </p>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  After choosing our topic, the real work began — it was incredibly exciting. I was the software developer, and my partner tested LLM models. Our first task was to find a way to convert audio files to text locally, without any external AI tools. We tested models extensively and settled on <span className="text-accent font-medium">Whisper large-v3</span>.
                </p>
                <p className="text-text-muted text-sm leading-relaxed">
                  More about the project and how we were selected by EN+ representatives — in the Hydra section below.
                </p>

                {/* Stats */}
                <div className="flex gap-3 mt-6">
                  <div className="bg-white rounded-2xl p-4 text-center flex-1 shadow-sm border border-black/5">
                    <div className="text-2xl text-accent font-display">2</div>
                    <div className="text-[10px] text-text-muted uppercase tracking-wider mt-1">weeks</div>
                  </div>
                  <div className="bg-white rounded-2xl p-4 text-center flex-1 shadow-sm border border-black/5">
                    <div className="text-2xl text-text-primary font-display">AI/ML</div>
                    <div className="text-[10px] text-text-muted uppercase tracking-wider mt-1">focus area</div>
                  </div>
                  <div className="bg-gradient-to-br from-[#7c7fff] to-[#6a5acd] rounded-2xl p-4 text-center flex-1 shadow-md">
                    <div className="text-2xl text-white font-display">1st</div>
                    <div className="text-[10px] text-white/70 uppercase tracking-wider mt-1">place</div>
                  </div>
                </div>

                {/* Certificate */}
                <div
                  className="mt-4 max-w-[280px] rounded-2xl overflow-hidden shadow-md cursor-pointer group"
                  onClick={() => setSelectedImage(`${BASE}images/projects/Грамота.webp`)}
                >
                  <img
                    src={`${BASE}images/projects/Грамота.webp`}
                    alt="EN+ Certificate"
                    className="w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Photo mosaic right */}
              <div className="reveal">
                <div className="grid grid-cols-2 gap-3">
                  <div
                    className="rounded-2xl overflow-hidden cursor-pointer group col-span-2 shadow-lg"
                    onClick={() => setSelectedImage(`${BASE}images/projects/persey-3.webp`)}
                  >
                    <img
                      src={`${BASE}images/projects/persey-3.webp`}
                      alt="Neurointerface experiment"
                      className="w-full aspect-[16/9] object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div
                    className="rounded-2xl overflow-hidden cursor-pointer group shadow-md"
                    onClick={() => setSelectedImage(`${BASE}images/projects/persey-1.webp`)}
                  >
                    <img
                      src={`${BASE}images/projects/persey-1.webp`}
                      alt="Working with partner"
                      className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div
                    className="rounded-2xl overflow-hidden cursor-pointer group shadow-md"
                    onClick={() => setSelectedImage(`${BASE}images/projects/persey-4.webp`)}
                  >
                    <img
                      src={`${BASE}images/projects/persey-4.webp`}
                      alt="Coding"
                      className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div
                    className="rounded-2xl overflow-hidden cursor-pointer group col-span-2 shadow-lg"
                    onClick={() => setSelectedImage(`${BASE}images/projects/persey-2.webp`)}
                  >
                    <img
                      src={`${BASE}images/projects/persey-2.webp`}
                      alt="Team work"
                      className="w-full aspect-[16/9] object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Dev Section */}
        <section id="dev" className="dev-section py-16 px-8">
          <div className="section-header text-center mb-12 reveal">
            <p className="section-label text-accent text-xs font-semibold tracking-widest uppercase mb-2">Development</p>
            <h2 className="section-title">IT Projects</h2>
          </div>
          {/* Hydra Project — Featured */}
          <div className="max-w-6xl mx-auto mb-8 reveal">
            <div className="dev-card glass rounded-3xl p-8 relative overflow-hidden transition-transform hover:-translate-y-1">
              <div className="flex items-center gap-3 mb-4">
                <h3 className="text-xl font-display">Hydra</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold text-white bg-gradient-to-r from-[#6a5acd] to-[#7c7fff]">Best Project of the Program</span>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed mb-3">
                An intelligent assistant for creating educational materials using LLM models. Built at the Perseus Educational Center during the "Artificial Intelligence and Machine Learning" course. The project was awarded by EN+ at the final defense with company representatives.
              </p>
              <p className="text-text-secondary text-sm leading-relaxed mb-3">
                The goal was to create a product that generates concise lecture notes from just an audio recording. The product works as a pipeline of several neural networks: <span className="text-accent font-medium">Whisper large-v3</span> for audio-to-text, <span className="text-accent font-medium">LanguageTool</span> for error correction, and <span className="text-accent font-medium">Qwen3-4B-Instruct-2507</span> for compressing ~30,000 tokens of raw text into polished notes.
              </p>
              <p className="text-text-secondary text-sm leading-relaxed">
                We achieved a working product that runs entirely locally without external cloud LLM models — free and secure, with data never leaving the server.
              </p>
              <div className="dev-tags flex flex-wrap gap-2 mt-4">
                <span className="dev-tag text-xs px-3 py-1.5 bg-accent-soft text-accent rounded-full font-medium">AI/ML</span>
                <span className="dev-tag text-xs px-3 py-1.5 bg-accent-soft text-accent rounded-full font-medium">Whisper</span>
                <span className="dev-tag text-xs px-3 py-1.5 bg-accent-soft text-accent rounded-full font-medium">LLM</span>
                <span className="dev-tag text-xs px-3 py-1.5 bg-accent-soft text-accent rounded-full font-medium">Python</span>
              </div>
              {/* Defense photos */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
                <div
                  className="rounded-2xl overflow-hidden bg-gradient-to-b from-gray-100 to-gray-200 p-1 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
                  onClick={() => setSelectedImage(`${BASE}images/projects/hydra-1.webp`)}
                >
                  <img
                    src={`${BASE}images/projects/hydra-1.webp`}
                    alt="Hydra project defense — presentation"
                    className="w-full aspect-[16/10] object-cover rounded-xl"
                    loading="lazy"
                  />
                </div>
                <div
                  className="rounded-2xl overflow-hidden bg-gradient-to-b from-gray-100 to-gray-200 p-1 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
                  onClick={() => setSelectedImage(`${BASE}images/projects/hydra-2.webp`)}
                >
                  <img
                    src={`${BASE}images/projects/hydra-2.webp`}
                    alt="EN+ award for Hydra project"
                    className="w-full aspect-[16/10] object-cover rounded-xl"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="dev-grid grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {/* MakarovFlow Project */}
            <div className="dev-card glass rounded-3xl p-8 relative overflow-hidden transition-transform hover:-translate-y-1 reveal">
              <h3 className="text-xl mb-3 font-display">MakarovFlow</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                A Telegram Mini App for emotional state tracking. Built-in AI agent analyzes sleep, journal entries and habits, connects data across a week or more, identifies what negatively affects your state and what helps.
              </p>
              <div className="dev-tags flex flex-wrap gap-2 mt-4">
                <span className="dev-tag text-xs px-3 py-1.5 bg-accent-soft text-accent rounded-full font-medium">Telegram</span>
                <span className="dev-tag text-xs px-3 py-1.5 bg-accent-soft text-accent rounded-full font-medium">AI</span>
                <span className="dev-tag text-xs px-3 py-1.5 bg-accent-soft text-accent rounded-full font-medium">School Project</span>
              </div>
              <div className="project-screenshots grid grid-cols-4 gap-3 mt-6">
                {[1, 2, 3, 4].map((num) => (
                  <div
                    key={num}
                    className="phone-mockup relative bg-gradient-to-b from-gray-100 to-gray-200 rounded-2xl p-1 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
                    onClick={() => setSelectedImage(`${BASE}images/projects/makarovflow-${num}.webp`)}
                  >
                    <img
                      src={`${BASE}images/projects/makarovflow-${num}.webp`}
                      alt={`MakarovFlow screenshot ${num}`}
                      className="w-full aspect-[9/19] object-cover object-top rounded-xl"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="90" height="190" viewBox="0 0 90 190"><rect fill="%23f3f4f6" width="90" height="190" rx="12"/><text x="45" y="95" text-anchor="middle" fill="%239ca3af" font-size="10">Screen ' + num + '</text></svg>'
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* SoloStyle Project */}
            <div className="dev-card glass rounded-3xl p-8 relative overflow-hidden transition-transform hover:-translate-y-1 reveal">
              <h3 className="text-xl mb-3 font-display">SoloStyle</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                A freelance marketplace app for the Western market. People find service providers, entrepreneurs find clients. Written in Swift for iOS. Supports both Russian and English languages.
              </p>
              <div className="dev-tags flex flex-wrap gap-2 mt-4">
                <span className="dev-tag text-xs px-3 py-1.5 bg-accent-soft text-accent rounded-full font-medium">Startup</span>
                <span className="dev-tag text-xs px-3 py-1.5 bg-accent-soft text-accent rounded-full font-medium">AI</span>
                <span className="dev-tag text-xs px-3 py-1.5 bg-accent-soft text-accent rounded-full font-medium">iOS</span>
              </div>
              <div className="project-screenshots grid grid-cols-4 gap-3 mt-6">
                {[1, 2, 3, 4].map((num) => (
                  <div
                    key={num}
                    className="phone-mockup relative bg-gradient-to-b from-gray-100 to-gray-200 rounded-2xl p-1 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
                    onClick={() => setSelectedImage(`${BASE}images/projects/solostyle-${num}.webp`)}
                  >
                    <img
                      src={`${BASE}images/projects/solostyle-${num}.webp`}
                      alt={`SoloStyle - ${num === 1 ? 'Calendar' : num === 2 ? 'Clients' : num === 3 ? 'Profile' : 'Settings'}`}
                      className="w-full aspect-[9/19] object-cover object-top rounded-xl"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="90" height="190" viewBox="0 0 90 190"><rect fill="%23f3f4f6" width="90" height="190" rx="12"/><text x="45" y="95" text-anchor="middle" fill="%239ca3af" font-size="10">Screen ' + num + '</text></svg>'
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Dev photos */}
          <div className="dev-photos mt-12 max-w-6xl mx-auto reveal">
            <p className="text-center text-text-muted text-sm mb-6">Development Process</p>
            <AnimatedGallery
              images={[
                { src: `${BASE}images/projects/dev-process-1.webp`, alt: "Development process 1" },
                { src: `${BASE}images/projects/dev-process-2.webp`, alt: "Development process 2" },
                { src: `${BASE}images/projects/dev-process-3.webp`, alt: "Development process 3" },
                { src: `${BASE}images/projects/dev-process-4.webp`, alt: "Development process 4" },
              ]}
              autoplay
            />
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="achievements-section bg-[#f5f5f0] rounded-[32px] p-12 md:p-16 my-12 mx-auto max-w-6xl">
          <div className="section-header text-center mb-12 reveal">
            <p className="section-label text-accent text-xs font-semibold tracking-widest uppercase mb-2">Olympiads</p>
            <h2 className="section-title">Achievements</h2>
          </div>

          {/* Regional level */}
          <div className="mb-10 reveal">
            <h3 className="text-lg font-display text-center mb-6 text-text-secondary">Regional Stage — All-Russian Olympiad</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { badge: "Participant", title: "History", year: "2024/25" },
                { badge: "Medalist", title: "Social Studies", year: "2024/25" },
                { badge: "Participant", title: "Economics", year: "2024/25" },
              ].map((item, idx) => (
                <div key={idx} className={`achievement-card rounded-2xl p-5 border transition-transform hover:-translate-y-1 ${
                  item.badge === "Medalist" ? "bg-gradient-to-br from-[#7c7fff]/15 to-[#7c7fff]/5 border-[#7c7fff]/30" :
                  "bg-gradient-to-br from-gray-200/40 to-gray-100/30 border-gray-300/40"
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold text-white ${
                      item.badge === "Medalist" ? "bg-gradient-to-r from-[#7c7fff] to-[#6a6aee]" :
                      "bg-gradient-to-r from-gray-400 to-gray-500"
                    }`}>{item.badge}</span>
                    <span className="text-xs text-text-muted">{item.year}</span>
                  </div>
                  <div className={`achievement-title font-semibold text-sm ${item.badge === "Medalist" ? "text-[#5a5abf]" : "text-text-secondary"}`}>{item.title}</div>
                  <div className="achievement-desc text-xs text-text-muted mt-1">Regional Stage</div>
                </div>
              ))}
            </div>
          </div>

          {/* Municipal level */}
          <div className="mb-10 reveal">
            <h3 className="text-lg font-display text-center mb-6 text-text-secondary">Municipal Stage — All-Russian Olympiad</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { badge: "Medalist", title: "Social Studies", year: "2024/25" },
                { badge: "Medalist", title: "History", year: "2024/25" },
                { badge: "Medalist", title: "Economics", year: "2024/25" },
                { badge: "Medalist", title: "Social Studies", year: "2023/24" },
                { badge: "Medalist", title: "History", year: "2023/24" },
                { badge: "Medalist", title: "Economics", year: "2023/24" },
              ].map((item, idx) => (
                <div key={idx} className="achievement-card bg-gradient-to-br from-[#7c7fff]/10 to-[#7c7fff]/5 rounded-2xl p-5 border border-[#7c7fff]/20 transition-transform hover:-translate-y-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#7c7fff] to-[#6a6aee]">{item.badge}</span>
                    <span className="text-xs text-text-muted">{item.year}</span>
                  </div>
                  <div className="achievement-title font-semibold text-sm text-[#5a5abf]">{item.title}</div>
                  <div className="achievement-desc text-xs text-text-muted mt-1">Municipal Stage</div>
                </div>
              ))}
            </div>
          </div>

          {/* School level */}
          <div className="reveal">
            <h3 className="text-lg font-display text-center mb-6 text-text-secondary">School Stage — All-Russian Olympiad</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { badge: "Medalist", title: "Computer Science", year: "2024/25" },
                { badge: "Medalist", title: "Chemistry", year: "2024/25" },
                { badge: "Winner", title: "Social Studies", year: "2024/25" },
                { badge: "Winner", title: "History", year: "2024/25" },
                { badge: "Winner", title: "Economics", year: "2024/25" },
                { badge: "Winner", title: "Social Studies", year: "2023/24" },
                { badge: "Winner", title: "History", year: "2023/24" },
                { badge: "Winner", title: "Economics", year: "2023/24" },
              ].map((item, idx) => (
                <div key={idx} className={`achievement-card rounded-xl p-4 border transition-transform hover:-translate-y-1 ${
                  item.badge === "Winner" ? "bg-gradient-to-br from-[#7c7fff]/20 to-[#5a5abf]/10 border-[#7c7fff]/30" :
                  "bg-gradient-to-br from-[#7c7fff]/10 to-[#7c7fff]/5 border-[#7c7fff]/15"
                }`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold text-white ${
                      item.badge === "Winner" ? "bg-gradient-to-r from-[#6a5acd] to-[#7c7fff]" :
                      "bg-gradient-to-r from-[#7c7fff] to-[#6a6aee]"
                    }`}>{item.badge}</span>
                  </div>
                  <div className={`achievement-title font-semibold text-xs ${item.badge === "Winner" ? "text-[#4a4a9f]" : "text-[#5a5abf]"}`}>{item.title}</div>
                  <div className="achievement-desc text-[10px] text-text-muted mt-0.5">{item.year}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Grades Section */}
        <section id="grades" className="grades-section py-16 px-8">
          <div className="section-header text-center mb-12 reveal">
            <p className="section-label text-accent text-xs font-semibold tracking-widest uppercase mb-2">Academic Performance</p>
            <h2 className="section-title">Grades</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="glass rounded-3xl p-8 mb-8 text-center reveal">
              <div className="text-text-muted text-sm mb-2">GPA</div>
              <div className="text-5xl font-display text-accent font-semibold">4.35</div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 reveal">
              {[
                { subject: "English", grade: 4 },
                { subject: "Biology", grade: 5 },
                { subject: "Probability & Statistics", grade: 4 },
                { subject: "Geography", grade: 4 },
                { subject: "Individual Project", grade: 5 },
                { subject: "Computer Science", grade: 5 },
                { subject: "History", grade: 4 },
                { subject: "Literature", grade: 4 },
                { subject: "Safety & Defense", grade: 5 },
                { subject: "Social Studies", grade: 5 },
                { subject: "Russian Language", grade: 4 },
                { subject: "Technology", grade: 5 },
                { subject: "Physics", grade: 5 },
                { subject: "Physical Education", grade: 5 },
                { subject: "Chemistry", grade: 4 },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`grade-card glass rounded-2xl p-4 flex items-center justify-between gap-3 transition-transform hover:-translate-y-1 ${
                    item.grade === 5 ? 'ring-2 ring-green-400/30' :
                    item.grade === 4 ? 'ring-2 ring-green-400/20' : ''
                  }`}
                >
                  <span className="text-sm text-text-secondary truncate">{item.subject}</span>
                  <span className={`grade-value text-xl font-display font-semibold flex-shrink-0 ${
                    item.grade === 5 ? 'text-green-500' :
                    item.grade === 4 ? 'text-green-400' :
                    'text-text-primary'
                  }`}>{item.grade}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sports Section — no airsoft */}
        <section id="sports" className="sports-section py-16 px-8">
          <div className="section-header text-center mb-12 reveal">
            <p className="section-label text-accent text-xs font-semibold tracking-widest uppercase mb-2">Active Lifestyle</p>
            <h2 className="section-title">Sports & Hobbies</h2>
          </div>

          {/* Tabs */}
          <div className="sports-tabs-container flex justify-center mb-12 reveal">
            <div className="sports-tabs-wrapper glass p-1.5 rounded-full flex gap-1">
              {["martial", "gym", "snowboard"].map((tab) => (
                <button
                  key={tab}
                  className={`sports-tab px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
                    activeTab === tab
                      ? "text-white shadow-lg"
                      : "text-text-muted hover:text-text-secondary hover:bg-white/50"
                  }`}
                  style={activeTab === tab ? { backgroundColor: '#6366f1', color: '#ffffff' } : {}}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === "martial" && "Martial Arts"}
                  {tab === "gym" && "Gym"}
                  {tab === "snowboard" && "Snowboard"}
                </button>
              ))}
            </div>
          </div>

          {/* Martial Arts Content */}
          {activeTab === "martial" && (
            <div className="sports-content">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-12 items-center mb-10">
                <div className="sports-text">
                  <h3 className="text-3xl mb-4 font-display">Judo & Boxing</h3>
                  <p className="text-text-secondary leading-relaxed mb-4">
                    I trained in judo from age 4 to 11. Won competitions, mostly first places. Earned my yellow belt at age 9. Judo gave me discipline and the understanding that victory is achieved through hard work.
                  </p>
                  <p className="text-text-secondary leading-relaxed mb-4">
                    From 11 to 14 I trained in boxing. Stopped when I transitioned to the gym full-time.
                  </p>
                  <div className="sports-stats flex gap-5 mt-6">
                    <div className="sport-stat glass text-center p-4 rounded-2xl">
                      <div className="sport-stat-value text-2xl text-accent">7</div>
                      <div className="sport-stat-label text-xs text-text-muted mt-1">years of judo</div>
                    </div>
                    <div className="sport-stat glass text-center p-4 rounded-2xl">
                      <div className="sport-stat-value text-2xl text-accent">3</div>
                      <div className="sport-stat-label text-xs text-text-muted mt-1">years of boxing</div>
                    </div>
                  </div>

                  {/* Certificates */}
                  <div className="certificates-section mt-8">
                    <h4 className="text-sm font-display mb-4 text-text-secondary">Certificates & Awards</h4>
                    <div className="certificates-gallery grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                        <div
                          key={num}
                          className="certificate-thumb relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer group shadow-sm"
                          onClick={() => setSelectedImage(`${BASE}images/certificates/cert-${num}.webp`)}
                        >
                          <img
                            src={`${BASE}images/certificates/cert-${num}.webp`}
                            alt={`Certificate ${num}`}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="133" viewBox="0 0 100 133"><rect fill="%23fef3c7" width="100" height="133" rx="8"/><text x="50" y="60" text-anchor="middle" fill="%23d97706" font-size="10">Cert</text><text x="50" y="75" text-anchor="middle" fill="%23d97706" font-size="10">' + num + '</text></svg>'
                            }}
                          />
                          <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/30 transition-colors duration-300 flex items-center justify-center">
                            <svg className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                            </svg>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="sports-gallery flex justify-center">
                  <img src={`${BASE}images/judo.webp`} alt="Judo" className="w-full max-w-md rounded-2xl object-cover transition-transform hover:scale-105 cursor-pointer" onClick={() => setSelectedImage(`${BASE}images/judo.webp`)} loading="lazy" />
                </div>
              </div>
            </div>
          )}

          {/* Gym Content */}
          {activeTab === "gym" && (
            <div className="sports-content grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-12 items-center">
              <div className="sports-text">
                <h3 className="text-3xl mb-4 font-display">Gym</h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Sports build discipline, I agree — but the gym builds it on a completely different level. It's easy to push yourself when a coach is yelling at you; it's hard to push yourself when you know you can just go home and nobody will say a word. That understanding made me realize the gym is a new part of my life — I independently choose to do what's uncomfortable for my long-term benefit.
                </p>
                <p className="text-text-secondary leading-relaxed mb-4">
                  But the most important thing I feel at the gym is freedom. My whole life I trained with coaches, and the constant pressure during sessions became my norm. Coming to the gym, I can't get enough of being my own boss. And the best part — I work just as hard, if not harder. On my own, without being told. The gym is the best thing that's happened in my athletic life.
                </p>
                <div className="sports-stats flex gap-5 mt-6">
                  <div className="sport-stat glass text-center p-4 rounded-2xl">
                    <div className="sport-stat-value text-2xl text-accent">1+</div>
                    <div className="sport-stat-label text-xs text-text-muted mt-1">year active</div>
                  </div>
                </div>
              </div>
              <div className="sports-gallery flex justify-center">
                <img src={`${BASE}images/judo-2.webp`} alt="Training" className="w-full max-w-md rounded-2xl object-cover transition-transform hover:scale-105 cursor-pointer" loading="lazy" />
              </div>
            </div>
          )}

          {/* Snowboard Content */}
          {activeTab === "snowboard" && (
            <div className="sports-content grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-12 items-center">
              <div className="sports-text">
                <h3 className="text-3xl mb-4 font-display">Snowboard</h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  I first tried snowboarding last year. It was painful and unpleasant. But every time I felt that sting of failure, it made me get up again and again until I fell once more. My friend was helping me so it was fun to learn. The first day was great — we had a good time with the group and I was gradually getting the hang of the board — but the next day ended badly. We came to the slope and from the morning I felt like I'd learned to control the board, it seemed to obey me and I started riding recklessly. And as you'd expect...
                </p>
                <div className="sports-stats flex gap-5 mt-6">
                  <div className="sport-stat glass text-center p-4 rounded-2xl">
                    <div className="sport-stat-value text-2xl text-accent">1</div>
                    <div className="sport-stat-label text-xs text-text-muted mt-1">season</div>
                  </div>
                </div>
              </div>
              <div className="sports-gallery flex justify-center">
                <img src={`${BASE}images/snowboard-1.webp`} alt="Snowboarding with friends" className="w-full max-w-md rounded-2xl object-cover transition-transform hover:scale-105 cursor-pointer" loading="lazy" />
              </div>
            </div>
          )}
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact-section text-center py-24 px-8">
          <h2 className="contact-title mb-3 reveal">Get in Touch</h2>
          <p className="contact-subtitle text-text-secondary text-base mb-8 reveal"></p>
          <div className="contact-links flex justify-center gap-4 flex-wrap reveal">
            <a href="https://github.com/romanmakarovirk" className="contact-link glass inline-flex items-center gap-2 px-5 py-3.5 text-text-primary text-sm font-medium transition-transform hover:-translate-y-1" target="_blank">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              GitHub
            </a>
            <a href="https://t.me/rm_rom" className="contact-link glass inline-flex items-center gap-2 px-5 py-3.5 text-text-primary text-sm font-medium transition-transform hover:-translate-y-1" target="_blank">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
              Telegram
            </a>
            <a href="mailto:computer20op@mail.ru" className="contact-link glass inline-flex items-center gap-2 px-5 py-3.5 text-text-primary text-sm font-medium transition-transform hover:-translate-y-1">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              Email
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 text-center text-text-muted text-xs">
          <p>&copy; 2026 Roman Makarov</p>
        </footer>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={selectedImage}
            alt="Enlarged image"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedVideo(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors z-10"
            onClick={() => setSelectedVideo(null)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <video
            src={selectedVideo}
            className="max-w-full max-h-[90vh] rounded-lg"
            controls
            autoPlay
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  )
}

export default App
