import { useState, useEffect } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const steps = [
    "Medical records reviewed",
    "Narrative analyzed",
    "Questionnaire responses processed",
    "Generating diagnostic analysis...",
    "Preparing your results"
];

export default function AssessmentProcessing() {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        // Simulate progress through steps
        if (currentStep < steps.length) {
            const timer = setTimeout(() => {
                setCurrentStep(prev => prev + 1);
            }, 3000); // 3 seconds per step
            return () => clearTimeout(timer);
        } else {
            // Redirect to results after completion
            const redirectTimer = setTimeout(() => {
                navigate('/patient/dashboard');
            }, 1000);
            return () => clearTimeout(redirectTimer);
        }
    }, [currentStep, navigate]);

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
            {/* Logo */}
            <div className="mb-12 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/20">
                    <span className="text-white font-bold text-lg">S</span>
                </div>
                <span className="font-bold text-2xl text-slate-800 tracking-tight">
                    Spine<span className="text-teal-600">Sense</span>
                </span>
            </div>

            {/* Animation Placeholder */}
            <div className="relative mb-12">
                {/* Pulsing circles */}
                <div className="absolute inset-0 bg-teal-500 rounded-full opacity-20 animate-ping"></div>
                <div className="relative w-24 h-24 bg-white rounded-full flex items-center justify-center border-4 border-teal-100 shadow-xl">
                    <Loader2 size={48} className="text-teal-600 animate-spin" />
                </div>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 mb-2">Analyzing Your Assessment...</h1>
            <p className="text-gray-500 mb-8">Estimated time: 15-30 seconds</p>

            {/* Progress Steps */}
            <div className="w-full max-w-md space-y-4">
                {steps.map((step, index) => {
                    const isCompleted = index < currentStep;
                    const isCurrent = index === currentStep;
                    const isPending = index > currentStep;

                    return (
                        <div
                            key={index}
                            className={`flex items-center gap-4 transition-all duration-500 ${isPending ? 'opacity-40' : 'opacity-100'}`}
                        >
                            <div className={`
                                w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors duration-300
                                ${isCompleted
                                    ? 'bg-teal-500 border-teal-500 text-white'
                                    : isCurrent
                                        ? 'border-teal-500 text-teal-500'
                                        : 'border-gray-200 text-transparent'}
                            `}>
                                {isCompleted && <Check size={14} strokeWidth={3} />}
                                {isCurrent && <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />}
                            </div>
                            <span className={`font-medium ${isCurrent ? 'text-teal-700' : 'text-gray-700'}`}>
                                {step}
                            </span>
                        </div>
                    );
                })}
            </div>

            <div className="mt-12 text-center">
                <p className="text-sm text-gray-400">
                    We'll email you when results are ready
                </p>
            </div>
        </div>
    );
}
