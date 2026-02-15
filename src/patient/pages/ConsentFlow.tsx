import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Brain, Mic, Users, ChevronDown, ChevronUp, Check } from 'lucide-react';
import { Button, ProgressBar, Card, Checkbox } from '../../shared/components';

interface ConsentItem {
    id: string;
    icon: React.ReactNode;
    title: string;
    summary: string;
    details: string;
    required: boolean;
}

const consentItems: ConsentItem[] = [
    {
        id: 'data-storage',
        icon: <Shield className="w-6 h-6 text-teal-600" />,
        title: 'Data Storage & Privacy',
        summary: 'Your health information is stored securely following HIPAA guidelines. We use encryption and strict access controls to protect your data.',
        details: `SpineSense is committed to protecting your health information in accordance with the Health Insurance Portability and Accountability Act (HIPAA).

Your Data Rights:
• You can access, download, or delete your data at any time
• We never sell your personal health information
• Your data is encrypted both in transit and at rest
• Access is limited to authorized personnel only

Security Measures:
• Industry-standard AES-256 encryption
• Regular security audits and penetration testing
• Automatic session timeouts
• Multi-factor authentication support`,
        required: true,
    },
    {
        id: 'ai-analysis',
        icon: <Brain className="w-6 h-6 text-purple-600" />,
        title: 'AI Analysis Consent',
        summary: 'Our AI assists in analyzing your symptoms and medical records to provide preliminary assessments. This is not a diagnosis.',
        details: `Understanding AI Analysis:

What SpineSense AI Does:
• Analyzes symptoms you describe to identify patterns
• Reviews uploaded medical records and imaging reports
• Generates educational summaries about potential conditions
• Suggests questions to discuss with your healthcare provider

What SpineSense AI Does NOT Do:
• Replace professional medical evaluation
• Provide definitive diagnoses
• Prescribe treatments or medications
• Make emergency medical decisions

Important: AI analysis is educational and should always be reviewed by a qualified healthcare professional before any treatment decisions are made.`,
        required: true,
    },
    {
        id: 'voice-recording',
        icon: <Mic className="w-6 h-6 text-amber-600" />,
        title: 'Voice Recording',
        summary: 'You can describe your symptoms using voice recording. This is optional—you can always type instead.',
        details: `Voice Recording Feature:

How It Works:
• Press and hold to record your description
• Audio is converted to text for analysis
• Original recordings can be saved or deleted

Privacy Controls:
• You choose whether to save recordings
• Recordings are encrypted and stored securely
• You can delete recordings at any time
• Access is limited to you and authorized providers

This feature is entirely optional. All functionality is available through text input if you prefer not to use voice recording.`,
        required: false,
    },
    {
        id: 'provider-sharing',
        icon: <Users className="w-6 h-6 text-blue-600" />,
        title: 'Provider Sharing',
        summary: 'When you connect with providers, your assessment summary can be shared to facilitate your care.',
        details: `How Provider Sharing Works:

What Gets Shared:
• Summary of your symptoms and concerns
• Timeline of your spine health journey
• Relevant medical history you've provided
• AI-generated assessment (marked as patient-reported)

Your Control:
• You choose which providers to connect with
• Review what's shared before sending
• Revoke access at any time
• Providers cannot modify your records

Providers in our network have agreed to our privacy standards and HIPAA compliance requirements.`,
        required: true,
    },
];

export default function ConsentFlow() {
    const navigate = useNavigate();
    const [consents, setConsents] = useState<Record<string, boolean>>({});
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    const currentItem = consentItems[currentIndex];
    const isCurrentChecked = consents[currentItem.id] || false;
    const allRequiredComplete = consentItems
        .filter(item => item.required)
        .every(item => consents[item.id]);

    const completedCount = Object.values(consents).filter(Boolean).length;
    const progress = (completedCount / consentItems.length) * 100;

    const toggleConsent = (id: string) => {
        setConsents(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const toggleExpanded = (id: string) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const handleContinue = () => {
        if (currentIndex < consentItems.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setExpandedId(null);
        } else {
            // All consents complete, move to onboarding
            navigate('/patient/onboarding');
        }
    };

    const handleBack = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
            setExpandedId(null);
        }
    };

    return (
        <div className="min-h-full">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-xl font-semibold text-gray-900">Review & Consent</h1>
                <p className="text-gray-500 text-sm mt-1">
                    Please review and acknowledge each item to continue
                </p>
            </div>

            {/* Progress */}
            <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">
                        Consent Progress
                    </span>
                    <span className="text-sm text-gray-500">
                        {completedCount} of {consentItems.length}
                    </span>
                </div>
                <ProgressBar value={progress} color="teal" size="md" />
            </div>

            {/* Step Indicator */}
            <div className="flex items-center justify-center gap-2 mb-6">
                {consentItems.map((item, index) => (
                    <div
                        key={item.id}
                        className={`
                            w-2.5 h-2.5 rounded-full transition-all duration-300
                            ${index === currentIndex
                                ? 'bg-teal-600 scale-125'
                                : consents[item.id]
                                    ? 'bg-teal-400'
                                    : 'bg-gray-200'
                            }
                        `}
                    />
                ))}
            </div>

            {/* Current Consent Card */}
            <Card className="mb-6" padding="lg">
                <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center">
                        {currentItem.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-gray-900">
                                {currentItem.title}
                            </h3>
                            {!currentItem.required && (
                                <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-full">
                                    Optional
                                </span>
                            )}
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            {currentItem.summary}
                        </p>
                    </div>
                </div>

                {/* Expandable Details */}
                <div className="mt-4">
                    <button
                        type="button"
                        onClick={() => toggleExpanded(currentItem.id)}
                        className="flex items-center gap-2 text-sm text-teal-600 hover:text-teal-700 font-medium"
                    >
                        {expandedId === currentItem.id ? (
                            <>
                                <ChevronUp size={16} />
                                Hide details
                            </>
                        ) : (
                            <>
                                <ChevronDown size={16} />
                                Read full details
                            </>
                        )}
                    </button>

                    {expandedId === currentItem.id && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                            <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans leading-relaxed">
                                {currentItem.details}
                            </pre>
                        </div>
                    )}
                </div>

                {/* Consent Checkbox */}
                <div className="mt-6 pt-4 border-t border-gray-100">
                    <Checkbox
                        label="I understand and agree"
                        description={currentItem.required
                            ? "Required to continue"
                            : "Optional - you can skip this"
                        }
                        checked={isCurrentChecked}
                        onChange={() => toggleConsent(currentItem.id)}
                        size="md"
                    />
                </div>
            </Card>

            {/* Completed Consents Summary */}
            {completedCount > 0 && (
                <div className="mb-6">
                    <p className="text-sm text-gray-500 mb-2">Acknowledged:</p>
                    <div className="flex flex-wrap gap-2">
                        {consentItems.map((item) =>
                            consents[item.id] && (
                                <div
                                    key={item.id}
                                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm"
                                >
                                    <Check size={14} />
                                    {item.title}
                                </div>
                            )
                        )}
                    </div>
                </div>
            )}

            {/* Navigation */}
            <div className="flex gap-3">
                {currentIndex > 0 && (
                    <Button
                        variant="outline"
                        onClick={handleBack}
                        className="flex-1"
                    >
                        Back
                    </Button>
                )}

                <Button
                    onClick={handleContinue}
                    disabled={currentItem.required && !isCurrentChecked}
                    className="flex-1"
                >
                    {currentIndex === consentItems.length - 1
                        ? 'Complete & Continue'
                        : isCurrentChecked || !currentItem.required
                            ? 'Next'
                            : 'Acknowledge to Continue'
                    }
                </Button>
            </div>

            {/* Skip optional */}
            {!currentItem.required && !isCurrentChecked && (
                <button
                    type="button"
                    onClick={handleContinue}
                    className="w-full mt-3 text-sm text-gray-500 hover:text-gray-700"
                >
                    Skip this optional consent
                </button>
            )}
        </div>
    );
}
