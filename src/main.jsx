import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  ChartNoAxesCombined,
  CheckCircle2,
  ChevronRight,
  Command,
  Database,
  Github,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Network,
  ShieldCheck,
  Workflow,
  X
} from 'lucide-react';
import './styles.css';

const recommendations = [
  {
    quote: "One of the most striking aspects of Penina Agure's performance was her exemplary leadership.",
    name: 'Fabian Kimambo',
    role: 'Former Wasoko colleague',
    initials: 'FK',
    context: 'Fabian observed Penina in a team-lead capacity and highlighted her technical, analytical, and interpersonal strengths.'
  },
  {
    quote: 'Her skill in translating customer needs into strategic actions.',
    name: 'Melissah Weya',
    role: 'Former direct manager at Wasoko',
    initials: 'MW',
    context: 'Melissah highlighted Penina’s work ethic, analytical thinking, customer perspective, and ability to turn challenges into action.'
  },
  {
    quote: 'Penina is organized, dependable, and comfortable working with minimal supervision. She writes clearly, anticipates what will be needed before it is asked for, and is at her best when supporting senior decision-makers whose time is scarce; translating loosely stated priorities into structured action and closing the loop without being chased. She handled competing demands calmly and was consistently professional in how she represented the company to partners and contractors. Her employment ended in August 2025 in good standing. I recommend her without reservation for roles that require executive-level coordination, sound judgment, and reliable follow-through, and I would be glad to have her work alongside me again. For any further information, please contact me directly. Sincerely, Tinashe Sibanda.',
    name: 'Tinashe Sibanda',
    role: 'Professional recommendation · Rwazi',
    initials: 'TS',
    context: 'A recommendation highlighting executive-level coordination, judgment, discretion, and dependable follow-through.'
  }
];

const focusAreas = [
  {
    number: '01',
    title: 'Technical support & QA',
    text: 'Investigating issues, improving triage, closing feedback loops, and helping teams distinguish product defects from knowledge or access gaps.',
    icon: ShieldCheck
  },
  {
    number: '02',
    title: 'Operations & delivery',
    text: 'Making work easier to see, prioritize, coordinate, and follow through across teams and regions.',
    icon: Workflow
  },
  {
    number: '03',
    title: 'Data & insight',
    text: 'Using analysis and structured reporting to understand patterns, surface problems, and support better decisions.',
    icon: ChartNoAxesCombined
  },
  {
    number: '04',
    title: 'Customer experience',
    text: 'Connecting customer pain points to practical improvements in systems, processes, and communication.',
    icon: Network
  }
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState('Overview');

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a
          className="wordmark"
          href="#home"
          onClick={closeMenu}
          aria-label="Penina Agure home"
        >
          P<span>.</span>A
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Case studies</a>
          <a href="#approach" onClick={closeMenu}>How I think</a>
          <a href="#recommendations" onClick={closeMenu}>Recommendations</a>
        </nav>

  <a className="button button-primary" href="#contact">
  Let's talk <ArrowUpRight size={16} />
</a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              TECH. OPERATIONS. IMPACT.
            </div>

            <h1>
              I make complex work<br />
              <span className="pink-text">work better.</span>
            </h1>

            <p className="hero-intro">
              I'm Penina — a technical support and operations professional who connects people, systems, and data to solve practical business problems.
            </p>

            <p className="hero-detail">
              From troubleshooting and QA feedback to regional enablement and process improvement, I focus on understanding what’s getting in the way and building a better way forward.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowRight size={16} />
              </a>
              <a className="button button-quiet" href="#about">
                A little about me <ArrowDownRight size={16} />
              </a>
            </div>

            <div className="hero-footnote">
              <span className="status-dot" />
              Open to meaningful opportunities
              <span className="footnote-sep">/</span>
              Nairobi, Kenya
            </div>
          </div>

          <div className="hero-art portrait-placeholder">
            <img
              src="/penina.webp"
              alt="Penina Agure"
              style={{
                display: 'block',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 20%'
              }}
            />
          </div>

          <div className="hero-index">PORTFOLIO / 2026</div>
        </section>

        <section className="intro-strip" id="about">
          <div className="section-wrap intro-grid">
            <div>
              <div className="eyebrow dark-eyebrow">A QUICK INTRODUCTION</div>
              <h2>More than the<br />ticket in front of me.</h2>
            </div>

            <div className="intro-body">
              <p>
                I started in technical support and grew into the primary point of contact for support as Wasoko expanded across regions. Over time, my work stretched into team coordination, knowledge sharing, issue triage, QA feedback, and operational reporting.
              </p>
              <p>
                I’m interested in the connections between a customer problem, the system behind it, and the process that determines what happens next. That’s where I do some of my best work.
              </p>
              <a className="text-link" href="#approach">
                What that looks like <ArrowRight size={15} />
              </a>
            </div>

            <div className="intro-stat">
              <span className="stat-mark">↗</span>
              <strong>Cross-functional</strong>
              <span>Support · QA · Operations · Data</span>
            </div>
          </div>
        </section>

        <section className="focus-section section-wrap" id="approach">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" />
                MY WORKING TOOLKIT
              </div>
              <h2>I look at the whole system.</h2>
            </div>
            <p>
              Different roles, same instinct: understand the problem, find the pattern, and help people move forward.
            </p>
          </div>

          <div className="focus-grid">
            {focusAreas.map((item) => {
              const Icon = item.icon;

              return (
                <article className="focus-card" key={item.number}>
                  <div className="focus-card-top">
                    <span>{item.number}</span>
                    <Icon size={21} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="card-arrow">
                    <ArrowUpRight size={17} />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="case-section" id="work">
          <div className="section-wrap">
            <div className="section-heading case-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" />
                  SELECTED WORK
                </div>
                <h2>How I approach<br />real-world problems.</h2>
              </div>
              <p>
                Case studies built around context, decisions, collaboration, and outcomes — not just a list of responsibilities.
              </p>
            </div>

            <article className="featured-case">
              <div className="case-main">
                <div className="experience-topline">
                  <span>CASE STUDY 01</span>
                  <span>WASOKO · TECHNICAL SUPPORT LEAD & BUSINESS INTELLIGENCE ANALYST ·OCT 2018 — JAN 2024</span>
                </div>

                <h3>Building a support model that could scale with the business.</h3>

                <p className="case-lede">
                  As Wasoko expanded across regions, onboarding alone wasn’t closing the knowledge gaps showing up in day-to-day work. I helped build a more structured way to share knowledge, route issues, and surface defects.
                </p>

                <div className="tag-list">
                  <span>Knowledge management</span>
                  <span>Incident triage</span>
                  <span>QA feedback</span>
                  <span>Team development</span>
                </div>

                <div className="case-tabs" role="tablist" aria-label="Case study highlights">
                  {['Overview', 'Approach', 'Impact'].map(tab => (
                    <button
                      key={tab}
                      className={activeTab === tab ? 'case-tab active' : 'case-tab'}
                      onClick={() => setActiveTab(tab)}
                      role="tab"
                      aria-selected={activeTab === tab}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="tab-panel" role="tabpanel">
                  {activeTab === 'Overview' && (
                    <>
                      <h4>The challenge</h4>
                      <p>
                        Training materials and online sessions were already in place, but issues still revealed language barriers, system-knowledge gaps, permission needs, and bugs. Each needed a different response.
                      </p>
                    </>
                  )}

                  {activeTab === 'Approach' && (
                    <>
                      <h4>Build a local feedback loop</h4>
                      <p>
                        I trained regional champions who could translate materials, retrain colleagues, and surface recurring issues. I also structured support by business function and region, with regular check-ins and bug reviews to track issues that remained unresolved.
                      </p>
                    </>
                  )}

                  {activeTab === 'Impact' && (
                    <>
                      <h4>What changed</h4>
                      <p>
                        Bug reviews surfaced production defects that QA had missed, feeding learning back into QA. Training eventually became a dedicated function, while Support could focus more on system use, issue resolution, regional escalations, and reporting.
                      </p>
                    </>
                  )}
                </div>

                <a className="text-link" href="#case-detail">
                  Read the case study <ArrowRight size={15} />
                </a>
              </div>

              <div className="case-visual">
                <div className="visual-header">
                  <span>REGIONAL CHAMPION MODEL</span>
                  <span className="visual-live"><i /> WORKFLOW</span>
                </div>

                <div className="workflow-map">
                  <div className="workflow-box box-training">
                    <span className="wf-icon"><Layers3 size={17} /></span>
                    <strong>Training & sharing</strong>
                    <small>Local-language materials</small>
                  </div>

                  <div className="workflow-box box-triage">
                    <span className="wf-icon"><Command size={17} /></span>
                    <strong>First-level resolution</strong>
                    <small>Knowledge gaps</small>
                  </div>

                  <div className="workflow-center">
                    <Network size={23} />
                    <strong>Regional<br />champions</strong>
                  </div>

                  <div className="workflow-box box-escalation">
                    <span className="wf-icon"><ArrowUpRight size={17} /></span>
                    <strong>Technical escalation</strong>
                    <small>Complex / access issues</small>
                  </div>

                  <div className="workflow-box box-qa">
                    <span className="wf-icon"><ShieldCheck size={17} /></span>
                    <strong>QA feedback</strong>
                    <small>Production defects</small>
                  </div>

                  <svg
                    className="workflow-lines"
                    viewBox="0 0 500 350"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M250 175 L125 83 M250 175 L375 83 M250 175 L125 267 M250 175 L375 267" />
                  </svg>
                </div>

                <div className="visual-footer">
                  <span>Knowledge → resolution → feedback</span>
                  <span>01 / 04</span>
                </div>
              </div>
            </article>

            <div className="case-detail" id="case-detail">
              <div className="detail-heading">
                <span className="detail-number">01</span>
                <div>
                  <div className="eyebrow">THE THINKING BEHIND THE WORK</div>
                  <h3>One reported issue could mean several different things.</h3>
                </div>
              </div>

              <div className="detail-columns">
                <div>
                  <h4>What I noticed</h4>
                  <p>
                    Reported bugs sometimes pointed to language or knowledge gaps rather than software defects. Other issues required technical investigation or permissions. Treating every report the same way made it harder to direct work to the right place.
                  </p>
                </div>

                <div>
                  <h4>What I put in place</h4>
                  <p>
                    Regional champions extended training locally. Support responsibilities and incident categories were organized by business function and region. Regular check-ins and bug review sessions created a route for surfacing patterns and following up on unresolved issues.
                  </p>
                </div>

                <div>
                  <h4>Why it mattered</h4>
                  <p>
                    The approach helped distinguish training needs from technical issues, surfaced defects that had reached production, and supported the evolution of a dedicated training function and a growing support operation.
                  </p>
                </div>
              </div>

              <p className="evidence-note">
                <CheckCircle2 size={15} />
                Outcomes are described from my experience.
              </p>
            </div>
          </div>
        </section>

        <section className="additional-work section-wrap" id="more-work">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" />
                MORE SELECTED WORK
              </div>
              <h2>Different problems.<br />A consistent approach.</h2>
            </div>
            <p>
              Three more examples of how I work across data, operations, and technical delivery.
            </p>
          </div>

          <article className="experience-case" id="baki-beauty">
            <div className="experience-topline">
              <span>CASE STUDY 02</span>
              <span>BAKI BEAUTY · CUSTOMER EXPERIENCE & DATA ANALYST · APR 2024 — APR 2025</span>
            </div>

            <div className="experience-title-row">
              <div>
                <div className="eyebrow">DATA ANALYSIS & CUSTOMER EXPERIENCE</div>
                <h3>Making business data more useful for decision-making.</h3>
              </div>
              <span className="experience-index">02</span>
            </div>

            <p className="experience-lede">
              I worked across website, customer, sales, and product performance data, bringing information from different sources together to identify patterns and develop recommendations for the business.
            </p>

            <div className="experience-tags">
              <span>Google Analytics</span>
              <span>Metorik</span>
              <span>Google Colab</span>
              <span>Excel</span>
              <span>Business insights</span>
            </div>

            <div className="experience-columns">
              <div>
                <h4>THE DATA</h4>
                <p>Website traffic and visitor behaviour, customer purchasing activity, sales performance, and product performance.</p>
              </div>
              <div>
                <h4>MY APPROACH</h4>
                <p>Used Google Analytics to understand website activity, Metorik to compare e-commerce data, Google Colab to structure queries, and Excel to organise and examine findings.</p>
              </div>
              <div>
                <h4>HOW IT WAS USED</h4>
                <p>Identified trends and patterns, then shared recommendations with the business to inform decisions around performance, products, marketing, and customer engagement.</p>
              </div>
            </div>

            <p className="experience-proof">
              <CheckCircle2 size={15} />
              Focused on analysis and recommendations.
            </p>
          </article>

          <article className="experience-case" id="rwazi">
            <div className="experience-topline">
              <span>CASE STUDY 03</span>
              <span>RWAZI · OPERATIONS MANAGER · APR 2025 — AUG 2025</span>
            </div>

            <div className="experience-title-row">
              <div>
                <div className="eyebrow">OPERATIONS & DATA QUALITY</div>
                <h3>Building a stronger feedback loop between field operations and QA.</h3>
              </div>
              <span className="experience-index">03</span>
            </div>

            <p className="experience-lede">
              I managed incoming data submitted by field mappers and worked with the QA team to review submissions, investigate rejections, and align on the acceptance criteria used to assess data quality.
            </p>

            <div className="experience-tags">
              <span>Field data operations</span>
              <span>Manual QA</span>
              <span>Data validation</span>
              <span>Cross-functional collaboration</span>
            </div>

            <div className="experience-columns">
              <div>
                <h4>THE CHALLENGE</h4>
                <p>Quality checks were performed manually, and rejected submissions sometimes needed a closer review to understand whether the record was incorrect or the acceptance criteria needed clarification.</p>
              </div>
              <div>
                <h4>MY APPROACH</h4>
                <p>Managed incoming mapper submissions and joined regular catch-up sessions with QA. Together, we revisited records marked incorrectly, worked through corrections, and discussed cases where the acceptance criteria were unclear or disputed.</p>
              </div>
              <div>
                <h4>WHY IT MATTERED</h4>
                <p>Created a practical feedback loop between operations and QA, helping the teams resolve individual data-quality issues and maintain a shared understanding of submission requirements.</p>
              </div>
            </div>

            <p className="experience-proof">
              <CheckCircle2 size={15} />
              Describes the manual review and collaboration process.
            </p>
          </article>

          <article className="experience-case experience-case-featured" id="oakar">
            <div className="experience-topline">
              <span>CASE STUDY 04</span>
              <span>OAKAR · TECHNICAL SUPPORT LEAD</span>
            </div>

            <div className="experience-title-row">
              <div>
                <div className="eyebrow">TECHNICAL DELIVERY & PROCESS IMPROVEMENT</div>
                <h3>From siloed work to structured, visible delivery.</h3>
              </div>
              <span className="experience-index">04</span>
            </div>

            <p className="experience-lede">
              When I joined the work, teams had no consistent task-tracking process and were operating in silos. I took ownership of designing and introducing a delivery framework from scratch, using Jira and ClickUp to make work, ownership, and progress visible.
            </p>

            <div className="experience-tags">
              <span>Jira</span>
              <span>ClickUp</span>
              <span>Scrum</span>
              <span>Workflow design</span>
              <span>Team coordination</span>
            </div>

            <div className="oakar-flow">
              <div className="oakar-flow-step">
                <span>01 / BEFORE</span>
                <strong>Siloed work</strong>
                <small>No shared task tracking or consistent visibility</small>
              </div>

              <div className="oakar-flow-arrow">
                <ArrowRight size={19} />
              </div>

              <div className="oakar-flow-step oakar-flow-middle">
                <span>02 / INTERVENTION</span>
                <strong>Jira + ClickUp</strong>
                <small>Workflows, task ownership and progress tracking designed from scratch</small>
              </div>

              <div className="oakar-flow-arrow">
                <ArrowRight size={19} />
              </div>

              <div className="oakar-flow-step">
                <span>03 / AFTER</span>
                <strong>Shared delivery rhythm</strong>
                <small>Adopted team workflows and Scrum routines</small>
              </div>
            </div>

            <div className="experience-columns">
              <div>
                <h4>WHAT I BUILT</h4>
                <p>Designed and configured the task-tracking structures and workflows in Jira and ClickUp, establishing how work was captured, assigned, monitored, and followed up.</p>
              </div>
              <div>
                <h4>HOW TEAMS WORKED</h4>
                <p>Introduced Scrum routines including sprint planning, daily stand-ups, sprint reviews, and retrospectives to create a more consistent delivery cadence.</p>
              </div>
              <div>
                <h4>WHAT CHANGED</h4>
                <p>The teams adopted the workflows as their standard way of managing work, creating shared visibility into tasks, clearer ownership, and a more coordinated approach to delivery.</p>
              </div>
            </div>

            <p className="experience-proof">
              <CheckCircle2 size={15} />
              The outcome described is team adoption and improved visibility/accountability, not an unmeasured productivity claim.
            </p>
          </article>
        </section>

        <section className="recommendations-section section-wrap" id="recommendations">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" />
                WORDS FROM COLLEAGUES
              </div>
              <h2>Good work leaves a trace.</h2>
            </div>
            <p>
              Notes from people who have seen how I work — across technical teams, business operations, and executive support.
            </p>
          </div>

          <div className="recommendation-grid">
            {recommendations.map((rec) => (
              <article className="recommendation-card" key={rec.name}>
                <div className="quote-mark">“</div>
                <blockquote>{rec.quote}</blockquote>

                <div className="rec-person">
                  <div className="avatar">{rec.initials}</div>
                  <div>
                    <strong>{rec.name}</strong>
                    <span>{rec.role}</span>
                  </div>
                </div>

                <p className="rec-context">{rec.context}</p>
              </article>
            ))}
          </div>

          <p className="recommendation-note">
            Shared with permission as professional endorsements.
          </p>
        </section>

        <section className="tools-section">
          <div className="section-wrap tools-inner">
            <div>
              <div className="eyebrow">TOOLS & METHODS</div>
              <h2>Practical by nature.</h2>
            </div>

            <div className="tool-cloud">
              <span><ChartNoAxesCombined size={16} /> Tableau</span>
              <span><ChartNoAxesCombined size={16} /> Power BI</span>
              <span><Database size={16} /> SQL</span>
              <span><Braces size={16} /> Python</span>
              <span><ShieldCheck size={16} /> API testing</span>
              <span><Layers3 size={16} /> Salesforce</span>
              <span><Workflow size={16} /> Zendesk</span>
              <span><Command size={16} /> Excel</span>
              <span><ChartNoAxesCombined size={16} /> Google Analytics</span>
              <span><Database size={16} /> Metorik</span>
              <span><Braces size={16} /> Google Colab</span>
              <span><Workflow size={16} /> Jira</span>
              <span><Layers3 size={16} /> ClickUp</span>
              <span><ShieldCheck size={16} /> TestRail</span>
              <span><Database size={16} /> PostgreSQL</span>
              <span><Braces size={16} /> Postman</span>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-card">
            <div className="contact-orb orb-a" />
            <div className="contact-orb orb-b" />

            <div className="eyebrow">
              <span className="eyebrow-line" />
              CONTACT
            </div>

            <h2>Let's talk about the work that needs doing.</h2>

            <p>
              Open to opportunities across technical support, QA, product operations,
              business operations, and programme delivery. I'd love to hear what
              you're building and where I could contribute.
            </p>

            <div className="contact-actions">
              <a
                className="button button-primary"
                href="https://calendly.com/peninaagure-rp9y/30min"
                target="_blank"
                rel="noreferrer"
              >
                Book a 30-min intro call <ArrowUpRight size={16} />
              </a>

              <a
                className="button button-outline"
                href="mailto:peninaagure@gmail.com"
              >
                peninaagure@gmail.com <Mail size={16} />
              </a>
            </div>

            <div className="contact-details">
              <a href="tel:+254705118454">+254 705 118 454</a>
              <span>Nairobi · EAT</span>
              <a
                href="https://www.linkedin.com/in/penina-agure-6b3232171/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <ArrowUpRight size={13} />
              </a>
            </div>

            <div className="contact-callout">
              <h3>Bring these to the call</h3>
              <ul>
                <li>The team, business, or product you're working on</li>
                <li>The challenges you're trying to solve or processes you want to improve</li>
                <li>The role, responsibilities, and timeline you're considering</li>
              </ul>
              <p>
                We'll have an honest conversation about the opportunity, where my
                experience fits, and how I could add value.
              </p>
            </div>

            <div className="contact-foot">
              CONTACT / COLLABORATION / OPPORTUNITIES
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="wordmark footer-mark" href="#home">
          P<span>.</span>A
        </a>

        <span>Technology. Operations. Impact.</span>

        <div className="footer-links">
          <a href="#work">Work</a>
          <a href="#recommendations">Recommendations</a>
          <a href="#contact">
            Contact <ArrowUpRight size={13} />
          </a>
        </div>

        <span className="copyright">© 2026 Penina Agure</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);