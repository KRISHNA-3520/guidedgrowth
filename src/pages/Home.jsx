import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Compass,
  Focus,
  Heart,
  Lightbulb,
  Mail,
  MessageCircle,
  NotebookPen,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  Waves,
} from 'lucide-react'
import { brandName, founderName, seo, siteUrl } from '../lib/seo.js'

const course = {
  title: 'The Aligned Growth Blueprint',
  description: 'A practical 3-day learning journey to understand your patterns, reconnect with what matters and take meaningful steps with greater aligned growth.',
  recognition: [
    { icon: RefreshCw, text: 'You make a decision, then question it again.' },
    { icon: MessageCircle, text: "Someone else's opinion makes you doubt your judgment." },
    { icon: Compass, text: 'You are handling responsibilities, but feel unclear about your own direction.' },
    { icon: Focus, text: 'You keep waiting until you feel completely ready.' },
    { icon: Heart, text: 'You find it difficult to separate what you want from what others expect.' },
    { icon: Lightbulb, text: 'You know something needs to change, but don\'t know where to begin.' },
  ],
  principles: [
    { title: 'Understand', description: 'Notice your thoughts, patterns and assumptions with curiosity.', icon: Lightbulb },
    { title: 'Reconnect', description: 'Explore your values, priorities and your own voice.', icon: Compass },
    { title: 'Experience', description: 'Make considered choices, take manageable action and learn from what happens.', icon: Waves },
  ],
  days: [
    { number: '01', title: 'Understand Your Starting Point', summary: 'Explore where you are today, identify a meaningful situation you want to work on and begin recognising what may be keeping you stuck.', focus: 'Your Starting Point and Growth Goal', icon: Compass },
    { number: '02', title: 'Understand Your Patterns and Voice', summary: 'Pause to notice what is happening, explore a recurring pattern and separate your own voice from the noise around you.', focus: 'Pattern Snapshot · Pattern Inquiry · Voice vs Noise Map', icon: Focus },
    { number: '03', title: 'Choose Your Direction and Take Action', summary: 'Reconnect with what matters, make a considered choice and bring the learning together in one meaningful next step.', focus: 'Personal Criteria Card · Decision Card · Action–Evidence Portfolio', icon: Target },
  ],
  steps: [
    { number: '01', title: 'Pause and Notice', description: 'Notice a situation, the thoughts that arrive and the response that follows.', output: 'Pattern Snapshot', icon: Waves },
    { number: '02', title: 'Understand the Pattern', description: 'Look gently at assumptions and consider what the available facts show.', output: 'Pattern Inquiry', icon: Focus },
    { number: '03', title: 'Separate Your Voice From External Noise', description: 'Tell your priorities apart from the expectations around you.', output: 'Voice vs Noise Map', icon: MessageCircle },
    { number: '04', title: 'Reconnect With What Matters', description: 'Name the values, strengths, responsibilities and boundaries that matter.', output: 'Personal Criteria Card', icon: Heart },
    { number: '05', title: 'Choose With Awareness', description: 'Compare realistic options and choose with considered trade-offs.', output: 'Decision Card', icon: Compass },
    { number: '06', title: 'Act, Reflect and Build Aligned Growth', description: 'Take a manageable step, reflect on what happens and record what you learn.', output: 'Action–Evidence Portfolio', icon: RefreshCw },
  ],
  bonuses: [
    { number: '01', title: 'Pattern Awareness Playbook', description: 'Recognise situations, thoughts and responses without judging yourself.', resource: 'Pattern Snapshot Log', icon: Waves },
    { number: '02', title: 'Personal Pattern Decoder', description: 'Explore recurring assumptions, distinguish facts from interpretations and consider other explanations.', resource: 'Fact–Assumption Inquiry Sheet', icon: Focus },
    { number: '03', title: 'Inner Voice Compass', description: 'Explore the difference between your own priorities and the expectations surrounding you.', resource: 'Voice vs Noise Canvas', icon: Compass },
    { number: '04', title: 'Values Alignment Blueprint', description: 'Turn values, strengths, responsibilities and boundaries into practical choice criteria.', resource: 'Personal Criteria Card', icon: Heart },
    { number: '05', title: 'Conscious Decision Toolkit', description: 'Compare realistic options, recognise trade-offs and decide without demanding perfect certainty.', resource: 'Decision Rationale Card', icon: Target },
    { number: '06', title: 'Aligned Growth Practice', description: 'Build a practice of action, reflection, personal resources and learning from experience.', resource: 'Aligned Growth Evidence Journal · Personal Resource Map · Aligned Action Planner · Experience and Learning Loop', icon: RefreshCw },
  ],
  experience: [
    { title: 'Learn', text: 'Clear, guided explanations and relatable life and career examples.', icon: BookOpen },
    { title: 'Reflect', text: 'Worksheets and interactive resources to understand your own situation.', icon: NotebookPen },
    { title: 'Apply', text: 'Practical activities connected to real decisions and everyday situations.', icon: Target },
    { title: 'Revisit', text: 'Return to the tools whenever you face a new choice or challenge.', icon: RefreshCw },
  ],
  stages: [
    { days: 'Days 1–30', name: 'Understand', description: 'Observe patterns, explore assumptions and recognise the influences shaping your choices.' },
    { days: 'Days 31–60', name: 'Reconnect', description: 'Clarify your priorities, consider options and develop a reasoned direction.' },
    { days: 'Days 61–90', name: 'Experience', description: 'Take manageable action, learn from your experiences and refine your next steps.' },
  ],
  included: ['Three-day guided learning course', '15 guided video lessons', 'Six deeper-practice bonus courses', 'Practical reflection worksheets and resources', 'Interactive learning tools', 'Six-step personal growth pathway', '90-day implementation and reflection structure', 'Learning activities based on real life and career situations'],
  goodFit: ['You\'re thoughtful and responsible but often second-guess yourself.', 'You\'re navigating an important personal or career choice.', 'You want to understand yourself rather than follow someone else\'s formula.', 'You\'re willing to reflect and try manageable actions.', 'You value self-awareness, autonomy and practical growth.'],
  notFit: ['You\'re looking for someone to make decisions for you.', 'You expect guaranteed promotions, income or immediate transformation.', 'You need therapy, diagnosis or urgent mental-health support.', 'You\'re looking for a quick fix without personal reflection.'],
  faqs: [
    { question: 'Is this course suitable for someone who has never worked with a coach?', answer: 'Yes. The course is a self-paced learning and reflection experience. No previous coaching experience is listed as a requirement.' },
    { question: 'Is the course self-paced?', answer: 'Yes. The three days are a learning structure, not a 72-hour deadline. You can work through the material at your own pace.' },
    { question: 'How much time should I set aside?', answer: 'A clear lesson schedule has not yet been confirmed. Plan for regular, unhurried reflection rather than a fixed deadline.' },
    { question: 'What are the six bonus courses?', answer: 'Pattern Awareness Playbook, Personal Pattern Decoder, Inner Voice Compass, Values Alignment Blueprint, Conscious Decision Toolkit and Aligned Growth Practice.' },
    { question: 'How does the 90-day pathway work?', answer: 'It offers practice after the course: Understand (days 1–30), Reconnect (days 31–60) and Experience (days 61–90). It is not a promise of a particular result.' },
    { question: 'Is this therapy or counselling?', answer: 'No. This is a self-paced learning and reflection course, not therapy, counselling, diagnosis or urgent mental-health support.' },
  ],
}

const navItems = [
  { label: 'The journey', href: '#curriculum' },
  { label: 'Bonus courses', href: '#bonuses' },
  { label: 'Your guide', href: '#guide' },
  { label: 'FAQs', href: '#faq' },
]

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`course-heading ${centered ? 'course-heading--center' : ''}`}>
      {eyebrow && <p className="course-eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p className="course-heading-description">{description}</p>}
    </div>
  )
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <>
      <Helmet>
        <title>{course.title} | {brandName}</title>
        <meta name="description" content={seo.description} />
        <meta name="author" content={founderName} />
        <meta property="og:title" content={`${course.title} | ${brandName}`} />
        <meta property="og:description" content={course.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/`} />
        <meta property="og:image" content={seo.image} />
        <link rel="canonical" href={`${siteUrl}/`} />
      </Helmet>

      <main className="course-page">
        <header className="course-header">
          <a className="course-brand" href="#top" aria-label={`${brandName}, home`}>
            <img className="course-brand-mark" src="/images/logo-circle.png" alt="Guided Growth with Binita logo" />
            <span>Guided Growth <small>with Binita</small></span>
          </a>
          <nav className="course-nav" aria-label="Course sections">
            {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
            <a className="course-nav-cta" href="#enroll">Explore the course</a>
          </nav>
        </header>

        <section className="course-hero" id="top">
          <div className="course-shell course-hero-grid">
            <div className="course-hero-copy">
              <p className="course-eyebrow">Guided Growth with Binita presents</p>
              <h1>You Know You're Capable. So Why Do You Still Question Your Decisions?</h1>
              <p className="course-hero-description">{course.description}</p>
              <p className="course-hero-includes"><span>15 guided video lessons</span><i /> <span>6 bonus courses</span><i /> <span>Practical reflection tools</span><i /> <span>90-day growth pathway</span></p>
              <div className="course-actions">
                <a className="course-button course-button-primary" href="https://tagmango.com/web/checkout/6b02777167aaf333d48ccc3b" target="_blank" rel="noreferrer">Explore the Learning Journey <ArrowRight size={18} /></a>
                <a className="course-button course-button-secondary" href="#curriculum">See What's Included</a>
              </div>
              <p className="course-hero-note">Your next meaningful step can begin with a little more understanding.</p>
            </div>
            <div className="course-hero-art">
              <div className="course-photo-frame"><img src="/images/Image 1.png" alt="Binita seated at her desk with a notebook" /></div>
              <div className="course-quote"><span>“</span><p>You are capable. You are enough. And you don't have to figure it all out alone.</p><small>— Binita</small></div>
              <p className="course-photo-caption">A space to pause, reflect and grow</p>
            </div>
          </div>
        </section>

        <section className="course-section" id="recognition">
          <div className="course-shell">
            <SectionHeading eyebrow="A moment to recognise yourself" title="Does Any of This Feel Familiar?" centered />
            <div className="recognition-grid">
              {course.recognition.map((item) => { const Icon = item.icon; return <article className="recognition-card" key={item.text}><span><Icon size={20} /></span><p>{item.text}</p></article> })}
            </div>
            <p className="recognition-close">“Sometimes the next step isn't to think harder. It's to understand what is happening beneath the thinking.”</p>
          </div>
        </section>

        <section className="course-section course-philosophy">
          <div className="course-shell course-philosophy-grid">
            <div>
              <p className="course-eyebrow">A gentle, practical approach</p>
              <h2>Clarity Doesn't Always Begin With Having More Answers.</h2>
              <div className="course-philosophy-copy"><p>Sometimes it begins with noticing the questions you keep returning to.</p><p>Understanding the patterns behind your choices.</p><p>Recognising what genuinely matters to you.</p><p>And allowing yourself to take one thoughtful step, even when you don't have complete certainty.</p><p>This course creates space for that process.</p></div>
            </div>
            <div className="principle-grid">
              {course.principles.map((item, index) => { const Icon = item.icon; return <article className="principle-card" key={item.title}><span>0{index + 1}</span><Icon size={28} /><h3>{item.title}</h3><p>{item.description}</p>{index < 2 && <ArrowRight className="principle-arrow" size={18} />}</article> })}
            </div>
          </div>
        </section>

        <section className="course-section" id="curriculum">
          <div className="course-shell">
            <SectionHeading eyebrow="Your guided learning journey" title={course.title} description="3 Days. 15 Guided Lessons. One Meaningful Journey Back to Your Own Clarity." />
            <div className="curriculum-intro"><p>A self-paced learning experience designed to help you understand yourself more deeply and apply practical tools to real decisions in your life and career.</p></div>
            <div className="day-grid">
              {course.days.map((day) => { const Icon = day.icon; return <article className="day-card" key={day.number}><div><span>Day {day.number}</span><Icon size={24} /></div><h3>{day.title}</h3><p>{day.summary}</p><div className="day-takeaway"><small>Participant takeaway</small><strong>{day.focus}</strong></div></article> })}
            </div>
          </div>
        </section>

        <section className="course-section" id="bonuses"><div className="course-shell"><SectionHeading eyebrow="Go deeper. Practise at your own pace." title="Six Bonus Courses to Help You Turn Learning Into Practice" description="Each bonus focuses on one specific skill from your learning journey, with deeper guidance and practical resources you can return to whenever you need them." /><div className="bonus-grid">{course.bonuses.map((bonus) => { const Icon = bonus.icon; return <article className="bonus-card" key={bonus.number}><div><span>Bonus {bonus.number}</span><Icon size={22} /></div><h3>{bonus.title}</h3><p>{bonus.description}</p><div><small>Practical resource</small><strong>{bonus.resource}</strong></div></article> })}</div></div></section>

        <section className="course-section course-practice"><div className="course-shell"><SectionHeading title="This Isn't Just Something You Watch. It's Something You Work With." centered /><div className="experience-grid">{course.experience.map((item) => { const Icon = item.icon; return <article key={item.title}><Icon size={27} /><h3>{item.title}</h3><p>{item.text}</p></article> })}</div></div></section>

        <section className="course-section course-ninety"><div className="course-shell"><SectionHeading eyebrow="Practice beyond the course" title="Because Meaningful Growth Continues Beyond Three Days" description="The three-day course introduces the tools. The 90-day pathway gives you a structure to practise, reflect and apply what you've learned to one meaningful area of your life or career." /><div className="stage-grid">{course.stages.map((stage, index) => <article key={stage.days}><span>0{index + 1}</span><small>{stage.days}</small><h3>{stage.name}</h3><p>{stage.description}</p></article>)}</div></div></section>

        <section className="course-section course-guide" id="guide"><div className="course-shell course-guide-grid"><div className="course-guide-photo"><img src="/images/Image 2.png" alt="Portrait of Binita Darekar" loading="lazy" /><span>Guided Growth with Binita</span></div><div className="course-guide-copy"><p className="course-eyebrow">A note from your guide</p><h2>Hi, I'm Binita.</h2><p>I spent more than 13 years working in corporate HR, and one thing I've come to understand is that being capable doesn't always mean feeling clear.</p><p>Today, through Guided Growth with Binita, I want to create the kind of space I once needed — where you can explore your thoughts, understand yourself better and make choices that feel meaningful to you.</p><p>I'm not here to decide your path for you. I'm here to help you explore it.</p><div className="course-credentials"><strong>Binita Darekar</strong><span>Growth Coach</span><span>Certified NLP Practitioner</span><span>13+ Years in Corporate HR</span></div></div></div></section>

        <section className="course-section" id="included"><div className="course-shell course-included"><div><p className="course-eyebrow">Clear from the start</p><h2>Everything Included in Your Learning Journey</h2><p>A considered collection of lessons, tools and practice resources for your own learning journey.</p></div><ul>{course.included.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul></div></section>

        <section className="course-section course-fit"><div className="course-shell"><SectionHeading eyebrow="A thoughtful choice" title="Is This Learning Journey Right for You?" centered /><div className="fit-grid"><article><div><Heart size={22} /><h3>This May Be For You If…</h3></div><ul>{course.goodFit.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul></article><article><div><ShieldCheck size={22} /><h3>This May Not Be the Right Fit If…</h3></div><ul>{course.notFit.map((item) => <li key={item}><span>—</span>{item}</li>)}</ul></article></div></div></section>

        <section className="course-section course-enroll" id="enroll"><div className="course-shell course-enroll-grid"><div><p className="course-eyebrow">A considered next step</p><h2>Your Next Step Doesn't Have to Be Perfect. It Just Has to Be Yours.</h2><p>If this learning journey feels relevant to where you are today, you're welcome to explore it.</p></div><article><p>YOUR LEARNING JOURNEY</p><h3>{course.title}</h3><small>3-Day Course + 6 Bonus Courses + 90-Day Practice Pathway</small><dl><div><dt>Price</dt><dd><span className="course-price-old">14999/-</span> <strong>7999/-</strong></dd></div><div><dt>Access terms</dt><dd>1 year</dd></div></dl><a className="course-enroll-link" href="https://tagmango.app/b44eb0e50a" target="_blank" rel="noreferrer">Begin My Learning Journey <ArrowRight size={18} /></a><span>Excluding Tax</span></article></div></section>

        <section className="course-section course-faq" id="faq"><div className="course-shell course-faq-grid"><div><p className="course-eyebrow">Good questions are welcome</p><h2>Frequently Asked Questions</h2><p>A little more clarity before you decide.</p></div><div className="course-faq-list">{course.faqs.map((item, index) => <div key={item.question}><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{item.question}</span><ChevronDown size={18} /></button>{openFaq === index && <p>{item.answer}</p>}</div>)}</div></div></section>

        <section className="course-final"><div className="course-shell"><p className="course-eyebrow">Whenever you're ready</p><h2>You Don't Need Every Answer Today.</h2><p>You can begin by understanding yourself a little better.<br />One pattern. One question. One meaningful choice at a time.</p><a href="#enroll">Explore the Course <ArrowRight size={18} /></a><small>Your growth. Your pace. Your choice.</small></div></section>

        <footer className="course-footer"><div className="course-shell course-footer-grid"><div><strong>Guided Growth <small>with Binita</small></strong><p>Helping thoughtful professionals move from overthinking and confusion to clarity and aligned growth.</p></div><div><strong>Contact</strong><a href="https://guidedgrowthwithbinita.in">guidedgrowthwithbinita.in <ArrowRight size={14} /></a><a href="mailto:connect@guidedgrowthwithbinita.in"><Mail size={14} /> connect@guidedgrowthwithbinita.in</a></div></div><div className="course-shell course-footer-bottom"><span>© {new Date().getFullYear()} Guided Growth with Binita</span><span>Thoughtful learning, at your pace.</span></div></footer>

        <div className="course-mobile-bar"><span>Explore your learning journey</span><a href="#enroll">View course <ArrowRight size={16} /></a></div>
      </main>
    </>
  )
}
