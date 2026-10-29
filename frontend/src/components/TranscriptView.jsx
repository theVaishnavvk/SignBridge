import React, { useState, useEffect } from 'react';
import { ArrowLeft, FileText, Download, CheckCircle2, MessageSquare, Clock } from 'lucide-react';
import { transcriptService } from '../services/api';

export default function TranscriptView({ interview, onBack }) {
  const [transcripts, setTranscripts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await transcriptService.getTranscripts(interview.id);
        setTranscripts(data);
      } catch (err) {
        console.error('Error fetching transcripts:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [interview.id]);

  function handleExport() {
    const textData = transcripts.map(t => {
      const time = t.timestamp ? new Date(t.timestamp).toLocaleTimeString() : '';
      const conf = t.predictions && t.predictions[0] ? ` [Confidence: ${(t.predictions[0].confidence_score * 100).toFixed(0)}%]` : '';
      return `[${time}] ${t.speaker.toUpperCase()}: ${t.text}${conf}`;
    }).join('\n');

    const blob = new Blob([`SignBridge Interview Transcript\nTitle: ${interview.title}\nDate: ${interview.scheduled_datetime}\n\n${textData}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SignBridge_Transcript_${interview.id}.txt`;
    a.click();
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-xs text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 px-3 py-1.5 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Dashboard</span>
        </button>

        <button
          onClick={handleExport}
          disabled={transcripts.length === 0}
          className="inline-flex items-center space-x-2 text-xs bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export Transcript (.txt)</span>
        </button>
      </div>

      {/* Overview Card */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-3">
        <div className="flex items-center space-x-2 text-xs text-indigo-400 font-semibold uppercase">
          <FileText className="h-4 w-4" />
          <span>Official Interview Record · FR-09</span>
        </div>
        <h2 className="text-2xl font-bold text-white">{interview.title}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-slate-800 text-xs text-slate-300">
          <div>
            <span className="text-slate-500 block text-[11px]">Session ID</span>
            <span className="font-mono font-semibold">SB-{interview.id}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[11px]">Scheduled Date</span>
            <span>{new Date(interview.scheduled_datetime).toLocaleDateString()}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[11px]">Duration</span>
            <span>{interview.duration_minutes} Minutes</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[11px]">Total Transcripts</span>
            <span className="font-semibold text-emerald-400">{transcripts.length} Entries</span>
          </div>
        </div>
      </div>

      {/* Transcript Stream */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-300 flex items-center space-x-2">
          <MessageSquare className="h-4 w-4 text-indigo-400" />
          <span>Chronological Conversation Log</span>
        </h3>

        {loading ? (
          <div className="p-8 text-center text-slate-500 text-xs bg-slate-900/40 rounded-xl border border-slate-800">
            Loading transcript history...
          </div>
        ) : transcripts.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs bg-slate-900/40 rounded-xl border border-slate-800">
            No transcripts recorded for this interview session.
          </div>
        ) : (
          <div className="space-y-3">
            {transcripts.map((entry, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border space-y-2 ${
                  entry.speaker === 'candidate'
                    ? 'bg-emerald-950/20 border-emerald-500/20 ml-6'
                    : 'bg-purple-950/20 border-purple-500/20 mr-6'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className={`font-bold uppercase tracking-wider text-[11px] ${
                      entry.speaker === 'candidate' ? 'text-emerald-400' : 'text-purple-400'
                    }`}>
                      {entry.speaker === 'candidate' ? 'Candidate (ISL Translation)' : 'Interviewer (Speech-to-Text)'}
                    </span>
                    {entry.predictions && entry.predictions.length > 0 && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                        Confidence: {(entry.predictions[0].confidence_score * 100).toFixed(0)}%
                      </span>
                    )}
                  </div>
                  <span className="text-slate-500 text-[11px] font-mono">
                    {entry.timestamp ? new Date(entry.timestamp).toLocaleTimeString() : ''}
                  </span>
                </div>

                <p className="text-slate-100 text-sm font-medium leading-relaxed">{entry.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
