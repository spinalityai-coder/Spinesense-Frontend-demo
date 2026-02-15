import { useState } from 'react';
import { ProgressBar, PainScaleSlider, BodyMap, Checkbox, Button, Card } from '../../shared/components';
import { ChevronLeft, ChevronRight, Check, AlertTriangle, Sparkles, MapPin } from 'lucide-react';

// Question state types
type QuestionState = 'completed' | 'current' | 'upcoming';

interface BaseQuestion {
    id: number;
    question: string;
    state: QuestionState;
}

interface TextQuestion extends BaseQuestion {
    type: 'text';
    answer?: string;
}

interface TagsQuestion extends BaseQuestion {
    type: 'tags';
    answer?: string[];
}

interface PainSliderQuestion extends BaseQuestion {
    type: 'pain-slider';
    answer?: number;
}

interface MultiSelectQuestion extends BaseQuestion {
    type: 'multi-select';
    options: { label: string; checked: boolean; redFlag?: boolean }[];
}

interface MultipleChoiceQuestion extends BaseQuestion {
    type: 'multiple-choice';
    options: string[];
    answer?: string;
}

interface RadioQuestion extends BaseQuestion {
    type: 'radio';
    options: string[];
    answer?: string;
}

interface SliderQuestion extends BaseQuestion {
    type: 'slider';
    min: number;
    max: number;
    answer?: number;
}

interface TextAreaQuestion extends BaseQuestion {
    type: 'textarea';
    aiGenerated?: boolean;
    answer?: string;
}

interface ConditionalQuestion extends BaseQuestion {
    type: 'conditional';
    answer?: string;
}

type Question =
    | TextQuestion
    | TagsQuestion
    | PainSliderQuestion
    | MultiSelectQuestion
    | MultipleChoiceQuestion
    | RadioQuestion
    | SliderQuestion
    | TextAreaQuestion
    | ConditionalQuestion;

// Mock questionnaire data based on Maria Santos
const initialQuestions: Question[] = [
    {
        id: 1,
        type: 'text',
        question: 'Primary symptom location',
        state: 'completed',
        answer: 'Lower back and left leg',
    },
    {
        id: 2,
        type: 'text',
        question: 'When did symptoms begin?',
        state: 'completed',
        answer: 'About 8 months ago',
    },
    {
        id: 3,
        type: 'tags',
        question: 'Pain character',
        state: 'completed',
        answer: ['Aching', 'Sharp with movement'],
    },
    {
        id: 4,
        type: 'pain-slider',
        question: 'Current back pain',
        state: 'completed',
        answer: 7,
    },
    {
        id: 5,
        type: 'pain-slider',
        question: 'Current leg pain',
        state: 'completed',
        answer: 6,
    },
    {
        id: 6,
        type: 'multi-select',
        question: 'Do you experience any neurological symptoms?',
        state: 'current',
        options: [
            { label: 'Numbness in leg or foot', checked: false },
            { label: 'Tingling/pins and needles', checked: true },
            { label: 'Weakness in leg or foot', checked: false },
            { label: 'Difficulty with balance/walking', checked: false },
            { label: 'Bowel or bladder changes', checked: false, redFlag: true },
        ],
    },
    {
        id: 7,
        type: 'multiple-choice',
        question: 'Walking tolerance before leg symptoms force you to stop?',
        state: 'upcoming',
        options: ['<1 block', '1-3 blocks', '3-5 blocks', '>5 blocks', 'No limitation'],
    },
    {
        id: 8,
        type: 'radio',
        question: 'Does sitting relieve leg symptoms?',
        state: 'upcoming',
        options: ['Yes', 'No'],
    },
    {
        id: 9,
        type: 'slider',
        question: 'Rate functional limitation',
        state: 'upcoming',
        min: 0,
        max: 10,
    },
    {
        id: 10,
        type: 'textarea',
        question: 'You mentioned tingling in your left leg. Does it follow a specific pattern?',
        state: 'upcoming',
        aiGenerated: true,
    },
    {
        id: 11,
        type: 'conditional',
        question: 'Previous imaging?',
        state: 'upcoming',
    },
    {
        id: 12,
        type: 'conditional',
        question: 'Previous injections?',
        state: 'upcoming',
    },
];

// Symptom type for body map
type SymptomType = 'pain' | 'numbness' | 'tingling' | 'weakness';

export default function AdaptiveQuestionnaire() {
    const [questions, setQuestions] = useState<Question[]>(initialQuestions);
    const [showBodyMap, setShowBodyMap] = useState(false);
    const [activeSymptomType, setActiveSymptomType] = useState<SymptomType>('pain');
    const [showDermatomes, setShowDermatomes] = useState(false);

    // Maria Santos body map data
    const painRegions = ['lower-back', 'left-thigh', 'left-calf'];
    const numbnessRegions = ['left-foot'];
    const tinglingRegions = ['left-thigh', 'left-calf'];
    const weaknessRegions: string[] = [];

    // Update multi-select option
    const handleMultiSelectChange = (questionId: number, optionIndex: number) => {
        setQuestions((prev) =>
            prev.map((q) => {
                if (q.id === questionId && q.type === 'multi-select') {
                    const newOptions = [...q.options];
                    newOptions[optionIndex] = {
                        ...newOptions[optionIndex],
                        checked: !newOptions[optionIndex].checked,
                    };
                    return { ...q, options: newOptions };
                }
                return q;
            })
        );
    };

    // Render completed question
    const renderCompletedQuestion = (q: Question) => (
        <div
            key={q.id}
            className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-start gap-3"
        >
            <div className="flex-shrink-0 w-6 h-6 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mt-0.5">
                <Check size={14} strokeWidth={3} />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500 mb-1">{q.question}</p>
                <div className="text-gray-800 font-medium">
                    {q.type === 'text' && <span>{q.answer}</span>}
                    {q.type === 'tags' && (
                        <div className="flex flex-wrap gap-2">
                            {q.answer?.map((tag, i) => (
                                <span
                                    key={i}
                                    className="px-2.5 py-1 bg-teal-50 text-teal-700 text-sm rounded-full"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                    {q.type === 'pain-slider' && (
                        <div className="opacity-60 pointer-events-none">
                            <PainScaleSlider value={q.answer} disabled />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );

    // Render current question (highlighted)
    const renderCurrentQuestion = (q: Question) => (
        <div
            key={q.id}
            className="bg-white border-2 border-teal-500 rounded-xl p-5 shadow-sm"
            style={{ borderLeftWidth: '4px' }}
        >
            <div className="flex items-center gap-2 mb-4">
                <span className="text-sm font-medium text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full">
                    Question {q.id}
                </span>
            </div>
            <p className="text-lg font-medium text-gray-900 mb-4">{q.question}</p>

            {q.type === 'multi-select' && (
                <div className="space-y-3">
                    {q.options.map((option, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <Checkbox
                                checked={option.checked}
                                onChange={() => handleMultiSelectChange(q.id, i)}
                                label={option.label}
                                size="lg"
                            />
                            {option.redFlag && (
                                <span className="flex items-center gap-1 text-red-600 text-sm font-medium">
                                    <AlertTriangle size={14} />
                                    Red flag
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    // Render upcoming question (dimmed)
    const renderUpcomingQuestion = (q: Question) => (
        <div
            key={q.id}
            className="bg-gray-50/50 border border-gray-200 rounded-xl p-4 opacity-60"
        >
            <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-medium text-gray-400">Question {q.id}</span>
                {q.type === 'textarea' && (q as TextAreaQuestion).aiGenerated && (
                    <span className="flex items-center gap-1 text-xs text-purple-500 bg-purple-50 px-2 py-0.5 rounded-full">
                        <Sparkles size={10} />
                        AI follow-up
                    </span>
                )}
            </div>
            <p className="text-sm text-gray-600">{q.question}</p>

            {/* Preview of input type */}
            <div className="mt-3 pointer-events-none">
                {q.type === 'multiple-choice' && (
                    <div className="flex flex-wrap gap-2">
                        {(q as MultipleChoiceQuestion).options.map((opt, i) => (
                            <span
                                key={i}
                                className="px-3 py-1.5 bg-gray-100 text-gray-400 text-sm rounded-lg"
                            >
                                {opt}
                            </span>
                        ))}
                    </div>
                )}
                {q.type === 'radio' && (
                    <div className="flex gap-4">
                        {(q as RadioQuestion).options.map((opt, i) => (
                            <label key={i} className="flex items-center gap-2 text-sm text-gray-400">
                                <span className="w-4 h-4 border-2 border-gray-300 rounded-full" />
                                {opt}
                            </label>
                        ))}
                    </div>
                )}
                {q.type === 'slider' && (
                    <div className="h-2 bg-gray-200 rounded-full" />
                )}
                {q.type === 'textarea' && (
                    <div className="h-20 bg-gray-100 rounded-lg border border-gray-200" />
                )}
                {q.type === 'conditional' && (
                    <div className="flex gap-4">
                        <label className="flex items-center gap-2 text-sm text-gray-400">
                            <span className="w-4 h-4 border-2 border-gray-300 rounded-full" />
                            Yes
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-400">
                            <span className="w-4 h-4 border-2 border-gray-300 rounded-full" />
                            No
                        </label>
                        <span className="text-xs text-gray-400 italic ml-2">
                            (conditional follow-up)
                        </span>
                    </div>
                )}
            </div>
        </div>
    );

    const completedQuestions = questions.filter((q) => q.state === 'completed');
    const currentQuestion = questions.find((q) => q.state === 'current');
    const upcomingQuestions = questions.filter((q) => q.state === 'upcoming');

    return (
        <div className="min-h-full bg-gray-50 flex flex-col">
            {/* Header with Progress */}
            <div className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10">
                <div className="max-w-2xl mx-auto">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-gray-700">68% Complete</span>
                        <span className="text-sm text-gray-500">Estimated 4 minutes remaining</span>
                    </div>
                    <ProgressBar value={68} color="teal" size="md" />
                    <p className="mt-3 text-sm text-gray-600">
                        <span className="font-medium text-gray-900">Lumbar Spine Pathway</span>
                        <span className="mx-2">—</span>
                        <span>Question 6 of 12</span>
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex overflow-hidden">
                {/* Questionnaire Panel */}
                <div className={`flex-1 overflow-y-auto transition-all ${showBodyMap ? 'lg:w-3/5' : 'w-full'}`}>
                    <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
                        {/* Completed Questions */}
                        {completedQuestions.map(renderCompletedQuestion)}

                        {/* Current Question */}
                        {currentQuestion && renderCurrentQuestion(currentQuestion)}

                        {/* Upcoming Questions */}
                        {upcomingQuestions.map(renderUpcomingQuestion)}
                    </div>
                </div>

                {/* Body Map Panel */}
                {showBodyMap && (
                    <div className="hidden lg:block w-2/5 border-l border-gray-200 bg-white overflow-y-auto">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-gray-900">Body Map</h3>
                                <button
                                    onClick={() => setShowBodyMap(false)}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <ChevronRight size={20} />
                                </button>
                            </div>

                            {/* Symptom Type Toggles */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {(['pain', 'numbness', 'tingling', 'weakness'] as SymptomType[]).map((type) => {
                                    const colors = {
                                        pain: 'bg-red-500',
                                        numbness: 'bg-blue-500',
                                        tingling: 'bg-yellow-500',
                                        weakness: 'bg-purple-500',
                                    };
                                    const isActive = activeSymptomType === type;
                                    return (
                                        <button
                                            key={type}
                                            onClick={() => setActiveSymptomType(type)}
                                            className={`
                                                flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all
                                                ${isActive
                                                    ? 'bg-gray-900 text-white'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                }
                                            `}
                                        >
                                            <span className={`w-3 h-3 rounded-full ${colors[type]}`} />
                                            {type.charAt(0).toUpperCase() + type.slice(1)}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Body Map Component */}
                            <Card className="p-4 mb-4">
                                <BodyMap
                                    painRegions={painRegions}
                                    numbnessRegions={numbnessRegions}
                                    tinglingRegions={tinglingRegions}
                                    weaknessRegions={weaknessRegions}
                                    interactive
                                />
                            </Card>

                            {/* Dermatome Toggle */}
                            <label className="flex items-center gap-3 mb-4">
                                <input
                                    type="checkbox"
                                    checked={showDermatomes}
                                    onChange={(e) => setShowDermatomes(e.target.checked)}
                                    className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                                />
                                <span className="text-sm text-gray-700">Show dermatome overlay</span>
                            </label>

                            {/* Instruction */}
                            <p className="text-sm text-gray-500 flex items-center gap-2">
                                <MapPin size={14} />
                                Tap body regions to indicate symptoms
                            </p>
                        </div>
                    </div>
                )}

                {/* Body Map Toggle Button (when collapsed) */}
                {!showBodyMap && (
                    <button
                        onClick={() => setShowBodyMap(true)}
                        className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 bg-teal-600 text-white px-2 py-4 rounded-l-lg shadow-lg hover:bg-teal-700 transition-colors items-center gap-1 writing-mode-vertical"
                        style={{ writingMode: 'vertical-rl' }}
                    >
                        <ChevronLeft size={16} />
                        <span className="text-sm font-medium">Body Map</span>
                    </button>
                )}
            </div>

            {/* Mobile Body Map Toggle */}
            <div className="lg:hidden fixed bottom-20 right-4 z-20">
                <button
                    onClick={() => setShowBodyMap(!showBodyMap)}
                    className="bg-teal-600 text-white w-14 h-14 rounded-full shadow-lg hover:bg-teal-700 transition-colors flex items-center justify-center"
                >
                    <MapPin size={24} />
                </button>
            </div>

            {/* Mobile Body Map Modal */}
            {showBodyMap && (
                <div className="lg:hidden fixed inset-0 bg-black/50 z-30" onClick={() => setShowBodyMap(false)}>
                    <div
                        className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl max-h-[80vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-gray-900">Body Map</h3>
                                <button
                                    onClick={() => setShowBodyMap(false)}
                                    className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                                >
                                    ×
                                </button>
                            </div>

                            {/* Symptom Type Toggles */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {(['pain', 'numbness', 'tingling', 'weakness'] as SymptomType[]).map((type) => {
                                    const colors = {
                                        pain: 'bg-red-500',
                                        numbness: 'bg-blue-500',
                                        tingling: 'bg-yellow-500',
                                        weakness: 'bg-purple-500',
                                    };
                                    const isActive = activeSymptomType === type;
                                    return (
                                        <button
                                            key={type}
                                            onClick={() => setActiveSymptomType(type)}
                                            className={`
                                                flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all
                                                ${isActive
                                                    ? 'bg-gray-900 text-white'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                }
                                            `}
                                        >
                                            <span className={`w-3 h-3 rounded-full ${colors[type]}`} />
                                            {type.charAt(0).toUpperCase() + type.slice(1)}
                                        </button>
                                    );
                                })}
                            </div>

                            <BodyMap
                                painRegions={painRegions}
                                numbnessRegions={numbnessRegions}
                                tinglingRegions={tinglingRegions}
                                weaknessRegions={weaknessRegions}
                                interactive
                            />

                            <p className="text-sm text-gray-500 flex items-center gap-2 mt-4">
                                <MapPin size={14} />
                                Tap body regions to indicate symptoms
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Bottom Action Bar */}
            <div className="bg-white border-t border-gray-200 px-4 py-4 sticky bottom-0">
                <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
                    <Button variant="ghost" size="md">
                        Save & Exit
                    </Button>

                    <div className="flex items-center gap-4">
                        <button className="text-sm text-teal-600 hover:text-teal-700 font-medium hidden sm:block">
                            Continue for More Refined Results
                        </button>

                        <div className="text-right">
                            <Button variant="primary" size="md">
                                Submit for Analysis
                            </Button>
                            <p className="text-xs text-green-600 mt-1 flex items-center gap-1 justify-end">
                                <Check size={12} />
                                Minimum questions answered
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
