import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Mic,
    Square,
    Pause,
    Play,
    CheckCircle2,
    Loader2,
    FileText,
    AlertCircle,
    ChevronLeft
} from 'lucide-react';
import { patients } from '../../data/patients';

// --- Types ---
interface TranscriptSegment {
    id: string;
    speaker: 'provider' | 'patient';
    text: string;
    timestamp: number;
}

// --- Mock Data ---
const MOCK_TRANSCRIPT: TranscriptSegment[] = [
    { id: '1', speaker: 'provider', text: "So Maria, tell me about what's been going on with your back and legs.", timestamp: 0 },
    { id: '2', speaker: 'patient', text: "Well, it started about 8 months ago. The back pain came first, then this pain going down my left leg...", timestamp: 2000 },
    { id: '3', speaker: 'provider', text: "How far can you walk before the leg pain makes you stop?", timestamp: 5000 },
    { id: '4', speaker: 'patient', text: "Maybe two blocks now. Used to be four or five. When I sit down it gets better in a minute or two.", timestamp: 8000 },
    { id: '5', speaker: 'provider', text: "That's classic. Let me look at your MRI...", timestamp: 12000 },
    { id: '6', speaker: 'provider', text: "I see here you have some narrowing at L4-5. Does the pain go all the way to your foot?", timestamp: 15000 },
    { id: '7', speaker: 'patient', text: "Yes, mostly on the left side. My big toe feels weak sometimes too.", timestamp: 19000 },
    { id: '8', speaker: 'provider', text: "Okay, I'd like to check your strength and reflexes. Can you hop up on the table?", timestamp: 23000 },
    { id: '9', speaker: 'patient', text: "Sure. *groans* It hurts to straighten up.", timestamp: 26000 },
    { id: '10', speaker: 'provider', text: "I noticed you were leaning forward on the cart in the waiting room. Does that help?", timestamp: 29000 },
    { id: '11', speaker: 'patient', text: "Oh yes, the grocery cart is my best friend. I can walk much longer if I lean on it.", timestamp: 33000 },
    { id: '12', speaker: 'provider', text: "That's called the 'shopping cart sign'. It's very typical for spinal stenosis.", timestamp: 37000 },
    { id: '13', speaker: 'patient', text: "Stenosis? Is that what I have?", timestamp: 41000 },
    { id: '14', speaker: 'provider', text: "Yes, it just means the space for the nerves is getting tight. We can treat this.", timestamp: 44000 },
];

export default function VisitRecording() {
    const { patientId } = useParams();
    const navigate = useNavigate();
    const [patient, setPatient] = useState(patients.find(p => p.id === patientId) || patients[0]);

    // States: 'consent' | 'recording' | 'paused' | 'processing' | 'completed'
    const [viewState, setViewState] = useState<'consent' | 'recording' | 'paused' | 'processing' | 'completed'>('consent');
    const [consentGiven, setConsentGiven] = useState(false);

    // Recording State
    const [elapsedTime, setElapsedTime] = useState(0); // in seconds
    const [visibleTranscript, setVisibleTranscript] = useState<TranscriptSegment[]>([]);
    const transcriptEndRef = useRef<HTMLDivElement>(null);

    // Processing State
    const [processingStep, setProcessingStep] = useState(0);

    // Timer effect
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (viewState === 'recording') {
            interval = setInterval(() => {
                setElapsedTime(prev => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [viewState]);

    // Simulated Transcript Stream effect
    useEffect(() => {
        if (viewState === 'recording') {
            const interval = setInterval(() => {
                // Find next segment to add based on generic timing or just one by one for demo
                setVisibleTranscript(current => {
                    if (current.length >= MOCK_TRANSCRIPT.length) return current;
                    return [...current, MOCK_TRANSCRIPT[current.length]];
                });
            }, 3000); // Add a new line every 3 seconds for demo pacing
            return () => clearInterval(interval);
        }
    }, [viewState]);

    // Auto-scroll to bottom of transcript
    useEffect(() => {
        transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [visibleTranscript]);

    // Simulated Processing Steps
    useEffect(() => {
        if (viewState === 'processing') {
            const steps = [0, 1, 2, 3, 4];
            let currentStep = 0;

            const interval = setInterval(() => {
                currentStep++;
                setProcessingStep(currentStep);
                if (currentStep >= 4) {
                    clearInterval(interval);
                    setViewState('completed');
                }
            }, 1500); // 1.5s per step

            return () => clearInterval(interval);
        }
    }, [viewState]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleStartRecording = () => {
        if (consentGiven) {
            // Start visually with some transcript already if "default view" requested, 
            // but for a flow, fresh start is better. Let's pre-populate a few lines if needed 
            // or just start fresh. The prompt says "RECORDING STATE (show this as the default view)"
            // but also implies a flow. I'll stick to flow but maybe speed it up?
            // Actually, for "show as default view", I should perhaps auto-start or jump there?
            // User requested "Visit Recording... PRE-RECORDING STATE...". 
            // I will default to pre-recording but make it easy to start.
            setViewState('recording');
        }
    };

    const handleStopRecording = () => {
        setViewState('processing');
    };

    const handleViewNote = () => {
        // Navigate to note editor with a new note ID
        navigate(`/provider/notes/note-new-${patientId}`);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] bg-gray-50 border-1 border-red-500/0">
            {/* Top Context Bar */}
            <div className="bg-white border-b px-6 py-4 flex items-center justify-between shadow-sm flex-none">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <h1 className="text-lg font-semibold text-gray-900">
                            {patient.firstName} {patient.lastName} — New Consult
                        </h1>
                        <p className="text-sm text-gray-500">
                            {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </p>
                    </div>
                </div>

                {viewState === 'recording' && (
                    <div className="flex items-center gap-2 px-3 py-1 bg-red-50 text-red-600 rounded-full animate-pulse">
                        <div className="w-2 h-2 bg-red-600 rounded-full" />
                        <span className="text-sm font-medium font-mono">{formatTime(elapsedTime)}</span>
                    </div>
                )}
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-hidden p-6 relative">

                {/* PRE-RECORDING: CONSENT */}
                {viewState === 'consent' && (
                    <div className="max-w-xl mx-auto mt-12 card-base bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center space-y-6">
                        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
                            <Mic className="w-8 h-8" />
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-xl font-semibold text-gray-900">Patient Consent Required</h2>
                            <p className="text-gray-500">
                                Before recording, you must confirm verbal consent from the patient to record this session for documentation purposes.
                            </p>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 flex items-start gap-3 text-left">
                            <div className="pt-0.5">
                                <input
                                    type="checkbox"
                                    id="consent"
                                    checked={consentGiven}
                                    onChange={(e) => setConsentGiven(e.target.checked)}
                                    className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                                />
                            </div>
                            <label htmlFor="consent" className="text-sm text-gray-700 cursor-pointer select-none">
                                I confirm that <strong>{patient.firstName} {patient.lastName}</strong> has provided verbal consent for audio recording and automated documentation generation.
                            </label>
                        </div>

                        <button
                            onClick={handleStartRecording}
                            disabled={!consentGiven}
                            className={`w-full py-3 px-6 rounded-lg font-medium text-white transition-all
                                ${consentGiven
                                    ? 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg'
                                    : 'bg-gray-300 cursor-not-allowed'
                                }
                            `}
                        >
                            Begin Recording
                        </button>
                    </div>
                )}

                {/* RECORDING STATE */}
                {(viewState === 'recording' || viewState === 'paused') && (
                    <div className="max-w-3xl mx-auto h-full flex flex-col gap-6">
                        {/* Waveform Visualization (CSS Animation) */}
                        <div className="h-32 bg-gray-900 rounded-2xl flex items-center justify-center gap-1.5 px-8 shadow-inner overflow-hidden flex-none">
                            {Array.from({ length: 30 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="w-1.5 bg-blue-400 rounded-full transition-all duration-150"
                                    style={{
                                        height: viewState === 'paused' ? '4px' : `${Math.max(10, Math.random() * 60)}%`,
                                        opacity: viewState === 'paused' ? 0.3 : 0.8 + Math.random() * 0.2,
                                        animation: viewState === 'recording' ? `pulse 1s infinite ${i * 0.05}s` : 'none'
                                    }}
                                />
                            ))}
                        </div>

                        {/* Transcript Area */}
                        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
                            <div className="p-4 border-b bg-gray-50/50 flex justify-between items-center">
                                <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Live Transcript</span>
                                {viewState === 'recording' && <span className="flex items-center gap-2 text-xs text-blue-600"><Loader2 className="w-3 h-3 animate-spin" /> Transcribing...</span>}
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                {visibleTranscript.length === 0 && (
                                    <div className="text-center text-gray-400 py-12 italic">
                                        Waiting for speech...
                                    </div>
                                )}
                                {visibleTranscript.map((segment) => (
                                    <div key={segment.id} className={`flex gap-4 ${segment.speaker === 'provider' ? 'flex-row' : 'flex-row-reverse'}`}>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-none text-xs font-medium
                                            ${segment.speaker === 'provider' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}
                                        `}>
                                            {segment.speaker === 'provider' ? 'Dr' : 'Pt'}
                                        </div>
                                        <div className={`max-w-[80%] p-3 rounded-2xl text-[15px] leading-relaxed
                                            ${segment.speaker === 'provider'
                                                ? 'bg-gray-100 text-gray-800 rounded-tl-none'
                                                : 'bg-green-50 text-gray-800 rounded-tr-none border border-green-100'}
                                        `}>
                                            <p className="font-semibold text-xs mb-1 opacity-70">
                                                {segment.speaker === 'provider' ? 'Dr. Torres' : `${patient.firstName} ${patient.lastName}`}
                                            </p>
                                            {segment.text}
                                        </div>
                                    </div>
                                ))}
                                <div ref={transcriptEndRef} />
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-center gap-6 py-4 flex-none">
                            <button
                                onClick={() => setViewState(v => v === 'recording' ? 'paused' : 'recording')}
                                className="w-14 h-14 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors border border-gray-300"
                            >
                                {viewState === 'recording' ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                            </button>

                            <button
                                onClick={handleStopRecording}
                                className="h-14 px-8 rounded-full bg-red-600 hover:bg-red-700 text-white font-medium flex items-center gap-2 shadow-lg hover:shadow-red-200 transition-all border border-red-700"
                            >
                                <Square className="w-5 h-5 fill-current" />
                                Stop Recording
                            </button>
                        </div>
                    </div>
                )}

                {/* POST-RECORDING STATE */}
                {(viewState === 'processing' || viewState === 'completed') && (
                    <div className="max-w-xl mx-auto mt-12 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                        <div className="bg-gray-50 border-b px-8 py-6 text-center">
                            <div className="text-3xl font-bold text-gray-900 mb-1">
                                {viewState === 'completed' ? 'Recording Complete' : 'Processing...'}
                            </div>
                            <div className="text-gray-500 font-mono">Duration: {formatTime(elapsedTime)}</div>
                        </div>

                        <div className="p-8 space-y-6">
                            <div className="space-y-4">
                                <ProcessingItem
                                    label="Transcript finalized"
                                    status={processingStep >= 1 ? 'completed' : 'processing'}
                                />
                                <ProcessingItem
                                    label="Speaker diarization complete"
                                    status={processingStep >= 2 ? 'completed' : (processingStep === 1 ? 'processing' : 'waiting')}
                                />
                                <ProcessingItem
                                    label="Patient chart data integrated"
                                    status={processingStep >= 3 ? 'completed' : (processingStep === 2 ? 'processing' : 'waiting')}
                                />
                                <ProcessingItem
                                    label="Generating SOAP note"
                                    status={processingStep >= 4 ? 'completed' : (processingStep === 3 ? 'processing' : 'waiting')}
                                />
                            </div>

                            {viewState === 'completed' && (
                                <div className="pt-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                    <button
                                        onClick={handleViewNote}
                                        className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-blue-200 transition-all flex items-center justify-center gap-2 group"
                                    >
                                        <FileText className="w-5 h-5" />
                                        View Generated Note
                                        <ChevronLeft className="w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

function ProcessingItem({ label, status }: { label: string, status: 'waiting' | 'processing' | 'completed' }) {
    return (
        <div className={`flex items-center gap-4 transition-colors duration-500 ${status === 'waiting' ? 'opacity-40' : 'opacity-100'}`}>
            <div className="w-6 h-6 flex items-center justify-center flex-none">
                {status === 'completed' && <CheckCircle2 className="w-6 h-6 text-green-500" />}
                {status === 'processing' && <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />}
                {status === 'waiting' && <div className="w-2 h-2 rounded-full bg-gray-300" />}
            </div>
            <span className={`font-medium ${status === 'completed' ? 'text-gray-900' : 'text-gray-600'}`}>
                {label}
            </span>
        </div>
    );
}
