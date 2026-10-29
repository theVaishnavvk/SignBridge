import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Video, FileText, CheckCircle2, User, Sparkles, Edit3, Save } from 'lucide-react';
import { interviewService, userService } from '../services/api';

export default function CandidateDashboard({ user, onJoinRoom, onViewTranscript }) {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profile, setProfile] = useState({
    skills: user.candidate_profile?.skills || 'ISL, Web Development, Python',
    preferred_mode: user.candidate_profile?.preferred_mode || 'ISL',
    phone: user.candidate_profile?.phone || '+91 98765 43210',
    education: user.candidate_profile?.education || 'B.Tech in Computer Science'
  });
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    loadInterviews();
  }, []);

  async function loadInterviews() {
    try {
      setLoading(true);
      const data = await interviewService.listInterviews();
      setInterviews(data);
    } catch (err) {
      console.error('Error fetching candidate interviews:', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveProfile(e) {
    e.preventDefault();
    try {
      setSavingProfile(true);
      await userService.updateCandidateProfile(user.id, profile);
      setIsEditingProfile(false);
    } catch (err) {
      alert('Failed to update profile: ' + err.message);
    } finally {
      setSavingProfile(false);
    }
  }

  const upcomingInterviews = interviews.filter(i => i.status === 'scheduled' || i.status === 'in_progress');
  const pastInterviews = interviews.filter(i => i.status === 'completed' || i.status === 'cancelled');

  return (
    <div className="space-y-8">
      {/* Welcome & Profile Header */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-900/40 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Candidate Portal · Deaf / Hard-of-Hearing</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Welcome back, {user.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Your real-time interview environment is calibrated for Indian Sign Language (ISL) recognition and live captioning.
            </p>
          </div>

          <button
            onClick={() => setIsEditingProfile(!isEditingProfile)}
            className="self-start sm:self-auto inline-flex items-center space-x-2 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3.5 py-2 rounded-xl transition-colors"
          >
            <Edit3 className="h-3.5 w-3.5 text-emerald-400" />
            <span>{isEditingProfile ? 'Cancel Edit' : 'Edit Profile'}</span>
          </button>
        </div>

        {/* Profile Card / Edit Form */}
        {isEditingProfile ? (
          <form onSubmit={handleSaveProfile} className="mt-6 pt-6 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 font-medium mb-1">Preferred Communication Mode (FR-03)</label>
              <select
                value={profile.preferred_mode}
                onChange={(e) => setProfile({ ...profile, preferred_mode: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100"
              >
                <option value="ISL">Indian Sign Language (ISL)</option>
                <option value="Text">Live Text Only</option>
                <option value="Both">Both ISL & Text Captions</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-400 font-medium mb-1">Skills</label>
              <input
                type="text"
                value={profile.skills}
                onChange={(e) => setProfile({ ...profile, skills: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-medium mb-1">Education</label>
              <input
                type="text"
                value={profile.education}
                onChange={(e) => setProfile({ ...profile, education: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-medium mb-1">Phone Number</label>
              <input
                type="text"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100"
              />
            </div>

            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                disabled={savingProfile}
                className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                <Save className="h-4 w-4" />
                <span>{savingProfile ? 'Saving...' : 'Save Profile'}</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-slate-400 block">Preferred Mode</span>
              <span className="font-semibold text-emerald-400 text-sm mt-0.5 block">{profile.preferred_mode}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Technical Skills</span>
              <span className="font-semibold text-slate-200 text-sm mt-0.5 block truncate">{profile.skills}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Education</span>
              <span className="font-semibold text-slate-200 text-sm mt-0.5 block truncate">{profile.education}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Contact Phone</span>
              <span className="font-semibold text-slate-200 text-sm mt-0.5 block">{profile.phone}</span>
            </div>
          </div>
        )}
      </div>

      {/* Upcoming / Active Interviews */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-emerald-400" />
            <span>Scheduled Interviews</span>
          </h3>
          <span className="text-xs text-slate-400">{upcomingInterviews.length} upcoming</span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-slate-500 text-xs bg-slate-900/40 rounded-xl border border-slate-800">
            Loading scheduled sessions...
          </div>
        ) : upcomingInterviews.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs bg-slate-900/40 rounded-xl border border-slate-800 space-y-2">
            <p>No upcoming interviews scheduled yet.</p>
            <p className="text-slate-500 text-[11px]">Once an interviewer schedules a session with you, it will appear here with a direct join link.</p>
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
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {interview.status}
                    </span>
                    <h4 className="text-base font-bold text-white mt-2">{interview.title}</h4>
                  </div>
                  <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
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
                    <div className="text-[11px] text-slate-500 pt-1">
                      {interview.interview_questions.length} Questions prepared for this session
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 font-mono">Room SB-{interview.id}</span>
                  <button
                    onClick={() => onJoinRoom(interview)}
                    className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-4 py-2 rounded-lg shadow-sm shadow-emerald-600/30 transition-colors"
                  >
                    <Video className="h-3.5 w-3.5" />
                    <span>Enter Interview Room</span>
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
            <span>Interview History & Transcripts</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pastInterviews.map((interview) => (
              <div key={interview.id} className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-4 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-semibold text-slate-200">{interview.title}</h4>
                  <p className="text-slate-500 text-[11px] mt-0.5">{new Date(interview.scheduled_datetime).toLocaleDateString()} · Completed</p>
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
    </div>
  );
}
