import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Save,
    FileSignature,
    Copy,
    FileText,
    ChevronLeft,
    ChevronDown,
    ChevronRight,
    Sparkles,
    Layout,
    Activity,
    Image as ImageIcon,
    MessageSquare,
    Check
} from 'lucide-react';
import { clinicalNotes } from '../../data/notes';
import { patients } from '../../data/patients';

// --- Types ---
interface SectionProps {
    title: string;
    content: string;
    isAiGenerated?: boolean;
    onChange: (newContent: string) => void;
}

// --- Components ---

function NoteSection({ title, content, isAiGenerated, onChange }: SectionProps) {
    const [isExpanded, setIsExpanded] = useState(true);

    return (
        <div className={`border rounded-lg mb-4 overflow-hidden transition-all duration-200 ${isExpanded ? 'bg-white shadow-sm' : 'bg-gray-50'}`}>
            <div
                className={`flex items-center justify-between px-4 py-3 cursor-pointer ${isAiGenerated ? 'bg-blue-50/50 hover:bg-blue-50' : 'bg-gray-50 hover:bg-gray-100'}`}
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-2">
                    {isExpanded ? <ChevronDown className="w-4 h-4 text-gray-500" /> : <ChevronRight className="w-4 h-4 text-gray-500" />}
                    <h3 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">{title}</h3>
                    {isAiGenerated && (
                        <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium ml-2 border border-blue-200">
                            <Sparkles className="w-3 h-3" /> AI Suggestion
                        </span>
                    )}
                </div>
            </div>

            {isExpanded && (
                <div className="p-4 bg-white">
                    <textarea
                        className={`w-full min-h-[100px] p-3 text-gray-700 text-sm leading-relaxed border-0 focus:ring-0 resize-y rounded-md
                            ${isAiGenerated ? 'bg-blue-50/20' : ''}
                        `}
                        value={content}
                        onChange={(e) => onChange(e.target.value)}
                        rows={Math.max(3, content.split('\n').length)}
                    />
                </div>
            )}
        </div>
    );
}

const SAMPLE_TRANSCRIPT = [
    { time: '00:00', speaker: 'Dr. Torres', text: "So Maria, tell me about what's been going on with your back and legs." },
    { time: '00:05', speaker: 'Maria', text: "Well, it started about 8 months ago. The back pain came first, then this pain going down my left leg..." },
    { time: '00:15', speaker: 'Dr. Torres', text: "How far can you walk before the leg pain makes you stop?" },
    { time: '00:22', speaker: 'Maria', text: "Maybe two blocks now. Used to be four or five. When I sit down it gets better in a minute or two." },
    { time: '00:35', speaker: 'Dr. Torres', text: "That's classic. Let me look at your MRI..." },
    { time: '00:42', speaker: 'Maria', text: "I also have this numbness on the side of my foot." },
    { time: '00:48', speaker: 'Dr. Torres', text: "Which foot? The left one?" },
    { time: '00:52', speaker: 'Maria', text: "Yes, the left one. And sometimes my calf tingles." },
];

export default function NoteEditor() {
    const { noteId } = useParams();
    const navigate = useNavigate();

    // Load note data or default to first note
    // For demo, if ID doesn't match perfectly, we just load Maria's note but set status to Draft
    const baseNote = clinicalNotes[0]; // Maria's note

    const [noteContent, setNoteContent] = useState({
        chiefComplaint: baseNote.chiefComplaint,
        hpi: baseNote.hpi,
        history: `PMH: ${baseNote.pastMedicalHistory}\nPSH: ${baseNote.pastSurgicalHistory}\nMeds: ${baseNote.medications}`,
        physicalExam: baseNote.physicalExam,
        imaging: baseNote.imaging || "",
        assessment: baseNote.assessment,
        plan: baseNote.plan,
    });

    const [activeTab, setActiveTab] = useState<'transcript' | 'chart' | 'imaging'>('transcript');
    const [showCopyToast, setShowCopyToast] = useState(false);

    const handleCopy = () => {
        setShowCopyToast(true);
        setTimeout(() => setShowCopyToast(false), 3000);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] bg-gray-100 overflow-hidden relative">

            {/* Top Header */}
            <div className="bg-white border-b px-6 py-3 flex items-center justify-between flex-none z-10">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-lg font-bold text-gray-900 leading-tight">CLINIC NOTE — New Patient Consultation</h1>
                            <span className="px-2 py-0.5 rounded text-xs font-semibold bg-blue-100 text-blue-700 border border-blue-200 uppercase">
                                AI Generated
                            </span>
                            <span className="px-2 py-0.5 rounded text-xs font-semibold bg-yellow-100 text-yellow-700 border border-yellow-200 uppercase">
                                Draft
                            </span>
                        </div>
                        <p className="text-sm text-gray-500 mt-0.5">
                            {baseNote.patientName} — {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </p>
                    </div>
                </div>

                <div className="flex items-center text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                    <Layout className="w-4 h-4 mr-2" />
                    Split View Active
                </div>
            </div>

            {/* Split Content */}
            <div className="flex-1 flex overflow-hidden">

                {/* LEFT PANEL - NOTE EDITOR (60%) */}
                <div className="w-[60%] flex flex-col bg-gray-50 border-r border-gray-200 shadow-[2px_0_10px_rgba(0,0,0,0.05)] z-0">
                    <div className="flex-1 overflow-y-auto p-8 max-w-4xl mx-auto w-full">
                        <div className="space-y-1 pb-20">
                            <NoteSection
                                title="Chief Complaint"
                                content={noteContent.chiefComplaint}
                                onChange={(val) => setNoteContent({ ...noteContent, chiefComplaint: val })}
                            />
                            <NoteSection
                                title="History of Present Illness"
                                content={noteContent.hpi}
                                isAiGenerated={true}
                                onChange={(val) => setNoteContent({ ...noteContent, hpi: val })}
                            />
                            <NoteSection
                                title="Medical History & Medications"
                                content={noteContent.history}
                                onChange={(val) => setNoteContent({ ...noteContent, history: val })}
                            />
                            <NoteSection
                                title="Physical Examination"
                                content={noteContent.physicalExam}
                                isAiGenerated={true}
                                onChange={(val) => setNoteContent({ ...noteContent, physicalExam: val })}
                            />
                            <NoteSection
                                title="Imaging Review"
                                content={noteContent.imaging}
                                onChange={(val) => setNoteContent({ ...noteContent, imaging: val })}
                            />
                            <NoteSection
                                title="Assessment / Impression"
                                content={noteContent.assessment}
                                isAiGenerated={true}
                                onChange={(val) => setNoteContent({ ...noteContent, assessment: val })}
                            />
                            <NoteSection
                                title="Plan"
                                content={noteContent.plan}
                                isAiGenerated={true}
                                onChange={(val) => setNoteContent({ ...noteContent, plan: val })}
                            />
                        </div>
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="bg-white border-t p-4 px-6 flex items-center justify-between flex-none sticky bottom-0 z-10 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
                        <div className="text-sm text-gray-500 italic flex items-center gap-2">
                            Last saved: Just now
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors shadow-sm">
                                <FileText className="w-4 h-4" /> Export PDF
                            </button>
                            <button
                                onClick={handleCopy}
                                className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors shadow-sm relative group"
                            >
                                <Copy className="w-4 h-4" /> Copy to EHR
                                {showCopyToast && (
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-gray-900 text-white text-xs py-1.5 px-3 rounded-md shadow-lg whitespace-nowrap animate-in fade-in slide-in-from-bottom-2">
                                        Note copied to clipboard
                                    </div>
                                )}
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 border border-transparent rounded-lg hover:bg-blue-100 font-medium transition-colors">
                                <Save className="w-4 h-4" /> Save Draft
                            </button>
                            <button className="flex items-center gap-2 px-5 py-2 bg-green-600 text-white border border-transparent rounded-lg hover:bg-green-700 font-medium shadow-md transition-all hover:shadow-lg">
                                <FileSignature className="w-4 h-4" /> Sign Note
                            </button>
                        </div>
                    </div>
                </div>

                {/* RIGHT PANEL - REFERENCE (40%) */}
                <div className="w-[40%] flex flex-col bg-white">
                    {/* Tabs */}
                    <div className="flex border-b">
                        <ReferenceTab
                            active={activeTab === 'transcript'}
                            onClick={() => setActiveTab('transcript')}
                            icon={MessageSquare}
                            label="Transcript"
                        />
                        <ReferenceTab
                            active={activeTab === 'chart'}
                            onClick={() => setActiveTab('chart')}
                            icon={Activity}
                            label="Chart Summary"
                        />
                        <ReferenceTab
                            active={activeTab === 'imaging'}
                            onClick={() => setActiveTab('imaging')}
                            icon={ImageIcon}
                            label="Imaging"
                        />
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-6">
                        {activeTab === 'transcript' && (
                            <div className="space-y-4">
                                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Recording from Today - 14:30</div>
                                {SAMPLE_TRANSCRIPT.map((entry, i) => (
                                    <div key={i} className="group hover:bg-blue-50/50 p-2 -mx-2 rounded-lg transition-colors cursor-pointer" title="Click to insert">
                                        <div className="flex items-baseline justify-between mb-1">
                                            <span className="font-semibold text-xs text-gray-700">{entry.speaker}</span>
                                            <span className="text-[10px] text-gray-400 font-mono">{entry.time}</span>
                                        </div>
                                        <p className="text-sm text-gray-600 leading-relaxed group-hover:text-gray-900">{entry.text}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'chart' && (
                            <div className="space-y-6">
                                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                                    <h4 className="text-sm font-semibold text-gray-900 mb-3 border-b pb-2">Patient Demographics</h4>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between"><span className="text-gray-500">Age/Sex:</span> <span>67 F</span></div>
                                        <div className="flex justify-between"><span className="text-gray-500">DOB:</span> <span>03/15/1959</span></div>
                                        <div className="flex justify-between"><span className="text-gray-500">BMI:</span> <span>28.4</span></div>
                                    </div>
                                </div>

                                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                                    <h4 className="text-sm font-semibold text-gray-900 mb-3 border-b pb-2">Active Problems</h4>
                                    <ul className="space-y-2 text-sm text-gray-700">
                                        <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-none" /> <span>Lumbar spinal stenosis</span></li>
                                        <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 flex-none" /> <span>Neurogenic claudication</span></li>
                                        <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5 flex-none" /> <span>Hypertension</span></li>
                                        <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5 flex-none" /> <span>Type 2 Diabetes</span></li>
                                    </ul>
                                </div>

                                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                                    <h4 className="text-sm font-semibold text-gray-900 mb-3 border-b pb-2">Current Medications</h4>
                                    <ul className="space-y-2 text-sm text-gray-700">
                                        <li>Gabapentin 300mg TID</li>
                                        <li>Naproxen 500mg BID</li>
                                        <li>Lisinopril 10mg Daily</li>
                                    </ul>
                                </div>
                            </div>
                        )}

                        {activeTab === 'imaging' && (
                            <div className="space-y-4">
                                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:border-blue-300 transition-colors cursor-pointer group">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center text-gray-500 group-hover:text-blue-600 group-hover:bg-blue-50">
                                            <ImageIcon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-900">MRI Lumbar Spine</h4>
                                            <p className="text-xs text-gray-500">11/20/2025 • UCLA Radiology</p>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded border border-gray-100 italic">
                                        "Moderate-to-severe central stenosis at L4-5 with ligamentum flavum hypertrophy..."
                                    </p>
                                </div>

                                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:border-blue-300 transition-colors cursor-pointer group">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center text-gray-500 group-hover:text-blue-600 group-hover:bg-blue-50">
                                            <ImageIcon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-900">Lumbar X-Ray</h4>
                                            <p className="text-xs text-gray-500">06/10/2025 • Santa Monica Imaging</p>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded border border-gray-100 italic">
                                        "Degenerative changes L4-5. No instability."
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

function ReferenceTab({ active, onClick, icon: Icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) {
    return (
        <button
            onClick={onClick}
            className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors
                ${active
                    ? 'border-blue-600 text-blue-700 bg-blue-50/10'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }
            `}
        >
            <Icon className={`w-4 h-4 ${active ? 'text-blue-600' : 'text-gray-400'}`} />
            {label}
        </button>
    );
}
