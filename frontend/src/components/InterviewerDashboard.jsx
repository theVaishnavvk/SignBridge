import React, { useState, useEffect } from 'react';
import { Calendar, Plus, Clock, Video, Users, FileText, CheckCircle2, Briefcase, Trash2, X } from 'lucide-react';
import { interviewService, userService } from '../services/api';

export default function InterviewerDashboard({ user, onJoinRoom, onViewTranscript }) {
  const [interviews, setInterviews] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Interview Form State
  const [title, setTitle] = useState('');
  const [candidateId, setCandidateId] = useState('');
  const [scheduledDatetime, setScheduledDatetime] = useState('');
  const [duration, setDuration] = useState(45);
  const [questions, setQuestions] = useState([
    'Please introduce yourself and your technical background.',
    'Can you describe your experience working on web and AI applications?'
  ]);
  const [newQuestionText, setNewQuestionText] = useState('');
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      const [interviewList, candidateList] = await Promise.all([
        interviewService.listInterviews(),
        userService.getCandidates().catch(() => [])
      ]);
      setInterviews(interviewList);
      setCandidates(candidateList);
      if (candidateList.length > 0 && candidateList[0].candidate_profile) {
        setCandidateId(candidateList[0].candidate_profile.id);
      }
    } catch (err) {
      console.error('Error fetching interviewer data:', err);
    } finally {
      setLoading(false);
    }
  }

  function handleAddQuestion(e) {
    e.preventDefault();
    if (!newQuestionText.trim()) return;
    setQuestions([...questions, newQuestionText.trim()]);
    setNewQuestionText('');
  }

  function handleRemoveQuestion(index) {
    setQuestions(questions.filter((_, idx) => idx !== index));
  }

  async function handleCreateInterview(e) {
    e.preventDefault();
    if (!title || !scheduledDatetime) {
      setError('Please fill in interview title and scheduled date/time.');
      return;
    }

    try {
      setCreating(true);
      setError(null);
      await interviewService.createInterview({
        title,
        scheduled_datetime: new Date(scheduledDatetime).toISOString(),
        duration_minutes: Number(duration),
        candidate_id: candidateId ? Number(candidateId) : null,
        questions
      });

      setIsModalOpen(false);
      setTitle('');
      setScheduledDatetime('');
      loadData();
    } catch (err) {
      setError(err.message || 'Failed to schedule interview');
    } finally {
      setCreating(false);
    }
  }

  const upcomingInterviews = interviews.filter(i => i.status === 'scheduled' || i.status === 'in_progress');
  const pastInterviews = interviews.filter(i => i.status === 'completed' || i.status === 'cancelled');

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-purple-950/40 via-slate-900 to-slate-900 border border-purple-900/40 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 text-purple-400 text-xs font-semibold uppercase tracking-wider">
              <Briefcase className="h-3.5 w-3.5" />
              <span>Interviewer Portal · Recruiter & Hiring Panel</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Hiring Workspace — {user.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Conduct accessible job interviews with Indian Sign Language (ISL) live translation and real-time speech captions.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="self-start sm:self-auto inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Schedule New Interview (FR-04)</span>
          </button>
        </div>

        {/* Profile Info */}
        <div className="mt-6 pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-slate-400 block">Organization</span>
            <span className="font-semibold text-purple-400 text-sm mt-0.5 block truncate">
              {user.interviewer_profile?.organization || 'TechCorp Labs'}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block">Designation</span>
            <span className="font-semibold text-slate-200 text-sm mt-0.5 block truncate">
              {user.interviewer_profile?.designation || 'Hiring Director'}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block">Registered Email</span>
            <span className="font-semibold text-slate-200 text-sm mt-0.5 block truncate">{user.email}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Platform Role</span>
            <span className="font-semibold text-emerald-400 text-sm mt-0.5 block">Interviewer (Host)</span>
          </div>
        </div>
      </div>

      {/* Scheduled Interviews List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-purple-400" />
            <span>Scheduled Sessions</span>
          </h3>
          <span className="text-xs text-slate-400">{upcomingInterviews.length} active sessions</span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-slate-500 text-xs bg-slate-900/40 rounded-xl border border-slate-800">
            Loading interviews...
          </div>
        ) : upcomingInterviews.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs bg-slate-900/40 rounded-xl border border-slate-800 space-y-3">
            <p>No interviews scheduled at this time.</p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center space-x-2 bg-indigo-600/30 hover:bg-indigo-600/40 text-indigo-300 border border-indigo-500/30 text-xs px-3.5 py-1.5 rounded-lg transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Schedule your first candidate session</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingInterviews.map((interview) => (
              <div
                key={interview.id}
                className="bg-slate-900/60 border border-slate-800 hover:border-slate-700 rounded-xl p-5 space-y-4 transition-all shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                      {interview.status}
                    </span>
                    <h4 className="text-base font-bold text-white mt-2">{interview.title}</h4>
                  </div>
                  <div className="h-8 w-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
                    <Video className="h-4 w-4" />
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-slate-400">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-3.5 w-3.5 text-slate-500" />
                    <span>{new Date(interview.scheduled_datetime).toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-slate-500">Duration:</span>
                    <span>{interview.duration_minutes} Minutes</span>
                  </div>
                  {interview.interview_questions && interview.interview_questions.length > 0 && (
                    <div className="text-[11px] text-indigo-400/90 pt-1">
                      {interview.interview_questions.length} Questions in Session Queue
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 font-mono">Session ID: #{interview.id}</span>
                  <button
                    onClick={() => onJoinRoom(interview)}
                    className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2 rounded-lg shadow-sm shadow-indigo-600/30 transition-colors"
                  >
                    <Video className="h-3.5 w-3.5" />
                    <span>Launch Interview Room</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Completed Interviews */}
      {pastInterviews.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <FileText className="h-5 w-5 text-indigo-400" />
            <span>Interview Transcripts & History</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pastInterviews.map((interview) => (
              <div key={interview.id} className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-4 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-semibold text-slate-200">{interview.title}</h4>
                  <p className="text-slate-500 text-[11px] mt-0.5">{new Date(interview.scheduled_datetime).toLocaleDateString()} · Status: {interview.status}</p>
                </div>
                <button
                  onClick={() => onViewTranscript(interview)}
                  className="inline-flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-slate-700 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>View Transcript</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Schedule Interview Modal (FR-04 & FR-05) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-lg font-bold text-white">Schedule New Interview</h3>
                <p className="text-xs text-slate-400">Set interview parameters and define question bank (FR-04, FR-05)</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                {error}
              </div>
            )}

            <form onSubmit={handleCreateInterview} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Interview Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Senior Frontend Engineer - Technical Round"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Scheduled Date & Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={scheduledDatetime}
                    onChange={(e) => setScheduledDatetime(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Duration (Minutes)</label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    <option value={30}>30 Minutes</option>
                    <option value={45}>45 Minutes</option>
                    <option value={60}>60 Minutes</option>
                  </select>
                </div>
              </div>

              {candidates.length > 0 && (
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Select Candidate (DHH)</label>
                  <select
                    value={candidateId}
                    onChange={(e) => setCandidateId(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    {candidates.map((c) => (
                      <option key={c.id} value={c.candidate_profile?.id || c.id}>
                        {c.name} ({c.email}) — Preferred: {c.candidate_profile?.preferred_mode || 'ISL'}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* FR-05: Question Bank Manager */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <label className="block text-slate-300 font-semibold">
                  Interview Questions (FR-05)
                </label>
                <div className="space-y-1.5 max-h-36 overflow-y-auto">
                  {questions.map((q, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-slate-800/70 border border-slate-700/60">
                      <span className="text-[11px] text-slate-200">
                        <strong className="text-indigo-400 mr-2">Q{idx + 1}.</strong> {q}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveQuestion(idx)}
                        className="text-slate-500 hover:text-red-400 p-1"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex space-x-2 pt-1">
                  <input
                    type="text"
                    value={newQuestionText}
                    onChange={(e) => setNewQuestionText(e.target.value)}
                    placeholder="Add a free-text question for candidate..."
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddQuestion}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 font-medium"
                  >
                    Add Q
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors disabled:opacity-50"
                >
                  {creating ? 'Scheduling...' : 'Confirm & Schedule'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
