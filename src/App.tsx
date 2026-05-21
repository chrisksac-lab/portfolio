import { useState, useEffect, useRef } from 'react'
import './App.css'

// Image assets (copied during task setup)
import profileImg from './assets/architect_profile.png'
import circuitBoardImg from './assets/circuit_board.png'
import quantumFsImg from './assets/quantum_fs.png'

type Tab = 'overview' | 'stack' | 'works' | 'intel' | 'connect';
type SidebarItem = 'terminal' | 'system_logs' | 'constructs' | 'biography';

interface LogLine {
  text: string;
  type: 'info' | 'success' | 'yellow' | 'input';
}

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [activeSidebar, setActiveSidebar] = useState<SidebarItem>('biography');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [deployStatus, setDeployStatus] = useState<'idle' | 'ready' | 'deploying' | 'deployed'>('ready');
  const [showTerminal, setShowTerminal] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<LogLine[]>([]);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Form State
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCategory, setFormCategory] = useState('FULL_STACK_DEVELOPMENT');
  const [formBody, setFormBody] = useState('');
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  // Auto scroll terminal logs
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLogs]);

  // Navigate to a section (scroll or tab switch)
  const navigateTo = (tab: Tab, sectionId?: string) => {
    setActiveTab(tab);
    setIsMobileSidebarOpen(false);
    if (sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Run simulated terminal sequence
  const executeTerminalSequence = (type: 'boot' | 'deploy' | 'logs') => {
    setShowTerminal(true);
    setTerminalLogs([]);

    const bootLines: LogLine[] = [
      { text: '> ACCESS SYSTEM_ARCHITECT_PORTFOLIO', type: 'input' },
      { text: '[BOOT] Initializing terminal interface v4.0.2...', type: 'info' },
      { text: '[BOOT] Resolving Core System modules...', type: 'info' },
      { text: '[SYSTEM] Loaded JavaScript Ecosystem: React, Next.js, Electron, Node.js, NestJS', type: 'success' },
      { text: '[SYSTEM] Loaded Python Backend environment: Django REST Framework', type: 'success' },
      { text: '[SYSTEM] Connected Firebase SDK & Serverless Cloud Functions...', type: 'success' },
      { text: '[CONNECT] Real-time database sync listener: ACTIVE', type: 'info' },
      { text: '[VITE] v5.2.0 ready in 143ms', type: 'yellow' },
      { text: '[SUCCESS] Core environment initialized. Terminal session: READY.', type: 'success' }
    ];

    const deployLines: LogLine[] = [
      { text: '> npm run deploy --production', type: 'input' },
      { text: '[DEPLOY] Starting bundle compilation...', type: 'info' },
      { text: '[WEBPACK] Minifying bundle assets...', type: 'info' },
      { text: '[LINT] Running validation checks: 0 warnings, 0 errors', type: 'success' },
      { text: '[FIREBASE] Uploading assets to static hosting...', type: 'info' },
      { text: '[CLOUD] Syncing serverless Cloud Functions code...', type: 'info' },
      { text: '[DEPLOY] Activating environment variables: PRODUCTION', type: 'yellow' },
      { text: '[SUCCESS] Project successfully deployed to secure nodes.', type: 'success' },
      { text: '[SUCCESS] Live URL: https://architect.system_fs.dev', type: 'success' }
    ];

    const logsLines: LogLine[] = [
      { text: '> cat system.logs | tail -n 8', type: 'input' },
      { text: '16:04:12 [INFO] Connection initialized from remote client.', type: 'info' },
      { text: '16:04:15 [DB] Synced Realtime Firebase database cluster.', type: 'success' },
      { text: '16:04:22 [CLOUD] Execution triggered on Cloud Function: mailerNotify', type: 'yellow' },
      { text: '16:04:45 [NESTJS] GET /api/v1/constructs/quantum_fs 200 OK - 42ms', type: 'success' },
      { text: '16:05:01 [DJANGO] POST /admin/auth_token 200 OK - 88ms', type: 'success' },
      { text: '16:05:12 [ELECTRON] Native thread initialized. Electron sandbox: ENABLED', type: 'info' },
      { text: '16:05:54 [SYSTEM] System status metrics reporting: EXCELLENT (0.18s API latency)', type: 'success' }
    ];

    const lines = type === 'boot' ? bootLines : type === 'deploy' ? deployLines : logsLines;

    let index = 0;
    const interval = setInterval(() => {
      if (index < lines.length) {
        const line = lines[index];
        setTerminalLogs((prev) => [...prev, line]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 400);
  };

  const handleDeploy = () => {
    setDeployStatus('deploying');
    executeTerminalSequence('deploy');
    setTimeout(() => {
      setDeployStatus('deployed');
    }, 4500);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formBody) return;

    setFormSubmitting(true);
    // Simulate cloud function transmission
    setTimeout(() => {
      setFormSubmitting(false);
      setFormSuccess(true);
      // Reset form fields
      setFormName('');
      setFormEmail('');
      setFormBody('');
      setTimeout(() => setFormSuccess(false), 5000);
    }, 2000);
  };

  return (
    <div className="app-container scanline-container">
      {/* Sidebar Navigation */}
      <aside className={`sidebar ${isSidebarOpen ? '' : 'hidden'} ${isMobileSidebarOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <p className="sidebar-header-tag">FS_DEV_01</p>
          <p className="sidebar-header-sub">// SOFTWARE ARCHITECT</p>
        </div>

        <nav className="sidebar-menu">
          <button 
            className={`sidebar-item ${activeSidebar === 'terminal' ? 'active' : ''}`}
            onClick={() => {
              setActiveSidebar('terminal');
              executeTerminalSequence('boot');
            }}
          >
            <span className="sidebar-item-bullet"></span>
            <span style={{ marginRight: '8px' }}>&gt;_</span> TERMINAL
          </button>
          
          <button 
            className={`sidebar-item ${activeSidebar === 'system_logs' ? 'active' : ''}`}
            onClick={() => {
              setActiveSidebar('system_logs');
              executeTerminalSequence('logs');
            }}
          >
            <span className="sidebar-item-bullet"></span>
            <svg style={{ width: '12px', height: '12px', fill: 'currentColor', marginRight: '8px' }} viewBox="0 0 24 24">
              <path d="M19,3H5C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3M19,19H5V5H19V19M17,16H7V14H17V16M17,12H7V10H17V12M17,8H7V6H17V8Z" />
            </svg>
            SYSTEM_LOGS
          </button>

          <button 
            className={`sidebar-item ${activeSidebar === 'constructs' ? 'active' : ''}`}
            onClick={() => {
              setActiveSidebar('constructs');
              navigateTo('overview', 'works');
            }}
          >
            <span className="sidebar-item-bullet"></span>
            <svg style={{ width: '12px', height: '12px', fill: 'none', stroke: 'currentColor', strokeWidth: 2, marginRight: '8px' }} viewBox="0 0 24 24">
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5" />
              <line x1="12" y1="22" x2="12" y2="12" />
              <line x1="12" y1="12" x2="22" y2="8.5" />
              <line x1="12" y1="12" x2="2" y2="8.5" />
            </svg>
            CONSTRUCTS
          </button>

          <button 
            className={`sidebar-item ${activeSidebar === 'biography' ? 'active' : ''}`}
            onClick={() => {
              setActiveSidebar('biography');
              navigateTo('intel');
            }}
          >
            <span className="sidebar-item-bullet"></span>
            <svg style={{ width: '12px', height: '12px', fill: 'currentColor', marginRight: '8px' }} viewBox="0 0 24 24">
              <path d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" />
            </svg>
            BIOGRAPHY
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="deploy-widget">
            <div className="deploy-status-row">
              <span className="deploy-status-label">STATUS</span>
              <span className="deploy-status-badge">
                <span className="deploy-status-dot"></span>
                {deployStatus === 'idle' && 'READY'}
                {deployStatus === 'ready' && 'READY'}
                {deployStatus === 'deploying' && 'DEPLOYING...'}
                {deployStatus === 'deployed' && 'LIVE'}
              </span>
            </div>
            <button 
              className="deploy-button"
              onClick={handleDeploy}
              disabled={deployStatus === 'deploying'}
            >
              DEPLOY_PROJECT
            </button>
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-logo-group">
            <button 
              className="sidebar-toggle-btn"
              onClick={() => {
                setIsSidebarOpen(!isSidebarOpen);
                setIsMobileSidebarOpen(!isMobileSidebarOpen);
              }}
            >
              {isSidebarOpen ? '<< HIDE' : 'MENU >>'}
            </button>
            <a href="#" className="header-logo" onClick={() => navigateTo('overview')}>
              ARCHITECT_FS
            </a>
          </div>

          <div className="header-nav">
            <button 
              className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => navigateTo('overview')}
            >
              OVERVIEW
            </button>
            <button 
              className="nav-link"
              onClick={() => navigateTo('overview', 'stack')}
            >
              STACK
            </button>
            <button 
              className="nav-link"
              onClick={() => navigateTo('overview', 'works')}
            >
              WORKS
            </button>
            <button 
              className={`nav-link ${activeTab === 'intel' ? 'active' : ''}`}
              onClick={() => navigateTo('intel')}
            >
              INTEL
            </button>
            <button 
              className={`connect-btn ${activeTab === 'connect' ? 'active' : ''}`}
              onClick={() => navigateTo('connect')}
            >
              CONNECT
            </button>
          </div>
        </header>

        {/* Content Render based on Active Tab */}
        {activeTab === 'overview' && (
          <>
            {/* Hero Section */}
            <section id="hero" className="page-section hero-grid">
              <div>
                <p className="hero-subtitle">| SYSTEM PORTFOLIO_2026</p>
                <h1 className="hero-title">
                  SYSTEM 
                  <span>ARCHITECT</span>
                </h1>
                <p className="hero-description">
                  Architecting high-performance digital ecosystems through 3 years of 
                  engineering mastery across React, Next.js, Electron, NestJS, and Python Django. 
                  Precision-engineered client applications backed by serverless cloud solutions.
                </p>
              </div>

              <div>
                <div className="action-card cyan-glow-border">
                  <p className="action-card-tag">INITIAL ACTION</p>
                  <h3 className="action-card-title">Initialize New Construct</h3>
                  <p className="action-card-desc">
                    View active repository logs and execute client build models directly inside the interface.
                  </p>
                  <button 
                    className="boot-sequence-btn"
                    onClick={() => executeTerminalSequence('boot')}
                  >
                    EXECUTE_BOOT_SEQUENCE
                  </button>
                </div>
              </div>
            </section>

            {/* Technical Stack Section */}
            <section id="stack" className="page-section stack-section">
              <div className="section-header-row">
                <h2 className="section-title">TECHNICAL_STACK</h2>
                <span className="section-meta">BUILD_LOG.04 // COMPONENT_ARCHITECTURE</span>
              </div>

              <div className="stack-grid">
                {/* JS Engineering Card */}
                <div className="stack-card">
                  <div className="stack-card-icon-row">
                    <svg className="stack-card-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" />
                    </svg>
                    <span className="section-meta">[JS]</span>
                  </div>
                  <div>
                    <h4 className="stack-card-title">JAVASCRIPT_ENGINEERING</h4>
                    <p className="stack-card-desc">
                      Expertise in React, Electron, and Next.js. Focus on reactive state management, offline-first architectures, and low-latency client-device processing.
                    </p>
                  </div>
                  <div className="stack-card-tags">
                    <span className="tag-pill">REACT</span>
                    <span className="tag-pill">NEXT.JS</span>
                    <span className="tag-pill">ELECTRON</span>
                  </div>
                </div>

                {/* Backend Orchestration Card */}
                <div className="stack-card">
                  <div className="stack-card-icon-row">
                    <svg className="stack-card-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.53c-.26-.81-1-1.4-1.9-1.4h-1v-3c0-.55-.45-1-1-1h-6v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                    </svg>
                    <span className="section-meta">[API]</span>
                  </div>
                  <div>
                    <h4 className="stack-card-title">BACKEND_ORCHESTRATION</h4>
                    <p className="stack-card-desc">
                      Django & NestJS backend systems. Building microservice routing layers, robust security filters, custom ORM integrations, and reliable database schema models.
                    </p>
                  </div>
                  <div className="stack-card-tags">
                    <span className="tag-pill">NESTJS</span>
                    <span className="tag-pill">NODE.JS</span>
                    <span className="tag-pill">DJANGO</span>
                  </div>
                </div>

                {/* Cloud & Firebase Card */}
                <div className="stack-card">
                  <div className="stack-card-icon-row">
                    <svg className="stack-card-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                    </svg>
                    <span className="section-meta">[INFRA]</span>
                  </div>
                  <div>
                    <h4 className="stack-card-title">SERVERLESS_CLOUD</h4>
                    <p className="stack-card-desc">
                      Deployment of database systems and background workers via Firebase and serverless Cloud Functions. Secure auth configurations, data sync listeners, and optimized queries.
                    </p>
                  </div>
                  <div className="stack-card-tags">
                    <span className="tag-pill">FIREBASE</span>
                    <span className="tag-pill">CLOUD_FUNCTIONS</span>
                    <span className="tag-pill">NOSQL</span>
                  </div>
                </div>

                {/* System Optimization Row */}
                <div className="stack-card optimization">
                  <div className="optimization-content">
                    <h4 className="stack-card-title">SYSTEM_OPTIMIZATION</h4>
                    <p className="stack-card-desc" style={{ margin: 0 }}>
                      Refining client bundles, database indexes, and serverless response pipelines to maintain exceptional speed and design perfection.
                    </p>
                  </div>
                  <div 
                    className="optimization-graphic" 
                    style={{ backgroundImage: `url(${circuitBoardImg})` }}
                  ></div>
                </div>

                {/* Years Experience Box */}
                <div className="stack-card experience-card">
                  <span className="exp-label">YEARS_EXP</span>
                  <h3 className="exp-number">03</h3>
                  <span className="exp-sub">PROFESSIONAL_JOURNEY</span>
                </div>
              </div>
            </section>

            {/* Selected Works Section */}
            <section id="works" className="page-section works-section">
              <div className="section-header-row">
                <h2 className="section-title">SELECTED_WORKS</h2>
                <span className="section-meta">PROJECT_01 // [01-A]</span>
              </div>

              <div className="work-display">
                <div className="work-image-container">
                  <img src={quantumFsImg} alt="Quantum FS Monitors" className="work-image" />
                </div>
                <div className="work-content">
                  <p className="work-tag">PROJECT_01 // [01-A]</p>
                  <h3 className="work-title">QUANTUM_FS</h3>
                  <p className="work-headline">
                    The fusion of desktop system integration and real-time database synchronizations.
                  </p>
                  <p className="work-desc">
                    A secure desktop client built using Electron and React for complex logistics monitoring. 
                    Backend orchestration utilizes NestJS microservices and Firebase Realtime Database with 
                    serverless Cloud Functions handling automated geographic notifications and background updates.
                  </p>
                  <a 
                    href="#connect" 
                    className="work-link"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('connect');
                    }}
                  >
                    VIEW_CONSTRUCT 
                    <svg style={{ width: '12px', height: '12px', fill: 'currentColor' }} viewBox="0 0 24 24">
                      <path d="M5,17.59L15.59,7H9V5H19V15H17V8.41L6.41,19L5,17.59Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === 'intel' && (
          <div className="page-section">
            {/* Philosophy Section */}
            <section className="phil-section">
              <div>
                <p className="phil-meta">01 // PHILOSOPHY</p>
                <h2 className="phil-title">CODE IS STRUCTURE.</h2>
                <blockquote className="phil-quote">
                  "The distinction between an engineer and an architect lies in the <em>intent of the void</em>. 
                  I don't just fill screens; I design the systems that sustain the silence between data."
                </blockquote>
              </div>
              <div>
                <div className="profile-card">
                  <p className="profile-tag">ARCHITECT PROFILE</p>
                  <div className="profile-img-container">
                    <img src={profileImg} alt="Architect profile" className="profile-img" />
                  </div>
                  <p className="profile-caption">
                    Three years of translating abstract human needs into rigid machine instructions.
                  </p>
                </div>
              </div>
            </section>

            {/* System Log Timeline Section */}
            <section className="timeline-section">
              <div className="section-header-row">
                <h2 className="section-title">02 // SYSTEM_LOG_TIMELINE</h2>
                <span className="section-meta">BUILD_TIMELINE // HISTORY</span>
              </div>

              <div className="timeline-container">
                {/* Timeline Item 1 */}
                <div className="timeline-item">
                  <div className="timeline-dot">
                    <span className="timeline-dot-number">01</span>
                  </div>
                  <div className="timeline-grid">
                    <div className="timeline-card">
                      <div className="timeline-card-header">
                        <h4 className="timeline-card-title">THE SUBSTRATE</h4>
                      </div>
                      <p className="timeline-card-desc">
                        Mastering core fundamentals of engineering. From static UI representations to interactive desktop environments, specializing in React components and Firebase database integrations.
                      </p>
                      <div className="stack-card-tags">
                        <span className="tag-pill">REACT</span>
                        <span className="tag-pill">FIREBASE</span>
                        <span className="tag-pill">VANILLA_JS</span>
                      </div>
                    </div>
                    <div className="timeline-stage-title">INITIAL_BUILD</div>
                  </div>
                </div>

                {/* Timeline Item 2 */}
                <div className="timeline-item">
                  <div className="timeline-dot">
                    <span className="timeline-dot-number">02</span>
                  </div>
                  <div className="timeline-grid">
                    <div className="timeline-card">
                      <div className="timeline-card-header">
                        <h4 className="timeline-card-title">STRUCTURAL INTEGRATION</h4>
                      </div>
                      <p className="timeline-card-desc">
                        Expanding full-stack scope. Architectural transition to microservices. Combining Django servers with React/NextJS frontends, creating automated Cloud Functions to orchestrate notification relays.
                      </p>
                      <div className="stack-card-tags">
                        <span className="tag-pill">NEXT.JS</span>
                        <span className="tag-pill">DJANGO</span>
                        <span className="tag-pill">CLOUD_FUNCTIONS</span>
                      </div>
                    </div>
                    <div className="timeline-stage-title">SCALING_UP</div>
                  </div>
                </div>

                {/* Timeline Item 3 */}
                <div className="timeline-item">
                  <div className="timeline-dot active">
                    <span className="timeline-dot-number">03</span>
                  </div>
                  <div className="timeline-grid">
                    <div className="timeline-card cyan-glow-border">
                      <div className="timeline-card-header">
                        <h4 className="timeline-card-title" style={{ color: 'var(--accent-cyan)' }}>SYSTEMS_ARCHITECT</h4>
                      </div>
                      <p className="timeline-card-desc">
                        Developing enterprise-scale desktop applications (Electron) integrated with highly modular backends (NestJS). Focused on security validation layers, clean dependency injections, and ultra-low response latency.
                      </p>
                      <div className="stack-card-tags">
                        <span className="tag-pill">ELECTRON</span>
                        <span className="tag-pill">NESTJS</span>
                        <span className="tag-pill">ENTERPRISE_SYS</span>
                      </div>
                    </div>
                    <div className="timeline-stage-title" style={{ opacity: 0.5, color: 'var(--accent-cyan)' }}>SYSTEM_STABLE</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Statistics Grid */}
            <section className="stats-section">
              <div className="stats-grid">
                {/* Core Stack blueprint */}
                <div className="stat-card blueprint">
                  <span className="blueprint-tag">CORE_STACK</span>
                  <h4 className="blueprint-title">THE BLUEPRINT OF CREATION.</h4>
                  <div className="stack-card-tags" style={{ marginTop: 'auto' }}>
                    <span className="tag-pill">REACT / NEXT.JS</span>
                    <span className="tag-pill">ELECTRON</span>
                    <span className="tag-pill">NESTJS / DJANGO</span>
                    <span className="tag-pill">FIREBASE</span>
                  </div>
                </div>

                {/* Stat 1 */}
                <div className="stat-card yellow-glow-border">
                  <span className="stat-number yellow">1.2M+</span>
                  <span className="stat-label">Lines of code deployed</span>
                </div>

                {/* Stat 2 */}
                <div className="stat-card cyan-glow-border">
                  <span className="stat-number cyan">0.18s</span>
                  <span className="stat-label">Average API Latency</span>
                </div>
              </div>
            </section>

            {/* Cognitive Architecture Row */}
            <section className="cognitive-card">
              <div className="cognitive-content">
                <div className="cognitive-icon">
                  <svg style={{ width: '28px', height: '28px', fill: 'currentColor' }} viewBox="0 0 24 24">
                    <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.07 19.57 10.47 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm1-8h-2v3h2v-3zm0 4h-2v2h2v-2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="cognitive-title">COGNITIVE_ARCHITECTURE</h4>
                  <p className="cognitive-desc">Solving complex structural problems through clean OOP design patterns, algorithmic optimizations, and functional architecture.</p>
                </div>
              </div>
              <button className="methodology-btn" onClick={() => executeTerminalSequence('logs')}>
                VIEW_METHODOLOGY
              </button>
            </section>
          </div>
        )}

        {activeTab === 'connect' && (
          <div className="page-section">
            <div className="connect-container">
              {/* Left Column Image */}
              <div className="connect-side-card">
                <div className="chip-img-container">
                  <img src={circuitBoardImg} alt="Cyber chip" className="chip-img" />
                </div>
                <div className="location-group">
                  <p className="location-tag">LOCATION_ID</p>
                  <p className="location-value">REMOTE // ASYNC</p>
                </div>
              </div>

              {/* Contact Form */}
              <div className="connect-form-card">
                <div className="section-header-row" style={{ marginBottom: '32px' }}>
                  <h2 className="section-title" style={{ fontSize: '32px' }}>INITIALIZE CONNECTION</h2>
                  <span className="section-meta" style={{ color: 'var(--accent-cyan)' }}>
                    Status: {formSubmitting ? 'Transmitting...' : 'Awaiting input_'}
                  </span>
                </div>

                {formSuccess ? (
                  <div style={{ padding: '24px', border: '1px solid var(--accent-cyan)', background: 'rgba(0, 240, 255, 0.02)', borderRadius: '4px' }}>
                    <p className="sidebar-header-tag" style={{ color: 'var(--accent-cyan)', fontSize: '14px', marginBottom: '8px' }}>[TRANSMISSION RECEIVED]</p>
                    <p style={{ fontSize: '13px', color: '#fff', margin: 0, fontFamily: 'var(--mono)' }}>
                      Packet successfully encrypted and written to active client mailbox nodes. Architect will reply shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit}>
                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">SUBJECT_NAME</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          placeholder="ENTER IDENTIFIER" 
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">RETURN_ADDRESS</label>
                        <input 
                          type="email" 
                          className="form-input" 
                          placeholder="EMAIL@DOMAIN.COM" 
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="form-group full-width">
                        <label className="form-label">INTENT_CATEGORY</label>
                        <select 
                          className="form-select"
                          value={formCategory}
                          onChange={(e) => setFormCategory(e.target.value)}
                        >
                          <option value="FULL_STACK_DEVELOPMENT">FULL_STACK_DEVELOPMENT</option>
                          <option value="DESKTOP_INTEGRATION">DESKTOP_INTEGRATION (ELECTRON)</option>
                          <option value="BACKEND_ORCHESTRATION">BACKEND_ORCHESTRATION (NESTJS/DJANGO)</option>
                          <option value="CLOUD_SERVICES">CLOUD_SERVICES (FIREBASE/FUNCTIONS)</option>
                        </select>
                      </div>
                      <div className="form-group full-width">
                        <label className="form-label">TRANSMISSION_BODY</label>
                        <textarea 
                          className="form-textarea" 
                          placeholder="DESCRIBE THE SCOPE OF THE CONSTRUCT..." 
                          value={formBody}
                          onChange={(e) => setFormBody(e.target.value)}
                          required
                        ></textarea>
                      </div>
                    </div>

                    <p className="form-disclaimer">
                      BY INITIALIZING, YOU ACKNOWLEDGE THAT ALL DATA PACKETS ARE ENCRYPTED AND LOGGED WITHIN THE SYSTEM REPOSITORY.
                    </p>

                    <button 
                      type="submit" 
                      className="submit-btn"
                      disabled={formSubmitting}
                    >
                      {formSubmitting ? 'SENDING TRANSMISSION...' : 'SEND_TRANSMISSION'}
                    </button>
                  </form>
                )}

                {/* Direct Channels */}
                <div className="channels-row">
                  <p className="channels-title">DIRECT CHANNELS</p>
                  <div className="channels-list">
                    <a href="mailto:architect@system_fs.dev" className="channel-item">
                      <span className="channel-icon">@</span>
                      <span>ARCHITECT@SYSTEM_FS.DEV</span>
                    </a>
                    <a href="#" className="channel-item" onClick={(e) => { e.preventDefault(); executeTerminalSequence('boot'); }}>
                      <span className="channel-icon">&gt;_</span>
                      <span>SSH USER@SYSTEM_FS.DEV</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="footer">
          <div className="footer-logo">ARCHITECT_FS</div>
          <div className="footer-copy">© 2026 SYSTEM_ARCHITECT. ALL RIGHTS RESERVED.</div>
          <div className="footer-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-link">GITHUB</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-link">LINKEDIN</a>
            <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); navigateTo('intel'); }}>DOCS</a>
          </div>
          <div className="footer-version">
            <svg style={{ width: '12px', height: '12px', fill: 'currentColor' }} viewBox="0 0 24 24">
              <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z" />
            </svg>
            V4.0.2_STABLE
          </div>
        </footer>
      </main>

      {/* Terminal Boot Simulation Overlay */}
      {showTerminal && (
        <div className="terminal-overlay" onClick={() => setShowTerminal(false)}>
          <div className="terminal-box" onClick={(e) => e.stopPropagation()}>
            <div className="terminal-header-bar">
              <span className="terminal-header-title">SYSTEM_CONSOLE // STREAMING_LOGS</span>
              <div className="terminal-header-actions">
                <div className="terminal-dot-btn red" onClick={() => setShowTerminal(false)}></div>
                <div className="terminal-dot-btn yellow"></div>
                <div className="terminal-dot-btn green"></div>
              </div>
            </div>
            <div className="terminal-console">
              {terminalLogs.map((log, index) => (
                <pre key={index} className={`terminal-line ${log.type}`}>
                  {log.text}
                </pre>
              ))}
              <div ref={terminalEndRef} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
