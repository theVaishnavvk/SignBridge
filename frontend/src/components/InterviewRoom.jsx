import React, { useState, useEffect, useRef } from 'react';
import { 
  Video, VideoOff, Mic, MicOff, PhoneOff, MessageSquare, 
  HelpCircle, Sparkles, Send, CheckCircle2, AlertTriangle, ChevronRight, Play, Maximize2
} from 'lucide-react';
import { interviewService, transcriptService } from '../services/api';

export default function InterviewRoom({ interview, user, onLeaveRoom }) {
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [transcripts, setTranscripts] = useState([]);
  const [interviewerCaption, setInterviewerCaption] = useState('Welcome to SignBridge. Can you see and hear me clearly?');
  const [candidateTranslation, setCandidateTranslation] = useState({ text: 'Hello, I am ready.', confidence: 0.94 });
  const [showTranscripts, setShowTranscripts] = useState(true);
  const [simulatedSign, setSimulatedSign] = useState('HELLO');
  const [customSpeechText, setCustomSpeechText] = useState('');

  const localVideoRef = useRef(null);
  const streamRef = useRef(null);

  const questions = interview.interview_questions && interview.interview_questions.length > 0
    ? interview.interview_questions.map(iq => iq.question?.question_text || 'Interview Question')
    : [
        'Could you please introduce yourself and your technical background?',
        'What are your key strengths in software engineering?',
        'Do you have any questions for the panel?'
      ];

  // Initialize Camera Stream if available
  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        streamRef.current = stream;
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.warn('Webcam not directly accessible or permission denied, using fallback UI display:', err.message);
      }
    }

    startCamera();
    loadTranscripts();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [interview.id]);

  async function loadTranscripts() {
    try {
      const data = await transcriptService.getTranscripts(interview.id);
      setTranscripts(data);
    } catch (err) {
      console.error('Error loading transcripts:', err);
    }
  }

  function toggleCamera() {
    if (streamRef.current) {
      const videoTrack = streamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setCameraOn(videoTrack.enabled);
      }
    } else {
      setCameraOn(!cameraOn);
    }
  }

  function toggleMic() {
    if (streamRef.current) {
      const audioTrack = streamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setMicOn(audioTrack.enabled);
      }
    } else {
      setMicOn(!micOn);
    }
  }

  async function handleSendSpeech(textToSend) {
    const text = textToSend || customSpeechText;
    if (!text.trim()) return;

    setInterviewerCaption(text);
    setCustomSpeechText('');

    try {
      const newEntry = await transcriptService.appendTranscript(interview.id, 'interviewer', text);
      setTranscripts(prev => [...prev, newEntry]);
    } catch (err) {
      console.error('Failed to log speech caption:', err);
    }
  }

  async function handlePerformSign(signWord) {
    const vocabularyMap = {
      'HELLO': { text: 'Hello', confidence: 0.95 },
      'THANK_YOU': { text: 'Thank you very much', confidence: 0.92 },
      'YES': { text: 'Yes, that is correct', confidence: 0.97 },
      'NO': { text: 'No, not yet', confidence: 0.89 },
      'PLEASE': { text: 'Please', confidence: 0.91 },
      'GOOD_MORNING': { text: 'Good morning', confidence: 0.94 },
      'MY_NAME_IS': { text: 'My name is ' + user.name, confidence: 0.96 },
      'READY': { text: 'I am ready to proceed', confidence: 0.93 },
      'LOW_CONFIDENCE_DEMO': { text: 'Question clarification needed', confidence: 0.58 }
    };

    const result = vocabularyMap[signWord] || { text: signWord, confidence: 0.90 };
    setCandidateTranslation(result);

    try {
      const newEntry = await transcriptService.appendTranscript(interview.id, 'candidate', result.text, {
        predicted_text: result.text,
        confidence_score: result.confidence
      });
      setTranscripts(prev => [...prev, newEntry]);
    } catch (err) {
      console.error('Failed to log sign translation:', err);
    }
  }

  async function handleEndInterview() {
    if (window.confirm('Are you sure you want to end this interview session?')) {
      try {
        await interviewService.updateStatus(interview.id, 'completed');
      } catch (err) {
        console.error('Failed to mark interview as completed:', err);
      }
      onLeaveRoom();
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-5rem)] -m-6 md:-m-8 bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Top Session Bar (FR-06) */}
      <div className="bg-slate-900 border-b border-slate-800 px-6 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <span className="h-3 w-3 rounded-full bg-red-500 animate-pulse"></span>
          <div>
            <h2 className="text-sm font-bold text-white flex items-center space-x-2">
              <span>{interview.title}</span>
              <span className="text-[10px] bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full font-semibold uppercase">
                Live Session
              </span>
            </h2>
            <p className="text-[11px] text-slate-400">Meeting ID: SB-{interview.id} · Scheduled: {interview.duration_minutes} Mins</p>
          </div>
        </div>

        {/* Current Question Banner */}
        <div className="hidden lg:flex items-center space-x-3 bg-slate-800/80 border border-slate-700 px-4 py-1.5 rounded-xl max-w-xl text-xs">
          <HelpCircle className="h-4 w-4 text-indigo-400 shrink-0" />
          <div className="truncate">
            <span className="text-indigo-400 font-bold mr-1.5">Q{currentQuestionIndex + 1}:</span>
            <span className="text-slate-200">{questions[currentQuestionIndex]}</span>
          </div>
          {user.role === 'interviewer' && questions.length > 1 && (
            <button
              onClick={() => setCurrentQuestionIndex((currentQuestionIndex + 1) % questions.length)}
              className="text-[11px] bg-indigo-600/40 hover:bg-indigo-600 text-indigo-200 hover:text-white px-2 py-0.5 rounded transition-colors shrink-0"
            >
              Next Q ↗
            </button>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowTranscripts(!showTranscripts)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center space-x-1.5 transition-colors ${
              showTranscripts ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/40' : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Transcript</span>
          </button>
          <button
            onClick={handleEndInterview}
            className="bg-red-600 hover:bg-red-500 text-white font-semibold text-xs px-3.5 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 shadow-sm shadow-red-600/30"
          >
            <PhoneOff className="h-3.5 w-3.5" />
            <span>End Interview</span>
          </button>
        </div>
      </div>

      {/* Main Room Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Dual Video Panes Area (FR-06) */}
        <div className="flex-1 flex flex-col p-4 space-y-4 overflow-y-auto">
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 min-h-[350px]">
            {/* Candidate Pane (DHH Candidate) */}
            <div className="relative bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden flex flex-col justify-between shadow-2xl">
              <div className="absolute top-3 left-3 z-10 flex items-center space-x-2">
                <span className="bg-slate-950/80 backdrop-blur border border-slate-700 text-emerald-400 text-xs px-3 py-1 rounded-full font-semibold flex items-center space-x-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Candidate (DHH Signer)</span>
                </span>
                <span className="bg-indigo-950/80 backdrop-blur border border-indigo-700/80 text-indigo-300 text-[10px] px-2.5 py-1 rounded-full font-semibold">
                  Mode: ISL
                </span>
              </div>

              {/* Video Area */}
              <div className="w-full h-full min-h-[260px] flex items-center justify-center bg-slate-950 relative">
                {user.role === 'candidate' ? (
                  <video
                    ref={localVideoRef}
                    autoPlay
                    muted
                    playsInline
                    className={`w-full h-full object-cover ${!cameraOn ? 'hidden' : ''}`}
                  />
                ) : null}

                {(!cameraOn || user.role !== 'candidate') && (
                  <div className="flex flex-col items-center justify-center space-y-3 text-slate-500">
                    <div className="h-20 w-20 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 text-xl font-bold">
                      {interview.candidate_id ? 'DHH' : 'Signer'}
                    </div>
                    <p className="text-xs text-slate-400 font-medium">Candidate ISL Video Stream</p>
                  </div>
                )}
              </div>

              {/* FR-08 & FR-10: Live ISL Translation Strip with Confidence Score */}
              <div className="bg-gradient-to-t from-slate-950 via-slate-950/95 to-transparent p-4 z-10 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-indigo-400 font-semibold flex items-center space-x-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Live ISL Translation (Candidate)</span>
                  </span>
                  {/* FR-10 Confidence Flag */}
                  <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                    candidateTranslation.confidence >= 0.70
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                      : 'bg-amber-500/20 text-amber-400 border-amber-500/30 animate-pulse'
                  }`}>
                    {candidateTranslation.confidence >= 0.70 ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : (
                      <AlertTriangle className="h-3 w-3" />
                    )}
                    <span>{(candidateTranslation.confidence * 100).toFixed(0)}% Confidence</span>
                  </span>
                </div>
                <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-3 text-sm font-semibold text-white tracking-wide">
                  "{candidateTranslation.text}"
                </div>
              </div>
            </div>

            {/* Interviewer Pane */}
            <div className="relative bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden flex flex-col justify-between shadow-2xl">
              <div className="absolute top-3 left-3 z-10 flex items-center space-x-2">
                <span className="bg-slate-950/80 backdrop-blur border border-slate-700 text-purple-400 text-xs px-3 py-1 rounded-full font-semibold flex items-center space-x-1.5">
                  <span className="h-2 w-2 rounded-full bg-purple-400"></span>
                  <span>Interviewer (Recruiter)</span>
                </span>
              </div>

              {/* Video Area */}
              <div className="w-full h-full min-h-[260px] flex items-center justify-center bg-slate-950 relative">
                {user.role === 'interviewer' ? (
                  <video
                    ref={localVideoRef}
                    autoPlay
                    muted
                    playsInline
                    className={`w-full h-full object-cover ${!cameraOn ? 'hidden' : ''}`}
                  />
                ) : null}

                {(!cameraOn || user.role !== 'interviewer') && (
                  <div className="flex flex-col items-center justify-center space-y-3 text-slate-500">
                    <div className="h-20 w-20 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-purple-300 text-xl font-bold">
                      INT
                    </div>
                    <p className="text-xs text-slate-400 font-medium">Interviewer Video Stream</p>
                  </div>
                )}
              </div>

              {/* FR-07: Speech-to-Caption Strip (Visible to Candidate) */}
              <div className="bg-gradient-to-t from-slate-950 via-slate-950/95 to-transparent p-4 z-10 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-purple-400 font-semibold flex items-center space-x-1.5">
                    <Mic className="h-3.5 w-3.5" />
                    <span>Live Speech-to-Text Captions (Interviewer)</span>
                  </span>
                  <span className="text-[10px] text-slate-400 uppercase font-mono">Whisper STT Active</span>
                </div>
                <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-3 text-sm font-medium text-slate-100">
                  {interviewerCaption}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Simulation & Test Control Bar (Preparing for Phase 6, 7 & 8) */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            {/* Camera & Mic Hardware Controls (FR-06) */}
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleMic}
                className={`p-2.5 rounded-lg border font-medium flex items-center space-x-2 transition-colors ${
                  micOn ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-red-500/20 border-red-500/40 text-red-400'
                }`}
              >
                {micOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
                <span className="text-[11px]">{micOn ? 'Mute' : 'Unmuted'}</span>
              </button>

              <button
                onClick={toggleCamera}
                className={`p-2.5 rounded-lg border font-medium flex items-center space-x-2 transition-colors ${
                  cameraOn ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-red-500/20 border-red-500/40 text-red-400'
                }`}
              >
                {cameraOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
                <span className="text-[11px]">{cameraOn ? 'Cam Off' : 'Cam On'}</span>
              </button>
            </div>

            {/* Quick Testing Controls: Candidate Sign Simulation */}
            <div className="flex items-center space-x-2">
              <span className="text-slate-400 text-[11px] font-semibold flex items-center space-x-1">
                <Sparkles className="h-3 w-3 text-indigo-400" />
                <span>Simulate ISL Sign:</span>
              </span>
              <select
                value={simulatedSign}
                onChange={(e) => setSimulatedSign(e.target.value)}
                className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-200 text-xs focus:outline-none"
              >
                <option value="HELLO">HELLO (0.95)</option>
                <option value="THANK_YOU">THANK_YOU (0.92)</option>
                <option value="YES">YES (0.97)</option>
                <option value="NO">NO (0.89)</option>
                <option value="MY_NAME_IS">MY_NAME_IS (0.96)</option>
                <option value="READY">READY (0.93)</option>
                <option value="LOW_CONFIDENCE_DEMO">Low Confidence Demo (0.58)</option>
              </select>
              <button
                onClick={() => handlePerformSign(simulatedSign)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg font-semibold text-xs transition-colors"
              >
                Sign Now
              </button>
            </div>

            {/* Quick Testing Controls: Interviewer Speech Simulation */}
            <div className="flex items-center space-x-2 flex-1 sm:max-w-md">
              <input
                type="text"
                value={customSpeechText}
                onChange={(e) => setCustomSpeechText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendSpeech()}
                placeholder="Speak or type caption for candidate..."
                className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:border-purple-500"
              />
              <button
                onClick={() => handleSendSpeech()}
                className="bg-purple-600 hover:bg-purple-500 text-white px-3 py-1.5 rounded-lg font-semibold text-xs transition-colors"
              >
                Speak
              </button>
            </div>
          </div>
        </div>

        {/* Live Transcript Sidebar (FR-09 & Slide 15) */}
        {showTranscripts && (
          <div className="w-80 lg:w-96 bg-slate-900 border-l border-slate-800 flex flex-col shrink-0">
            <div className="p-3.5 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-white text-xs flex items-center space-x-2">
                <MessageSquare className="h-4 w-4 text-indigo-400" />
                <span>Live Interview Transcript (FR-09)</span>
              </h3>
              <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
                {transcripts.length} entries
              </span>
            </div>

            <div className="flex-1 p-3 space-y-3 overflow-y-auto text-xs">
              {transcripts.length === 0 ? (
                <div className="text-center text-slate-500 py-10">
                  <p>No transcript entries logged yet.</p>
                  <p className="text-[10px] text-slate-600 mt-1">Interviewer speech and candidate signs will be recorded here with timestamps.</p>
                </div>
              ) : (
                transcripts.map((entry, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border space-y-1.5 ${
                      entry.speaker === 'candidate'
                        ? 'bg-emerald-950/20 border-emerald-500/20 ml-2'
                        : 'bg-purple-950/20 border-purple-500/20 mr-2'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px]">
                      <span className={`font-bold uppercase tracking-wider ${
                        entry.speaker === 'candidate' ? 'text-emerald-400' : 'text-purple-400'
                      }`}>
                        {entry.speaker === 'candidate' ? 'Candidate (ISL)' : 'Interviewer (Speech)'}
                      </span>
                      <span className="text-slate-500 font-mono">
                        {entry.timestamp ? new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : 'Live'}
                      </span>
                    </div>

                    <p className="text-slate-200 text-xs font-medium leading-relaxed">{entry.text}</p>

                    {entry.predictions && entry.predictions.length > 0 && (
                      <div className="flex items-center space-x-1.5 pt-1 text-[10px]">
                        <span className="text-indigo-400 font-semibold">AI Confidence:</span>
                        <span className={`px-1.5 py-0.5 rounded font-mono font-bold ${
                          entry.predictions[0].confidence_score >= 0.70 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                        }`}>
                          {(entry.predictions[0].confidence_score * 100).toFixed(0)}%
                        </span>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
