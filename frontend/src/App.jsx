import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import CandidateDashboard from './components/CandidateDashboard';
import InterviewerDashboard from './components/InterviewerDashboard';
import InterviewRoom from './components/InterviewRoom';
import TranscriptView from './components/TranscriptView';
import { authService } from './services/api';
import { 
  CheckCircle2, Server, Database, Video, BrainCircuit, Activity, 
  Layers, TableProperties, Users, FileText, Sparkles, Terminal,
  ShieldCheck, Calendar, ArrowRight, UserCheck
} from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('landing'); // 'landing', 'dashboard', 'interview_room', 'transcript'
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [backendOnline, setBackendOnline] = useState(false);
  const [signClasses, setSignClasses] = useState([]);

  useEffect(() => {
    // 1. Check backend health
    fetch('/api/health')
      .then(res => res.json())
      .then(() => setBackendOnline(true))
      .catch(() => setBackendOnline(false));

    // 2. Fetch vocabulary classes
    fetch('/api/sign-classes')
      .then(res => res.json())
      .then(data => setSignClasses(data))
      .catch(() => {});

    // 3. Check existing user session
    authService.getMe()
      .then(user => {
        setCurrentUser(user);
        setCurrentView('dashboard');
      })
      .catch(() => {
        setCurrentUser(null);
      });
  }, []);

  function handleAuthSuccess(loginData) {
    authService.getMe()
      .then(user => {
        setCurrentUser(user);
        setCurrentView('dashboard');
      })
      .catch(() => {
        setCurrentUser({ id: loginData.user_id, name: loginData.name, role: loginData.role });
        setCurrentView('dashboard');
      });
  }

  function handleLogout() {
    authService.logout();
    setCurrentUser(null);
    setCurrentView('landing');
    setSelectedInterview(null);
  }

  function handleJoinRoom(interview) {
    setSelectedInterview(interview);
    setCurrentView('interview_room');
  }

  function handleViewTranscript(interview) {
    setSelectedInterview(interview);
    setCurrentView('transcript');
  }

  const phases = [
    { id: 1, name: 'Environment Setup', status: 'Completed', desc: 'Python, Node, PostgreSQL, Git, Vite + React and FastAPI initialized' },
    { id: 2, name: 'Database Schema', status: 'Completed', desc: 'PostgreSQL schema with 12 MVP tables, relationships & seed data verified' },
    { id: 3, name: 'Backend Core', status: 'Completed', desc: 'Auth (JWT), users, interviews, and transcript CRUD endpoints' },
    { id: 4, name: 'Frontend Core', status: 'Completed', desc: 'Candidate & interviewer role-based dashboards, login & room UI' },
    { id: 5, name: 'Full Integration', status: 'Next Phase', desc: 'End-to-end interview scheduling and persistent flow' },
    { id: 6, name: 'WebRTC Video', status: 'Upcoming', desc: '1:1 bidirectional real-time video stream' },
    { id: 7, name: 'AI Sign Translation', status: 'Upcoming', desc: 'MediaPipe landmark extraction & ISL classifier' },
    { id: 8, name: 'Bidirectional Audio/Text', status: 'Upcoming', desc: 'Whisper STT captions + candidate ISL to TTS' },
    { id: 9, name: 'Continuous ISL', status: 'Future', desc: 'Transformer-based continuous sign recognition' },
    { id: 10, name: 'Testing & Deployment', status: 'Future', desc: 'Evaluation, user testing, production hardening' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar
        user={currentUser}
        onLogout={handleLogout}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        currentView={currentView}
        onViewChange={(view) => setCurrentView(view)}
        backendOnline={backendOnline}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto p-6 md:p-8">
        {/* VIEW 1: Candidate Dashboard */}
        {currentView === 'dashboard' && currentUser?.role === 'candidate' && (
          <CandidateDashboard
            user={currentUser}
            onJoinRoom={handleJoinRoom}
            onViewTranscript={handleViewTranscript}
          />
        )}

        {/* VIEW 2: Interviewer Dashboard */}
        {currentView === 'dashboard' && currentUser?.role === 'interviewer' && (
          <InterviewerDashboard
            user={currentUser}
            onJoinRoom={handleJoinRoom}
            onViewTranscript={handleViewTranscript}
          />
        )}

        {/* VIEW 3: Live Interview Room */}
        {currentView === 'interview_room' && selectedInterview && (
          <InterviewRoom
            interview={selectedInterview}
            user={currentUser || { name: 'Guest Candidate', role: 'candidate' }}
            onLeaveRoom={() => setCurrentView('dashboard')}
          />
        )}

        {/* VIEW 4: Transcript View */}
        {currentView === 'transcript' && selectedInterview && (
          <TranscriptView
            interview={selectedInterview}
            onBack={() => setCurrentView('dashboard')}
          />
        )}

        {/* VIEW 5: Landing / Public Overview */}
        {(currentView === 'landing' || (!currentUser && currentView === 'dashboard')) && (
          <div className="space-y-8">
            {/* Hero Banner */}
            <div className="rounded-2xl bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-900 border border-indigo-900/40 p-8 shadow-xl">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center space-x-2 text-indigo-400 text-xs font-semibold tracking-wide uppercase">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>Phase 1, 2, 3 & 4 Completed</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  SignBridge — AI-Powered Interview Platform for DHH Individuals
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Removing communication barriers between Deaf/Hard-of-Hearing candidates and hearing interviewers. Experience real-time Indian Sign Language recognition, live speech captions, and dual-video accessible interview rooms.
                </p>

                {/* Call to action buttons */}
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 transition-colors"
                  >
                    <span>Launch Interactive Demo</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Quick Metrics */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Role Dashboards</p>
                    <p className="text-sm font-semibold text-slate-200">Candidate & Interviewer</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <Video className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Interview Room</p>
                    <p className="text-sm font-semibold text-slate-200">Dual-Video + Captions</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Transcripts</p>
                    <p className="text-sm font-semibold text-slate-200">With Confidence %</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">ISL Vocabulary</p>
                    <p className="text-sm font-semibold text-slate-200">{signClasses.length} Seeded Signs</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Phased Roadmap Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                  <BrainCircuit className="h-5 w-5 text-indigo-400" />
                  <span>PRD Implementation Order</span>
                </h3>
                <span className="text-xs text-slate-400">Exit Criteria Definition of Done</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {phases.map((phase) => (
                  <div
                    key={phase.id}
                    className={`p-4 rounded-xl border transition-all ${
                      phase.id <= 4
                        ? 'bg-emerald-950/20 border-emerald-500/30 shadow-md'
                        : phase.id === 5
                        ? 'bg-indigo-950/30 border-indigo-500/40 shadow-md'
                        : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          phase.id <= 4 
                            ? 'bg-emerald-500/20 text-emerald-400' 
                            : phase.id === 5 
                            ? 'bg-indigo-500/20 text-indigo-400' 
                            : 'bg-slate-800 text-slate-400'
                        }`}>
                          Phase {phase.id}
                        </span>
                        <h4 className="font-semibold text-slate-200 text-sm">{phase.name}</h4>
                      </div>
                      {phase.id <= 4 && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      )}
                      {phase.id === 5 && (
                        <span className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider">Next</span>
                      )}
                    </div>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed">{phase.desc}</p>
                    <div className="mt-3 flex items-center text-[11px] font-medium">
                      <span className={phase.id <= 4 ? 'text-emerald-400' : phase.id === 5 ? 'text-indigo-400' : 'text-slate-500'}>
                        Status: {phase.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 px-6 py-4 text-center text-xs text-slate-500">
        SignBridge Design Review — Group No. 7 · Akash VG, Keerthana Devan, Nithya Manoj, Vaishnav Kesavan · Guide: Mr. Nevin V Adatte
      </footer>
    </div>
  );
}
