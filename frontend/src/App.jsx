import { useState, useEffect } from 'react'
import { CheckCircle2, Server, Database, Video, BrainCircuit, Activity, Layers, TableProperties, Users, FileText, Sparkles, ChevronRight } from 'lucide-react'

function App() {
  const [backendStatus, setBackendStatus] = useState({ status: 'checking', message: 'Connecting to backend...' })
  const [schemaData, setSchemaData] = useState(null)
  const [selectedTable, setSelectedTable] = useState(null)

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
      .then(data => {
        setSchemaData(data)
        if (data.tables && data.tables.length > 0) {
          setSelectedTable(data.tables[0])
        }
      })
      .catch(err => {
        console.error('Failed to load schema', err)
      })
  }, [])

  const phases = [
    { id: 1, name: 'Environment Setup', status: 'Completed', current: false, desc: 'Python, Node, PostgreSQL, Git, Vite + React and FastAPI initialized' },
    { id: 2, name: 'Database Schema', status: 'Completed', current: true, desc: 'PostgreSQL schema with 12 MVP tables, relationships & seed data verified' },
    { id: 3, name: 'Backend Core', status: 'Next Phase', current: false, desc: 'Auth (JWT), users, interviews, and transcript CRUD endpoints' },
    { id: 4, name: 'Frontend Core', status: 'Upcoming', current: false, desc: 'Candidate & interviewer role-based dashboards and rooms' },
    { id: 5, name: 'Full Integration', status: 'Upcoming', current: false, desc: 'End-to-end interview scheduling and persistent flow' },
    { id: 6, name: 'WebRTC Video', status: 'Upcoming', current: false, desc: '1:1 bidirectional real-time video stream' },
    { id: 7, name: 'AI Sign Translation', status: 'Upcoming', current: false, desc: 'MediaPipe landmark extraction & ISL classifier' },
    { id: 8, name: 'Bidirectional Audio/Text', status: 'Upcoming', current: false, desc: 'Whisper STT captions + candidate ISL to TTS' },
    { id: 9, name: 'Continuous ISL', status: 'Future', current: false, desc: 'Transformer-based continuous sign recognition' },
    { id: 10, name: 'Testing & Deployment', status: 'Future', current: false, desc: 'Evaluation, user testing, production hardening' },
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
            Phase 2: Database Ready
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-6 md:p-8 space-y-8">
        {/* Hero Banner */}
        <div className="rounded-2xl bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-900 border border-indigo-900/40 p-8 shadow-xl">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 text-indigo-400 text-xs font-semibold tracking-wide uppercase">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Phase 1 & Phase 2 Verified</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              PostgreSQL Schema & MVP Data Model Deployed
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Implemented all 12 ER Diagram tables with enforced foreign-key constraints, cascading relationships, and seed datasets for Indian Sign Language (ISL) vocabulary, question banks, and role profiles.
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
                <p className="text-sm font-semibold text-slate-200">Python 3.12 + SQLAlchemy 2.0</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Database className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">PostgreSQL 18</p>
                <p className="text-sm font-semibold text-slate-200">12 Verified MVP Tables</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">ISL Vocabulary</p>
                <p className="text-sm font-semibold text-slate-200">10 Seeded Isolated Signs</p>
              </div>
            </div>
          </div>
        </div>

        {/* Phase 2 Database Schema Inspector */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white flex items-center space-x-2">
              <TableProperties className="h-5 w-5 text-indigo-400" />
              <span>ER Diagram Schema Inspector (12 MVP Tables)</span>
            </h3>
            <span className="text-xs text-slate-400">Design Review Slide 16 & PRD Section 7</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Table List Sidebar */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 divide-y divide-slate-800/60 max-h-96 overflow-y-auto">
              {schemaData?.tables?.map((table) => (
                <button
                  key={table.table_name}
                  onClick={() => setSelectedTable(table)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between text-xs transition-colors ${
                    selectedTable?.table_name === table.table_name
                      ? 'bg-indigo-600/20 text-indigo-300 font-semibold border border-indigo-500/30'
                      : 'text-slate-300 hover:bg-slate-800/60'
                  }`}
                >
                  <span className="font-mono">{table.table_name}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                    {table.column_count} cols
                  </span>
                </button>
              ))}
            </div>

            {/* Selected Table Columns */}
            <div className="md:col-span-2 bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-4">
              {selectedTable ? (
                <>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <h4 className="text-base font-bold text-white font-mono flex items-center space-x-2">
                        <span>{selectedTable.table_name}</span>
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">Schema definition and relational constraints</p>
                    </div>
                    <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                      PostgreSQL Relational
                    </span>
                  </div>

                  <div className="overflow-x-auto max-h-72 overflow-y-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                          <th className="py-2 px-3">Column</th>
                          <th className="py-2 px-3">Type</th>
                          <th className="py-2 px-3">Key / Nullable</th>
                          <th className="py-2 px-3">Foreign Key</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/50 font-mono text-[11px]">
                        {selectedTable.columns.map((col) => (
                          <tr key={col.name} className="hover:bg-slate-800/30">
                            <td className="py-2 px-3 text-slate-200 font-semibold">{col.name}</td>
                            <td className="py-2 px-3 text-indigo-400">{col.type}</td>
                            <td className="py-2 px-3">
                              {col.primary_key ? (
                                <span className="bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded text-[10px] font-sans font-bold">PK</span>
                              ) : col.nullable ? (
                                <span className="text-slate-500 font-sans">NULL</span>
                              ) : (
                                <span className="text-slate-400 font-sans">NOT NULL</span>
                              )}
                            </td>
                            <td className="py-2 px-3 text-emerald-400">
                              {col.foreign_keys.length > 0 ? col.foreign_keys.join(', ') : '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <p className="text-xs text-slate-500">Select a table to inspect columns</p>
              )}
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
                  phase.id <= 2
                    ? 'bg-emerald-950/20 border-emerald-500/30 shadow-md'
                    : phase.id === 3
                    ? 'bg-indigo-950/30 border-indigo-500/40 shadow-md'
                    : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      phase.id <= 2 
                        ? 'bg-emerald-500/20 text-emerald-400' 
                        : phase.id === 3 
                        ? 'bg-indigo-500/20 text-indigo-400' 
                        : 'bg-slate-800 text-slate-400'
                    }`}>
                      Phase {phase.id}
                    </span>
                    <h4 className="font-semibold text-slate-200 text-sm">{phase.name}</h4>
                  </div>
                  {phase.id <= 2 && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  )}
                  {phase.id === 3 && (
                    <span className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider">Next</span>
                  )}
                </div>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">{phase.desc}</p>
                <div className="mt-3 flex items-center text-[11px] font-medium">
                  <span className={phase.id <= 2 ? 'text-emerald-400' : phase.id === 3 ? 'text-indigo-400' : 'text-slate-500'}>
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
