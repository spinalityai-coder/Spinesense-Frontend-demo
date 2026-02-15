import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, ChevronDown, ChevronUp } from 'lucide-react';
import { Button, Tabs, Card } from '../../shared/components';

// Maria Santos' narration based on the medical data skill
const mockTranscript = `My back trouble started about eight months ago. At first it was just some stiffness in the morning, but it got worse over time. Now I have this constant aching in my lower back, and when I try to walk more than a couple blocks, my legs start to feel heavy and weak.

The pain shoots down both legs, but the left side is worse. I get this tingling in my left thigh and calf, and sometimes my left foot feels numb on the outside. I noticed I have to stop and rest when I'm shopping or just walking around the neighborhood. Sitting down or leaning forward on a shopping cart helps, but standing straight makes it worse.

I've tried physical therapy for about three months. It helped a little at first, but the symptoms came back. My doctor gave me two epidural injections, and they helped for maybe a few weeks each time. I'm taking gabapentin three times a day and naproxen for the pain, but I still can't walk like I used to.`;

const mockTypedNarrative = `I'm a 67-year-old woman experiencing significant lower back and leg pain for the past 8 months. The pain started gradually but has progressively worsened to the point where it's affecting my daily activities.

My symptoms include:
- Constant lower back aching (about 7 out of 10 on most days)
- Leg heaviness and weakness when walking
- Numbness on the outside of my left foot
- Tingling sensations in my left thigh and calf
- I can only walk about 2 blocks before needing to rest

What helps: Sitting down, leaning forward, using a shopping cart for support
What makes it worse: Standing for long periods, walking, extending my back

Treatments I've tried:
- 12 weeks of physical therapy (minimal lasting improvement)
- 2 epidural steroid injections (temporary relief only)
- Gabapentin 300mg three times daily
- Naproxen 500mg twice daily

My daily life is significantly impacted. I used to enjoy gardening and walking in the park, but now I spend most of my time sitting. I'm worried this will only get worse if I don't get proper treatment.`;

const coachingPrompts = [
    { question: "When did symptoms start?", hint: "Describe the onset and progression of your symptoms." },
    { question: "Where do you feel pain?", hint: "Be specific about locations: lower back, legs, neck, arms, etc." },
    { question: "What makes it better or worse?", hint: "Activities, positions, time of day, medications." },
    { question: "What treatments have you tried?", hint: "Physical therapy, injections, medications, surgery." },
];

export function VoiceNarrative() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('voice');
    const [isRecording] = useState(true); // Mock: always show recording state
    const [typedText, setTypedText] = useState(mockTypedNarrative);
    const [expandedHint, setExpandedHint] = useState<number | null>(null);
    const [timer, setTimer] = useState(154); // 2:34 in seconds

    // Mock timer that counts up
    useEffect(() => {
        if (activeTab === 'voice') {
            const interval = setInterval(() => {
                setTimer((t) => t + 1);
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [activeTab]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const tabs = [
        { id: 'voice', label: 'Voice Recording' },
        { id: 'type', label: 'Type Your Story' },
    ];

    const handleContinue = () => {
        navigate('/patient/questionnaire');
    };

    // Generate random waveform bar heights
    const waveformBars = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        baseHeight: Math.random() * 40 + 10,
        delay: i * 50,
    }));

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            {/* Header */}
            <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-900">
                    Tell Us About Your Spine Condition
                </h1>
                <p className="text-gray-600 mt-2">
                    Share your story in your own words. This helps us understand your unique situation.
                </p>
            </div>

            {/* Tabs */}
            <Tabs
                tabs={tabs}
                activeTab={activeTab}
                onChange={setActiveTab}
            />

            {/* Voice Recording Tab */}
            {activeTab === 'voice' && (
                <div className="space-y-6">
                    {/* Coaching Prompts */}
                    <Card>
                        <div className="space-y-2">
                            <p className="text-sm font-medium text-gray-700">
                                Consider mentioning:
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {coachingPrompts.map((prompt, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1.5 bg-teal-50 text-teal-700 text-sm rounded-full"
                                    >
                                        {prompt.question}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </Card>

                    {/* Record Button */}
                    <div className="flex flex-col items-center gap-4">
                        <div className="relative">
                            {/* Pulsing ring animation */}
                            {isRecording && (
                                <>
                                    <div className="absolute inset-0 rounded-full bg-red-500 opacity-25 animate-ping" />
                                    <div className="absolute -inset-2 rounded-full border-4 border-red-400 opacity-50 animate-pulse" />
                                </>
                            )}
                            {/* Record button */}
                            <button
                                className={`
                                    relative w-20 h-20 rounded-full flex items-center justify-center
                                    transition-transform active:scale-95
                                    ${isRecording
                                        ? 'bg-red-500 shadow-lg shadow-red-500/30'
                                        : 'bg-gray-200 hover:bg-gray-300'
                                    }
                                `}
                            >
                                <Mic
                                    size={32}
                                    className={isRecording ? 'text-white' : 'text-gray-600'}
                                />
                            </button>
                        </div>

                        {/* Timer */}
                        {isRecording && (
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                                <span className="font-mono text-lg text-gray-700">
                                    {formatTime(timer)}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Waveform Visualization */}
                    <div className="flex items-end justify-center gap-1 h-16 px-4">
                        {waveformBars.map((bar) => (
                            <div
                                key={bar.id}
                                className="w-1 bg-teal-500 rounded-full transition-all"
                                style={{
                                    height: `${bar.baseHeight}%`,
                                    animation: isRecording
                                        ? `waveform 0.5s ease-in-out ${bar.delay}ms infinite alternate`
                                        : 'none',
                                }}
                            />
                        ))}
                    </div>

                    {/* CSS for waveform animation */}
                    <style>{`
                        @keyframes waveform {
                            from { height: 20%; }
                            to { height: 80%; }
                        }
                    `}</style>

                    {/* Transcript */}
                    <Card>
                        <div className="space-y-2">
                            <p className="text-sm font-medium text-gray-700">
                                Live Transcript
                            </p>
                            <div className="p-4 bg-gray-50 rounded-lg text-sm text-gray-600 leading-relaxed max-h-48 overflow-y-auto">
                                {mockTranscript}
                                <span className="inline-block w-0.5 h-4 bg-teal-500 ml-1 animate-pulse" />
                            </div>
                        </div>
                    </Card>

                    {/* Done Recording Button */}
                    <Button
                        variant="outline"
                        size="lg"
                        className="w-full"
                    >
                        Done Recording
                    </Button>
                </div>
            )}

            {/* Type Your Story Tab */}
            {activeTab === 'type' && (
                <div className="space-y-6">
                    <div className="flex gap-6">
                        {/* Main Textarea */}
                        <div className="flex-1 space-y-2">
                            <textarea
                                value={typedText}
                                onChange={(e) => setTypedText(e.target.value)}
                                rows={14}
                                className="
                                    w-full px-4 py-3 border border-gray-300 rounded-lg
                                    text-sm text-gray-700 leading-relaxed
                                    focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent
                                    resize-none
                                "
                                placeholder="Describe your spine condition, symptoms, and how they affect your daily life..."
                            />
                            <div className="flex justify-end">
                                <span className="text-xs text-gray-500">
                                    {typedText.length} characters
                                </span>
                            </div>
                        </div>

                        {/* Coaching Hints Accordion (Desktop) */}
                        <div className="hidden md:block w-64 space-y-2">
                            <p className="text-sm font-medium text-gray-700 mb-3">
                                Helpful Prompts
                            </p>
                            {coachingPrompts.map((prompt, i) => (
                                <div
                                    key={i}
                                    className="border border-gray-200 rounded-lg overflow-hidden"
                                >
                                    <button
                                        onClick={() => setExpandedHint(expandedHint === i ? null : i)}
                                        className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 transition-colors"
                                    >
                                        <span className="text-sm font-medium text-gray-700">
                                            {prompt.question}
                                        </span>
                                        {expandedHint === i ? (
                                            <ChevronUp size={16} className="text-gray-400" />
                                        ) : (
                                            <ChevronDown size={16} className="text-gray-400" />
                                        )}
                                    </button>
                                    {expandedHint === i && (
                                        <div className="px-3 pb-3 text-xs text-gray-500">
                                            {prompt.hint}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Continue Button */}
            <div className="pt-2">
                <Button
                    onClick={handleContinue}
                    size="lg"
                    className="w-full"
                >
                    Continue to Questionnaire
                </Button>
            </div>
        </div>
    );
}

export default VoiceNarrative;
