import { useState, useEffect } from 'react'
import { CheckCircle2, Server, Database, Video, BrainCircuit, Activity, Layers } from 'lucide-react'

function App() {
  const [backendStatus, setBackendStatus] = useState({ status: 'checking', message: 'Connecting to backend...' })

  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => {
        setBackendStatus({ status: 'online', message: data.message || 'Connected to FastAPI backend', data })
      })
      .catch(err => {
        setBackendStatus({ status: 'offline', message: 'FastAPI Backend offline or unreachable: ' + err.message })
      })
  }, [])

  const phases = [
    { id: 1, name: 'Environment Setup', status: 'Completed', current: true, desc: 'Python, Node, PostgreSQL, Git, Vite + React and FastAPI initialized' },
    { id: 2, name: 'Database Schema', status: 'Next Phase', current: false, desc: 'PostgreSQL schema with 12 MVP tables & relations' },
    { id: 3, name: 'Backend Core', status: 'Upcoming', current: false, desc: 'Auth, users, interviews, and transcript CRUD endpoints' },
    { id: 4, name: 'Frontend Core', status: 'Upcoming', current: false, desc: 'Candidate & interviewer role-based dashboard and rooms' },
    { id: 5, name: 'Full Integration', status: 'Upcoming', current: false, desc: 'End-to-end interview scheduling and flow' },
    { id: 6, name: 'WebRTC Video', status: 'Upcoming', current: false, desc: '1:1 bidirectional real-time video stream' },
    { id: 7, name: 'AI Sign Translation', status: 'Upcoming', current: false, desc: 'MediaPipe landmark extraction & ISL classifier' },
    { id: 8, name: 'Bidirectional Audio/Text', status: 'Upcoming', current: false, desc: 'Whisper STT captions + candidate ISL to TTS' },
    { id: 9, name: 'Continuous ISL', status: 'Future', current: false, desc: 'Transformer-based continuous sign recognition' },
    { id: 10, name: 'Deployment', status: 'Future', current: false, desc: 'Evaluation, user testing, production hardening' },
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
            Backend: {backendStatus.status.toUpperCase()}
          </span>
          <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-semibold">
            Phase 1 Active
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-6 md:p-8 space-y-8">
        {/* Hero Banner */}
        <div className="rounded-2xl bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-900 border border-indigo-900/40 p-8 shadow-xl">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-indigo-400 text-sm font-semibold tracking-wide uppercase">
              <Activity className="h-4 w-4" />
              <span>Phase 1 Implementation Complete</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Removing Barriers in Job Interviews Through ISL AI
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              SignBridge bridges the communication gap between Deaf/Hard-of-Hearing candidates and hearing interviewers
              by providing real-time ISL-to-English translation and live speech-to-text captions.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Server className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">FastAPI Backend</p>
                <p className="text-sm font-semibold text-slate-200">Python 3.12 + Uvicorn</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">Vite + React</p>
                <p className="text-sm font-semibold text-slate-200">React 18 + TailwindCSS</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <Database className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">Database</p>
                <p className="text-sm font-semibold text-slate-200">PostgreSQL 18</p>
              </div>
            </div>
          </div>
        </div>

        {/* Phase Roadmap */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white flex items-center space-x-2">
              <BrainCircuit className="h-5 w-5 text-indigo-400" />
              <span>Project Roadmap (PRD Build Phases)</span>
            </h3>
            <span className="text-xs text-slate-400">Target: MVP-first (Phases 1–8)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {phases.map((phase) => (
              <div
                key={phase.id}
                className={`p-4 rounded-xl border transition-all ${
                  phase.current
                    ? 'bg-indigo-950/30 border-indigo-500/40 shadow-md shadow-indigo-900/20'
                    : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      phase.id === 1 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'
                    }`}>
                      Phase {phase.id}
                    </span>
                    <h4 className="font-semibold text-slate-200 text-sm">{phase.name}</h4>
                  </div>
                  {phase.id === 1 && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  )}
                </div>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">{phase.desc}</p>
                <div className="mt-3 flex items-center text-[11px] font-medium">
                  <span className={phase.id === 1 ? 'text-emerald-400' : 'text-slate-500'}>
                    Status: {phase.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 px-6 py-4 text-center text-xs text-slate-500">
        SignBridge Design Review — Group No. 7 · Akash VG, Keerthana Devan, Nithya Manoj, Vaishnav Kesavan · Guide: Mr. Nevin V Adatte
      </footer>
    </div>
  )
}

export default App
