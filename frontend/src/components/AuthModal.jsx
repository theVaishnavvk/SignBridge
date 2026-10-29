import React, { useState } from 'react';
import { X, ShieldCheck, UserCheck, Briefcase, Sparkles, Key } from 'lucide-react';
import { authService } from '../services/api';

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [tab, setTab] = useState('login'); // 'login' or 'register'
  const [role, setRole] = useState('candidate');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [skills, setSkills] = useState('ISL, Python, Machine Learning');
  const [preferredMode, setPreferredMode] = useState('ISL');
  const [organization, setOrganization] = useState('TechCorp Inclusivity Labs');
  const [designation, setDesignation] = useState('Technical Hiring Lead');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!isOpen) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (tab === 'login') {
        const data = await authService.login(email, password);
        onAuthSuccess(data);
        onClose();
      } else {
        const payload = {
          name,
          email,
          password,
          role,
          ...(role === 'candidate' ? { skills, preferred_mode: preferredMode } : {}),
          ...(role === 'interviewer' ? { organization, designation } : {})
        };
        await authService.register(payload);
        // Automatically login after successful registration
        const loginData = await authService.login(email, password);
        onAuthSuccess(loginData);
        onClose();
      }
    } catch (err) {
      setError(err.message || 'Authentication error');
    } finally {
      setLoading(false);
    }
  }

  function handleDemoLogin(demoRole) {
    if (demoRole === 'candidate') {
      setEmail('candidate@example.com');
      setPassword('CandidateDemoPass!123');
    } else {
      setEmail('interviewer@techcorp.com');
      setPassword('InterviewerDemoPass!123');
    }
    setTab('login');
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative space-y-5">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Title */}
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            {tab === 'login' ? 'Sign In to SignBridge' : 'Create an Account'}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {tab === 'login' ? 'Access your accessible interview workspace' : 'Choose candidate or interviewer profile'}
          </p>
        </div>

        {/* Quick Demo Login Pill Buttons */}
        <div className="bg-indigo-950/40 border border-indigo-900/60 rounded-xl p-3 space-y-2">
          <div className="flex items-center space-x-1.5 text-xs text-indigo-300 font-semibold">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            <span>One-Click Demo Fill:</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => handleDemoLogin('candidate')}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-left font-medium transition-colors"
            >
              Candidate (DHH)
            </button>
            <button
              type="button"
              onClick={() => handleDemoLogin('interviewer')}
              className="px-2.5 py-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30 text-left font-medium transition-colors"
            >
              Interviewer
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-800">
          <button
            type="button"
            onClick={() => { setTab('login'); setError(null); }}
            className={`flex-1 py-2 text-xs font-semibold border-b-2 transition-colors ${
              tab === 'login' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setTab('register'); setError(null); }}
            className={`flex-1 py-2 text-xs font-semibold border-b-2 transition-colors ${
              tab === 'register' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Register
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {tab === 'register' && (
            <>
              {/* Role selection */}
              <div>
                <label className="block text-slate-400 font-medium mb-1.5">Select Role</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole('candidate')}
                    className={`py-2 px-3 rounded-lg border text-center font-medium transition-colors ${
                      role === 'candidate'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                        : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:border-slate-600'
                    }`}
                  >
                    Candidate (DHH)
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('interviewer')}
                    className={`py-2 px-3 rounded-lg border text-center font-medium transition-colors ${
                      role === 'interviewer'
                        ? 'bg-purple-500/20 text-purple-300 border-purple-500/50'
                        : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:border-slate-600'
                    }`}
                  >
                    Interviewer
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {role === 'candidate' && (
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Preferred Mode</label>
                  <select
                    value={preferredMode}
                    onChange={(e) => setPreferredMode(e.target.value)}
                    className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="ISL">Indian Sign Language (ISL)</option>
                    <option value="Text">Text Chat</option>
                    <option value="Both">Both ISL & Text</option>
                  </select>
                </div>
              )}

              {role === 'interviewer' && (
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Organization</label>
                  <input
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. Google India"
                    className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              )}
            </>
          )}

          <div>
            <label className="block text-slate-400 font-medium mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-slate-400 font-medium mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 rounded-lg shadow-md shadow-indigo-600/30 transition-colors disabled:opacity-50"
          >
            {loading ? 'Processing...' : tab === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
