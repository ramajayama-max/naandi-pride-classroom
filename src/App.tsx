import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Clipboard,
  Compass,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Menu,
  MessageCircle,
  Mic2,
  MoveUpRight,
  Quote,
  ShieldCheck,
  Sparkles,
  UsersRound,
  X,
} from 'lucide-react'

type Module = {
  title: string
  topics: string[]
  outcome: string
  icon: typeof Compass
}

const navigation = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Programme', 'programme'],
  ['Roadmap', 'roadmap'],
  ['Skills', 'skills'],
  ['Experiences', 'experiences'],
  ['Feedback', 'feedback'],
  ['References', 'references'],
] as const

const modules: Module[] = [
  { title: 'Personal development', topics: ['I Am Unique', 'Self-awareness', 'Personal strengths', 'Self-confidence'], outcome: 'Understand your strengths, build self-awareness and communicate your individual value.', icon: Sparkles },
  { title: 'Body language & professional grooming', topics: ['Body language', 'Professional appearance', 'Personal grooming', 'Social behaviour'], outcome: 'Recognise how professional behaviour, appearance and non-verbal communication influence workplace interactions.', icon: UsersRound },
  { title: 'Communication skills', topics: ['English for career development', 'Effective speaking', 'Expressing ideas clearly', 'Workplace communication'], outcome: 'Communicate ideas with confidence, take part in discussions and interact professionally.', icon: MessageCircle },
  { title: 'Goal setting & time management', topics: ['Realistic goals', 'Prioritisation', 'Time management', 'Personal discipline'], outcome: 'Manage time effectively and make steady progress towards academic and career objectives.', icon: Compass },
  { title: 'Financial literacy', topics: ['Money management', 'Financial awareness', 'Responsible spending', 'Basic financial planning'], outcome: 'Understand the value of managing personal finances thoughtfully and responsibly.', icon: BookOpen },
  { title: 'Critical thinking & problem-solving', topics: ['Critical thinking', 'Problem identification', 'Analysing situations', 'Decision-making'], outcome: 'Develop structured thinking and a confident approach to unfamiliar problems.', icon: Lightbulb },
  { title: 'Digital identity & professional ethics', topics: ['Digital identity', 'Online professional presence', 'Workplace responsibility', 'Ethical decisions'], outcome: 'Build a responsible professional identity, online and at work.', icon: ShieldCheck },
  { title: 'Teamwork & conflict management', topics: ['Teamwork', 'Collaboration', 'Group activities', 'Conflict management'], outcome: 'Work with different people and approach disagreements constructively.', icon: HeartHandshake },
  { title: 'Presentations & group discussions', topics: ['Group presentations', 'Public speaking', 'Group discussions', 'Discussion practice'], outcome: 'Present ideas clearly, contribute meaningfully and speak with confidence.', icon: Mic2 },
  { title: 'Resume & interview preparation', topics: ['Resume preparation', 'Interview questions', 'HR interview preparation', 'Job opportunities'], outcome: 'Prepare for recruitment and gain a clearer understanding of employer expectations.', icon: BriefcaseBusiness },
]

const activities = [
  ['01', 'Self-introduction', 'Introduce yourself with clarity, structure and a sense of your strengths.', 'Communication', 'A confident introduction helps create a strong first impression.'],
  ['02', 'Impromptu speaking', 'Organise your thoughts and speak on a topic with little preparation.', 'Quick thinking', 'Many workplace conversations ask us to respond in the moment.'],
  ['03', 'Presentation practice', 'Plan a short presentation and share ideas with an audience.', 'Public speaking', 'Presenting is part of project reviews, team updates and interviews.'],
  ['04', 'Group discussions', 'Listen, contribute relevant ideas and build on the discussion.', 'Collaboration', 'Recruiters and teams value people who can communicate constructively.'],
  ['05', 'Team-building exercises', 'Work together towards a shared task and reflect on group roles.', 'Teamwork', 'Most professional work depends on coordination and shared ownership.'],
  ['06', 'HR interview simulations', 'Practise common interview prompts and structured responses.', 'Interview readiness', 'Practice can help make real recruitment conversations less unfamiliar.'],
  ['07', 'Resume preparation', 'Organise education, projects and skills into a clear resume.', 'Career preparation', 'A focused resume helps employers understand your experience.'],
  ['08', 'Problem-solving activities', 'Explore a challenge, consider options and explain a reasoned solution.', 'Critical thinking', 'Employers value people who can approach new problems thoughtfully.'],
  ['09', 'Communication exercises', 'Practise active listening, clear expression and professional language.', 'Communication', 'Clear communication supports safer, more effective teamwork.'],
  ['10', 'Professional behaviour scenarios', 'Discuss realistic workplace situations and possible responses.', 'Professional readiness', 'Ethical judgement and respect shape trusted working relationships.'],
]

const skillGroups = [
  ['Communication', 'Spoken English', 'Active listening', 'Professional communication', 'Presentation'],
  ['Personal development', 'Self-confidence', 'Self-awareness', 'Grooming', 'Positive attitude'],
  ['Workplace readiness', 'Professional ethics', 'Workplace behaviour', 'Time management', 'Adaptability'],
  ['Critical thinking', 'Analytical thinking', 'Problem-solving', 'Decision-making', 'Conflict resolution'],
  ['Teamwork', 'Collaboration', 'Leadership', 'Group discussions', 'Team responsibility'],
  ['Career preparation', 'Resume writing', 'Interview readiness', 'HR interactions', 'Job opportunities'],
]

const experiences = [
  {
    name: 'Ananya Yadav',
    detail: 'External participant experience',
    summary: 'Reflects on a 40-hour employability training programme, including presentation exercises, communication, teamwork and confidence-building.',
    href: 'https://www.linkedin.com/posts/ananya-yadav114_recently-i-had-the-priviledge-to-attend-activity-7246838661915303936-REMq',
    initials: 'AY',
  },
  {
    name: 'Chitkala Marthi',
    detail: 'External participant experience',
    summary: 'Describes HR interview activities, feedback exercises, communication practice, quick problem-solving and growing personal confidence.',
    href: 'https://www.linkedin.com/posts/chitkala-marthi-7091b7355_softskills-mahindrapride-mahindraprideclassroom-activity-7406313668247805952-tXCK',
    initials: 'CM',
  },
  {
    name: 'S. Sahana Machaiah',
    detail: 'External participant experience',
    summary: 'Shares reflections on a six-day campus recruitment training programme covering soft skills, communication and presentation.',
    href: 'https://www.linkedin.com/posts/s-sahana-machaiah-a99001280_it-was-indeed-a-pleasure-to-be-a-part-of-activity-7164959642534498304-qeVT',
    initials: 'SM',
  },
]

const feedbackCategories = [
  'Most valuable learning experience',
  'Communication improvement',
  'Confidence and personality development',
  'Trainer interaction and teaching approach',
  'Practical activities',
  'Suggestions for improvement',
  'Overall experience',
]

const sources = [
  ['Naandi Foundation', 'Organisational background and initiatives', 'https://www.naandi.org/'],
  ['PALS', 'Educational initiative and programme information', 'https://palspgm.org/'],
  ['PALS on LinkedIn', 'Official PALS organisation page', 'https://www.linkedin.com/company/palspgm/'],
  ['Naandi Employability Skills Programme', 'Published curriculum reference framework', 'https://kb.naanmudhalvan.in/images/e/e1/Naandi_Employability_Skills.pdf'],
  ['Mahindra Group Annual Report FY2026', 'Corporate reporting and CSR context', 'https://www.mahindra.com/annual-report-FY2026/145/'],
]

const externalLink = { target: '_blank', rel: 'noreferrer' } as const

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [openModule, setOpenModule] = useState<number | null>(0)
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null)
  const [category, setCategory] = useState('')
  const [reflection, setReflection] = useState('')
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')

  useEffect(() => {
    document.documentElement.classList.add('js')
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-24% 0px -64% 0px', threshold: [0, 0.1, 0.35] },
    )
    navigation.forEach(([, id]) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }),
      { threshold: 0.1 },
    )
    document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item))
    return () => revealObserver.disconnect()
  }, [])

  const feedbackText = useMemo(() => {
    if (!category || !reflection.trim()) return ''
    return `Muthayammal Engineering College — Student feedback\n\nCategory: ${category}\n\nReflection:\n${reflection.trim()}\n\nThis reflection is shared by the student and should be published only with their permission.`
  }, [category, reflection])

  async function copyFeedback(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!feedbackText) return
    try {
      await navigator.clipboard.writeText(feedbackText)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="Beyond the Classroom home" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">B<span>.</span></span>
            <span className="brand-text">Beyond the Classroom<small>LEARNING JOURNEY · MEC</small></span>
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
          <a className="header-cta" href="#feedback">Share your perspective <ArrowRight size={14} /></a>
        </div>
      </header>

      <main id="main">
        <section className="hero-section" id="home">
          <div className="hero-inner page-width">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> A student perspective · Muthayammal Engineering College</div>
              <h1>Beyond the classroom.<br /><em>Ready for the real world.</em></h1>
              <p className="hero-lede">Exploring the learning journey of the Mahindra Pride Classroom Employability Skills Programme, in collaboration with Naandi Foundation and PALS.</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#roadmap">Explore the learning journey <ArrowDown size={16} /></a>
                <a className="text-link" href="#feedback">Explore student feedback <ArrowRight size={15} /></a>
              </div>
              <div className="hero-note"><span className="note-line" /> An independent student-created documentation & feedback initiative</div>
            </div>
            <div className="hero-art" aria-label="Abstract illustration of a student moving from learning to opportunity" role="img">
              <div className="art-sun" />
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <div className="art-label label-one"><span className="label-icon"><BookOpen size={16} /></span><span>KNOWLEDGE<small>What you learn</small></span></div>
              <div className="art-label label-two"><span className="label-icon warm"><Sparkles size={16} /></span><span>CONFIDENCE<small>How you show up</small></span></div>
              <div className="art-center">
                <div className="art-arch"><div className="arch-window"><div className="arch-sun" /><div className="arch-hill hill-back" /><div className="arch-hill hill-front" /></div></div>
                <div className="art-step step-a" /><div className="art-step step-b" /><div className="art-step step-c" />
                <div className="figure"><div className="figure-head" /><div className="figure-body" /><div className="figure-arm" /><div className="figure-book" /></div>
                <div className="art-spark spark-a">✳</div><div className="art-spark spark-b">✳</div>
              </div>
              <div className="art-caption"><span>01 — 10</span> A path to professional readiness</div>
              <div className="art-stamp"><span>LEARN</span><b>→</b><span>APPLY</span></div>
            </div>
          </div>
          <div className="hero-bottom page-width"><span>AN EDUCATION IN APPLICATION</span><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span><span>01 / 08</span></div>
        </section>

        <section className="thesis-band">
          <div className="page-width thesis-inner">
            <span className="section-kicker">THE IDEA AT THE HEART OF THIS JOURNEY</span>
            <p>Education prepares us with knowledge.<br /><em>Employability skills prepare us to apply that knowledge in the real world.</em></p>
            <span className="thesis-mark">“</span>
          </div>
        </section>

        <section className="section section-intro page-width" id="about">
          <div className="section-heading reveal">
            <div><span className="section-kicker">01 / THE PEOPLE BEHIND THE PROGRAMME</span><h2>A shared purpose.<br /><em>A more ready future.</em></h2></div>
            <p className="heading-side">A collaboration across philanthropy, education and industry—bringing employability learning closer to students.</p>
          </div>
          <div className="partner-grid reveal" id="programme">
            <article className="partner-card partner-naandi">
              <div className="partner-top"><span className="partner-index">01</span><span className="partner-icon"><HeartHandshake size={21} /></span></div>
              <p className="partner-role">PROGRAMME IMPLEMENTATION</p>
              <h3>Naandi<br />Foundation</h3>
              <p>An Indian public charitable trust working to address poverty and expand opportunities for underserved communities. <em>Naandi</em> means “a new beginning” in Sanskrit.</p>
              <a href="https://www.naandi.org/" {...externalLink}>Explore Naandi <MoveUpRight size={14} /></a>
            </article>
            <article className="partner-card partner-mahindra">
              <div className="partner-top"><span className="partner-index">02</span><span className="partner-icon"><BriefcaseBusiness size={20} /></span></div>
              <p className="partner-role">CSR INITIATIVE</p>
              <h3>Mahindra Pride<br />Classroom</h3>
              <p>A flagship CSR skilling initiative associated with Mahindra & Mahindra and implemented through Naandi Foundation to bridge academic learning and industry expectations. It is also associated with employment opportunities and placement initiatives such as Job Utsav.</p>
              <a href="https://www.mahindra.com/annual-report-FY2026/145/" {...externalLink}>Mahindra Group report <MoveUpRight size={14} /></a>
            </article>
            <article className="partner-card partner-pals">
              <div className="partner-top"><span className="partner-index">03</span><span className="partner-icon"><GraduationCap size={21} /></span></div>
              <p className="partner-role">EDUCATIONAL PARTNER INITIATIVE</p>
              <h3>PALS</h3>
              <p>An initiative supported by alumni from various IITs, working to improve engineering education and industry readiness. Supported by IIT Madras Alumni Charitable Trust (IITMACT).</p>
              <a href="https://palspgm.org/" {...externalLink}>Discover PALS <MoveUpRight size={14} /></a>
            </article>
          </div>
          <div className="partnership-strip reveal">
            <div className="strip-label">A COLLABORATIVE FRAMEWORK</div>
            <div className="strip-flow">
              <span>Mahindra Group <small>CSR initiative</small></span><i>→</i>
              <span>Naandi Foundation <small>Programme implementation</small></span><i>→</i>
              <span>Mahindra Pride Classroom <small>Employability training</small></span><i>↔</i>
              <span>PALS <small>Educational partner initiative</small></span>
            </div>
          </div>
          <p className="independent-note">Muthayammal Engineering College is represented here through a student perspective. This independent project is not endorsed or operated by any partner organisation.</p>
        </section>

        <section className="purpose-section">
          <div className="page-width purpose-grid">
            <div className="purpose-left reveal">
              <span className="section-kicker">WHY EMPLOYABILITY SKILLS?</span>
              <h2>Strong foundations.<br /><em>Confident next steps.</em></h2>
              <p>Engineering education builds valuable technical knowledge. Employability learning helps students put that knowledge to work: explaining an idea, collaborating on a team, navigating a challenge and approaching a career opportunity.</p>
              <a className="text-link" href="#skills">See the capabilities <ArrowRight size={15} /></a>
            </div>
            <div className="purpose-right reveal">
              <div className="purpose-stat"><span>01</span><div><h3>Connect learning to work</h3><p>Translate academic understanding into clear, practical workplace communication.</p></div></div>
              <div className="purpose-stat"><span>02</span><div><h3>Build professional confidence</h3><p>Practise the interactions, judgement and collaboration that work asks of us.</p></div></div>
              <div className="purpose-stat"><span>03</span><div><h3>Prepare for opportunity</h3><p>Develop familiarity with resumes, interviews, discussions and recruitment.</p></div></div>
              <div className="purpose-foot"><span>TECHNICAL KNOWLEDGE</span><b>+</b><span>HUMAN CAPABILITIES</span><b>=</b><span>CAREER READINESS</span></div>
            </div>
          </div>
        </section>

        <section className="section roadmap-section page-width" id="roadmap">
          <div className="section-heading reveal">
            <div><span className="section-kicker">02 / THE LEARNING JOURNEY</span><h2>A roadmap from<br /><em>self-awareness to opportunity.</em></h2></div>
            <div className="heading-side roadmap-side"><p>A published Naandi employability skills curriculum is the reference framework for these ten modules.</p><span className="reference-pill"><BookOpen size={13} /> REFERENCE FRAMEWORK</span></div>
          </div>
          <div className="timeline-intro reveal">
            <div className="timeline-label">A REFERENCE PROGRAMME STRUCTURE</div>
            <div className="timeline-metrics"><span><b>7</b> days</span><span><b>20</b> sessions</span><span><b>2</b> hours / session</span><span><b>40</b> total hours</span></div>
            <p>This optional schedule is cited in a published institutional framework. The precise schedule delivered at Muthayammal Engineering College has not been independently verified.</p>
          </div>
          <div className="roadmap-list">
            {modules.map((module, index) => {
              const Icon = module.icon
              const isOpen = openModule === index
              return (
                <article className={`module-row reveal ${isOpen ? 'module-open' : ''}`} key={module.title}>
                  <span className="module-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="module-icon"><Icon size={18} strokeWidth={1.7} /></span>
                  <div className="module-content">
                    <button className="module-trigger" type="button" aria-expanded={isOpen} onClick={() => setOpenModule(isOpen ? null : index)}>
                      <span>{module.title}</span><ChevronDown size={17} />
                    </button>
                    <div className="module-details" hidden={!isOpen}>
                      <div className="module-topics">{module.topics.map((topic) => <span key={topic}>{topic}</span>)}</div>
                      <p><b>LEARNING OUTCOME</b>{module.outcome}</p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
          <div className="curriculum-credit"><span>CURRICULUM SOURCE</span><a href="https://kb.naanmudhalvan.in/images/e/e1/Naandi_Employability_Skills.pdf" {...externalLink}>Naandi Employability Skills Programme <ExternalLink size={13} /></a><span>Reference framework only — not a confirmed daily schedule for MEC</span></div>
        </section>

        <section className="activities-section" id="activities">
          <div className="page-width">
            <div className="section-heading reveal">
              <div><span className="section-kicker">03 / PRACTICE MAKES IT REAL</span><h2>Learning beyond<br /><em>the classroom.</em></h2></div>
              <p className="heading-side">Employability grows through doing: trying, reflecting and trying again. These examples align with the programme curriculum; they are not a verified list of activities completed at our college.</p>
            </div>
            <div className="activity-grid">
              {activities.map(([number, title, description, skill, why], index) => (
                <article className="activity-card reveal" key={title} style={{ '--delay': `${(index % 5) * 55}ms` } as React.CSSProperties}>
                  <div className="activity-card-top"><span>{number}</span><ArrowUpRightIcon /></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="activity-takeaway"><span>SKILL DEVELOPED</span><b>{skill}</b><small>{why}</small></div>
                </article>
              ))}
            </div>
            <p className="activity-caption"><span className="caption-dot" /> Illustrative practice activities aligned with the published curriculum—not a confirmed record of the Muthayammal batch.</p>
          </div>
        </section>

        <section className="section skills-section page-width" id="skills">
          <div className="section-heading reveal">
            <div><span className="section-kicker">04 / CAPABILITIES FOR WHAT COMES NEXT</span><h2>Skills that help<br /><em>knowledge travel further.</em></h2></div>
            <p className="heading-side">Technical learning gives us the “what”. These complementary capabilities help us communicate, collaborate and apply it in the real world.</p>
          </div>
          <div className="skills-layout">
            <div className="skills-grid">
              {skillGroups.map(([name, ...items], index) => {
                const active = expandedSkill === name
                return (
                  <button className={`skill-card reveal ${active ? 'skill-active' : ''}`} key={name} onClick={() => setExpandedSkill(active ? null : name)} aria-expanded={active}>
                    <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="skill-symbol">{['◌', '✳', '↗', '⌘', '◎', '↗'][index]}</span>
                    <span className="skill-name">{name}</span>
                    <span className="skill-items">{active ? items.join(' · ') : `${items[0]} · ${items[1]} + more`}</span>
                    <ArrowRight size={15} className="skill-arrow" />
                  </button>
                )
              })}
            </div>
            <aside className="skill-callout reveal">
              <span className="callout-quote"><Quote size={22} /></span>
              <p>Technical knowledge opens the door. The ability to work with people, communicate clearly and keep learning helps you move through it.</p>
              <span className="callout-rule" /><span className="callout-caption">CAREER READINESS IS BUILT, TOGETHER</span>
            </aside>
          </div>
        </section>

        <section className="outcomes-band">
          <div className="page-width outcomes-inner">
            <div className="outcomes-heading"><span className="section-kicker">LEARNING THAT SHOWS UP AT WORK</span><h2>From the learning room<br />to the <em>working world.</em></h2></div>
            <div className="outcome-steps">
              <div><span>01 / EXPRESS</span><p>Share an idea clearly—in an interview, meeting or presentation.</p></div>
              <i>→</i><div><span>02 / COLLABORATE</span><p>Listen, contribute and help a team move forward.</p></div>
              <i>→</i><div><span>03 / ADAPT</span><p>Approach a new challenge with thoughtful problem-solving.</p></div>
              <i>→</i><div><span>04 / PREPARE</span><p>Meet career opportunities with practice and confidence.</p></div>
            </div>
          </div>
        </section>

        <section className="section experiences-section page-width" id="experiences">
          <div className="section-heading reveal">
            <div><span className="section-kicker">05 / STUDENT PERSPECTIVES</span><h2>Learning, in their<br /><em>own words.</em></h2></div>
            <div className="heading-side"><p>Public reflections from participants at other institutions offer a window into how similar training can be experienced.</p><span className="external-disclaimer"><ExternalLink size={13} /> External participants — not MEC students</span></div>
          </div>
          <div className="experience-grid">
            {experiences.map((experience, index) => (
              <article className="experience-card reveal" key={experience.name}>
                <div className="experience-top"><Quote size={22} /><span>PUBLIC LINKEDIN REFLECTION · 0{index + 1}</span></div>
                <p className="experience-summary">{experience.summary}</p>
                <div className="experience-person"><span className="person-initials">{experience.initials}</span><div><h3>{experience.name}</h3><span>{experience.detail}</span></div></div>
                <a className="experience-link" href={experience.href} {...externalLink}>Read original post <MoveUpRight size={14} /></a>
              </article>
            ))}
          </div>
          <p className="paraphrase-note">Summaries are paraphrased from each linked public post. No direct quotations are used. Experiences belong to the named participants and their institutions.</p>
        </section>

        <section className="feedback-section" id="feedback">
          <div className="page-width feedback-layout">
            <div className="feedback-intro reveal">
              <span className="section-kicker">06 / A SPACE FOR OUR STUDENTS</span>
              <h2>Voices from<br /><em>Muthayammal.</em></h2>
              <p>Every learning journey is personal. This space is ready for verified reflections from Muthayammal Engineering College students—with their permission.</p>
              <div className="feedback-honesty"><span><ShieldCheck size={17} /></span><p><b>Honest by design.</b> No student feedback has been supplied or verified yet. There are no invented testimonials, names or ratings on this page.</p></div>
              <div className="feedback-categories"><span>REFLECTION PROMPTS</span>{feedbackCategories.map((prompt, index) => <span className="prompt-tag" key={prompt}><i>0{index + 1}</i>{prompt}</span>)}</div>
            </div>
            <div className="composer-wrap reveal">
              <div className="composer-header"><div><span className="composer-label">STUDENT REFLECTION COMPOSER</span><h3>Your experience, in your words.</h3></div><span className="sample-badge"><span /> EDITABLE DRAFT</span></div>
              <form className="feedback-form" onSubmit={copyFeedback}>
                <label htmlFor="feedback-category">What would you like to reflect on?</label>
                <select id="feedback-category" value={category} onChange={(event) => { setCategory(event.target.value); setCopyState('idle') }} required>
                  <option value="">Choose a feedback category</option>
                  {feedbackCategories.map((prompt) => <option key={prompt} value={prompt}>{prompt}</option>)}
                </select>
                <label htmlFor="feedback-text">Your reflection <span>Do not include sensitive personal information.</span></label>
                <textarea id="feedback-text" rows={6} maxLength={1200} value={reflection} onChange={(event) => { setReflection(event.target.value); setCopyState('idle') }} placeholder="A good place to begin: What stood out to you, and why did it matter?" required />
                <div className="composer-meta"><span>{reflection.length} / 1,200 characters</span><span>Names are not required</span></div>
                <button className="button button-dark copy-button" type="submit" disabled={!feedbackText}><Clipboard size={16} /> Copy reflection to share</button>
                {copyState === 'copied' && <p className="copy-message success" role="status"><Check size={15} /> Copied. Send it to your designated organiser or coordinator.</p>}
                {copyState === 'error' && <p className="copy-message error" role="alert">Clipboard access was unavailable. Please check your browser permissions and try again.</p>}
                <p className="composer-disclaimer">This static page does not submit or store your reflection. Please share it directly with your designated organiser or coordinator. Publish any feedback only with the student's permission.</p>
              </form>
            </div>
          </div>
        </section>

        <section className="initiatives-section page-width">
          <div className="initiatives-head reveal"><div><span className="section-kicker">07 / A WIDER LANDSCAPE OF OPPORTUNITY</span><h2>Many pathways.<br /><em>One new beginning.</em></h2></div><div><p>The project brief describes Naandi's work across 21 states and a large development workforce, alongside initiatives for young people, girls and women, farmers and communities.</p><span className="source-note">The referenced introduction PDF was not present in the workspace; no historical statistics are reproduced here.</span></div></div>
          <div className="initiative-grid">
            <article className="initiative-card initiative-large reveal"><span className="initiative-number">01</span><span className="initiative-icon"><GraduationCap size={21} /></span><h3>Young people & pathways to work</h3><p>Skill-building, employability and routes towards meaningful livelihoods.</p><div className="initiative-tags"><span>Mahindra Pride Classroom</span><span>Titan LeAP</span><span>The Job Factory</span><span>Job Utsav</span></div></article>
            <article className="initiative-card initiative-women reveal"><span className="initiative-number">02</span><span className="initiative-icon"><HeartHandshake size={21} /></span><h3>Girls' education & women's empowerment</h3><p>Initiatives that support learning, agency and opportunity for girls and women.</p><div className="initiative-tags"><span>Teen Age Girls programme</span><span>Education</span><span>Empowerment</span></div></article>
            <article className="initiative-card initiative-farmers reveal"><span className="initiative-number">03</span><span className="initiative-icon"><Sparkles size={21} /></span><h3>Farmers & regenerative agriculture</h3><p>Community-centred approaches to sustainable agriculture and stronger livelihoods.</p><div className="initiative-tags"><span>Regenerative agriculture</span><span>Livelihood development</span></div></article>
          </div>
          <div className="initiative-bottom"><span>PARTNERSHIPS ACROSS GOVERNMENT & INSTITUTIONS</span><a href="https://www.naandi.org/" {...externalLink}>Learn more about Naandi's work <ArrowRight size={14} /></a></div>
        </section>

        <section className="references-section" id="references">
          <div className="page-width references-layout">
            <div className="references-intro reveal"><span className="section-kicker">08 / READ MORE & VERIFY</span><h2>Curiosity deserves<br /><em>good sources.</em></h2><p>Explore the organisations, curriculum and public participant reflections referenced throughout this independent student-created project.</p><div className="references-mark">SOURCE<br />NOTES <ArrowDown size={14} /></div></div>
            <div className="source-list reveal">
              {sources.map(([name, detail, href], index) => (
                <a className="source-row" key={name} href={href} {...externalLink}>
                  <span className="source-index">0{index + 1}</span><span className="source-name">{name}<small>{detail}</small></span><MoveUpRight size={16} />
                </a>
              ))}
              <div className="source-group-label">EXTERNAL PARTICIPANT EXPERIENCES <span>Public reflections, paraphrased above</span></div>
              {experiences.map((experience, index) => (
                <a className="source-row compact-source" key={experience.name} href={experience.href} {...externalLink}>
                  <span className="source-index">0{index + 1}</span><span className="source-name">{experience.name}<small>LinkedIn public post · External participant</small></span><MoveUpRight size={16} />
                </a>
              ))}
              <div className="source-group-label">PALS PARTNERSHIP ANNOUNCEMENTS <span>Organisation's LinkedIn page</span></div>
              <a className="source-row compact-source" href="https://www.linkedin.com/company/palspgm/" {...externalLink}>
                <span className="source-index">↗</span><span className="source-name">PALS on LinkedIn<small>Official PALS organisation page</small></span><MoveUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="page-width attribution-note"><ShieldCheck size={15} /><p><b>Attribution & independence.</b> Organisational descriptions and curriculum information are attributed to the linked sources. The curriculum is a reference framework, not a confirmed MEC timetable. No organisation has endorsed this website. Student feedback will be added only when verified and shared with permission.</p></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">B<span>.</span></span><span className="brand-text">Beyond the Classroom<small>LEARNING JOURNEY · MEC</small></span></a>
          <p>An independent student-created educational documentation & feedback initiative.</p>
          <a href="#home" className="back-top">BACK TO TOP <ArrowUp size={14} /></a>
        </div>
        <div className="page-width footer-bottom"><span>© {new Date().getFullYear()} · STUDENT PERSPECTIVE · MUTHAYAMMAL ENGINEERING COLLEGE</span><span>BUILT ON A SIMPLE BELIEF: KNOWLEDGE IS MEANT TO BE APPLIED.</span></div>
      </footer>
      <a className="floating-top" href="#home" aria-label="Back to top"><ArrowUp size={17} /></a>
    </>
  )
}

function ArrowUpRightIcon() {
  return <MoveUpRight size={15} aria-hidden="true" />
}

export default App
