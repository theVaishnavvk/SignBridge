import { useState, useEffect } from 'react'
import { 
  CheckCircle2, Server, Database, Video, BrainCircuit, Activity, 
  Layers, TableProperties, Users, FileText, Sparkles, ChevronRight,
  ShieldCheck, Calendar, MessageSquare, Terminal
} from 'lucide-react'

function App() {
  const [backendStatus, setBackendStatus] = useState({ status: 'checking', message: 'Connecting to backend...' })
  const [schemaData, setSchemaData] = useState(null)
  const [signClasses, setSignClasses] = useState([])
  const [activeTab, setActiveTab] = useState('endpoints')

  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => {
        setBackendStatus({ status: 'online', message: data.service, data })
      })
      .catch(err => {
        setBackendStatus({ status: 'offline', message: 'FastAPI Backend unreachable: ' + err.message })
      })

    fetch('/api/schema')
      .then(res => res.json())
      .then(data => setSchemaData(data))
      .catch(err => console.error('Failed to load schema', err))

    fetch('/api/sign-classes')
      .then(res => res.json())
      .then(data => setSignClasses(data))
      .catch(err => console.error('Failed to load sign classes', err))
  }, [])

  const phases = [
    { id: 1, name: 'Environment Setup', status: 'Completed', desc: 'Python, Node, PostgreSQL, Git, Vite + React and FastAPI initialized' },
    { id: 2, name: 'Database Schema', status: 'Completed', desc: 'PostgreSQL schema with 12 MVP tables, relationships & seed data verified' },
    { id: 3, name: 'Backend Core', status: 'Completed', desc: 'Auth (JWT), users, interviews, and transcript CRUD endpoints' },
    { id: 4, name: 'Frontend Core', status: 'Next Phase', desc: 'Candidate & interviewer role-based dashboards, login & room UI' },
    { id: 5, name: 'Full Integration', status: 'Upcoming', desc: 'End-to-end interview scheduling and persistent flow' },
    { id: 6, name: 'WebRTC Video', status: 'Upcoming', desc: '1:1 bidirectional real-time video stream' },
    { id: 7, name: 'AI Sign Translation', status: 'Upcoming', desc: 'MediaPipe landmark extraction & ISL classifier' },
    { id: 8, name: 'Bidirectional Audio/Text', status: 'Upcoming', desc: 'Whisper STT captions + candidate ISL to TTS' },
    { id: 9, name: 'Continuous ISL', status: 'Future', desc: 'Transformer-based continuous sign recognition' },
    { id: 10, name: 'Testing & Deployment', status: 'Future', desc: 'Evaluation, user testing, production hardening' },
  ]

  const endpoints = [
    { method: 'POST', path: '/api/auth/register', tag: 'Auth', desc: 'Register candidate, interviewer, or admin with hashed password and role profile' },
    { method: 'POST', path: '/api/auth/login', tag: 'Auth', desc: 'Authenticate credentials, return signed JWT bearer token' },
    { method: 'GET', path: '/api/auth/me', tag: 'Auth', desc: 'Retrieve authenticated profile with role details' },
    { method: 'GET', path: '/api/users', tag: 'Users', desc: 'List active users, filterable by role (candidate, interviewer, admin)' },
    { method: 'PUT', path: '/api/users/{id}/candidate-profile', tag: 'Users', desc: 'Update candidate skills, phone, education, preferred mode (FR-03)' },
    { method: 'POST', path: '/api/interviews', tag: 'Interviews', desc: 'Schedule interview with candidate, date/time, and question bank (FR-04)' },
    { method: 'GET', path: '/api/interviews', tag: 'Interviews', desc: 'List scheduled/ongoing interviews for authenticated participant' },
    { method: 'PUT', path: '/api/interviews/{id}/status', tag: 'Interviews', desc: 'Transition interview state: scheduled, in_progress, completed, cancelled' },
    { method: 'POST', path: '/api/interviews/{id}/questions', tag: 'Interviews', desc: 'Interviewer adds real-time free-text question (FR-05)' },
    { method: 'POST', path: '/api/interviews/{id}/transcripts', tag: 'Transcripts', desc: 'Record speech caption or ISL translation with AI confidence score (FR-09/10)' },
    { method: 'GET', path: '/api/interviews/{id}/transcripts', tag: 'Transcripts', desc: 'Retrieve timestamped conversation transcript' },
    { method: 'GET', path: '/api/sign-classes', tag: 'AI/ISL', desc: 'List supported MVP Indian Sign Language vocabulary' },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-indigo-500/20">
            SB
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">SignBridge</h1>
            <p className="text-xs text-slate-400">AI-Powered Interview Platform for DHH Individuals</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${
            backendStatus.status === 'online' 
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
              : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
          }`}>
            <span className={`h-2 w-2 rounded-full mr-2 ${
              backendStatus.status === 'online' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
            }`}></span>
            API: {backendStatus.status.toUpperCase()}
          </span>
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold">
            Phase 3: Core APIs Complete
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-6 md:p-8 space-y-8">
        {/* Hero Banner */}
        <div className="rounded-2xl bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-900 border border-indigo-900/40 p-8 shadow-xl">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 text-indigo-400 text-xs font-semibold tracking-wide uppercase">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Phase 1, 2 & 3 Verified (Checkpointed)</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Backend Core & Relational API Layer Active
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              FastAPI authentication (JWT & Bcrypt), candidate & interviewer profile management, interview scheduling with dynamic questions, and transcript logging with AI confidence scoring are fully implemented and verified.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">Authentication</p>
                <p className="text-sm font-semibold text-slate-200">JWT + Bcrypt (3 Roles)</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">Interviews</p>
                <p className="text-sm font-semibold text-slate-200">Scheduling + Questions</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">Transcripts</p>
                <p className="text-sm font-semibold text-slate-200">ISL / STT + Confidence</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Terminal className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">Automated Tests</p>
                <p className="text-sm font-semibold text-slate-200">13 / 13 Passing</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab('endpoints')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'endpoints'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            Core API Endpoints (Phase 3)
          </button>
          <button
            onClick={() => setActiveTab('vocabulary')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'vocabulary'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            ISL Vocabulary Catalog ({signClasses.length})
          </button>
          <button
            onClick={() => setActiveTab('phases')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'phases'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            PRD Roadmap Status
          </button>
        </div>

        {/* Tab 1: Core Endpoints */}
        {activeTab === 'endpoints' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                <Terminal className="h-5 w-5 text-indigo-400" />
                <span>Implemented Phase 3 CRUD Endpoints</span>
              </h3>
              <a
                href="http://127.0.0.1:8000/docs"
                target="_blank"
                rel="noreferrer"
                className="text-xs bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1.5 rounded-lg hover:bg-indigo-500/30 transition-colors"
              >
                Open Swagger UI ↗
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {endpoints.map((ep, idx) => (
                <div key={idx} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold ${
                      ep.method === 'POST' ? 'bg-emerald-500/20 text-emerald-400' :
                      ep.method === 'PUT' ? 'bg-amber-500/20 text-amber-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {ep.method}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      {ep.tag}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-slate-200 font-semibold">{ep.path}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{ep.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: ISL Vocabulary */}
        {activeTab === 'vocabulary' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                <Sparkles className="h-5 w-5 text-indigo-400" />
                <span>Seeded ISL Sign Classes (MVP Vocabulary)</span>
              </h3>
              <span className="text-xs text-slate-400">Available via GET /api/sign-classes</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {signClasses.map((item) => (
                <div key={item.id} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-indigo-400">{item.class_name}</span>
                    <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">ID #{item.id}</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-100">"{item.english_text}"</p>
                  <p className="text-xs text-slate-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: PRD Roadmap */}
        {activeTab === 'phases' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                <BrainCircuit className="h-5 w-5 text-indigo-400" />
                <span>SignBridge Phased Roadmap</span>
              </h3>
              <span className="text-xs text-slate-400">Phases 1–3 Complete · Phase 4 Next</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {phases.map((phase) => (
                <div
                  key={phase.id}
                  className={`p-4 rounded-xl border transition-all ${
                    phase.id <= 3
                      ? 'bg-emerald-950/20 border-emerald-500/30 shadow-md'
                      : phase.id === 4
                      ? 'bg-indigo-950/30 border-indigo-500/40 shadow-md'
                      : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        phase.id <= 3 
                          ? 'bg-emerald-500/20 text-emerald-400' 
                          : phase.id === 4 
                          ? 'bg-indigo-500/20 text-indigo-400' 
                          : 'bg-slate-800 text-slate-400'
                      }`}>
                        Phase {phase.id}
                      </span>
                      <h4 className="font-semibold text-slate-200 text-sm">{phase.name}</h4>
                    </div>
                    {phase.id <= 3 && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    )}
                    {phase.id === 4 && (
                      <span className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider">Next</span>
                    )}
                  </div>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">{phase.desc}</p>
                  <div className="mt-3 flex items-center text-[11px] font-medium">
                    <span className={phase.id <= 3 ? 'text-emerald-400' : phase.id === 4 ? 'text-indigo-400' : 'text-slate-500'}>
                      Status: {phase.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 px-6 py-4 text-center text-xs text-slate-500">
        SignBridge Design Review — Group No. 7 · Akash VG, Keerthana Devan, Nithya Manoj, Vaishnav Kesavan · Guide: Mr. Nevin V Adatte
      </footer>
    </div>
  )
}

export default App
