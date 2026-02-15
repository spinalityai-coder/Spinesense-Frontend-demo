import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Mic, Brain, UserCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../../shared/components';

interface TutorialScreen {
    id: string;
    icon: React.ReactNode;
    iconBg: string;
    title: string;
    description: string;
}

const tutorialScreens: TutorialScreen[] = [
    {
        id: 'upload',
        icon: <Upload className="w-10 h-10 text-teal-600" />,
        iconBg: 'bg-teal-50',
        title: 'Upload Your Records',
        description: 'Securely upload your MRI reports, X-rays, and other spine imaging. Our system can analyze these to help understand your condition better.',
    },
    {
        id: 'voice',
        icon: <Mic className="w-10 h-10 text-amber-600" />,
        iconBg: 'bg-amber-50',
        title: 'Tell Your Story',
        description: 'Describe your symptoms in your own words using voice or text. Share your pain journey, what makes it better or worse, and how it affects your daily life.',
    },
    {
        id: 'assessment',
        icon: <Brain className="w-10 h-10 text-purple-600" />,
        iconBg: 'bg-purple-50',
        title: 'Get Your Assessment',
        description: 'Our AI analyzes your information to create a comprehensive health summary. This educational report helps you understand your condition and prepare for medical consultations.',
    },
    {
        id: 'provider',
        icon: <UserCheck className="w-10 h-10 text-blue-600" />,
        iconBg: 'bg-blue-50',
        title: 'Find Your Provider',
        description: 'Connect with spine specialists in your area. Share your assessment to streamline your first appointment and get the care you need faster.',
    },
];

export default function OnboardingTutorial() {
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0);

    const currentScreen = tutorialScreens[currentIndex];
    const isFirstScreen = currentIndex === 0;
    const isLastScreen = currentIndex === tutorialScreens.length - 1;

    const handleNext = () => {
        if (isLastScreen) {
            navigate('/patient/dashboard');
        } else {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const handlePrev = () => {
        if (!isFirstScreen) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handleSkip = () => {
        navigate('/patient/dashboard');
    };

    const handleDotClick = (index: number) => {
        setCurrentIndex(index);
    };

    return (
        <div className="min-h-full flex flex-col">
            {/* Skip Button */}
            <div className="flex justify-end mb-4">
                <button
                    type="button"
                    onClick={handleSkip}
                    className="text-sm text-gray-500 hover:text-gray-700 font-medium"
                >
                    Skip
                </button>
            </div>

            {/* Tutorial Content */}
            <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
                {/* Illustration Area */}
                <div
                    className={`
                        w-48 h-48 rounded-3xl flex items-center justify-center mb-8
                        ${currentScreen.iconBg}
                        transition-all duration-500 ease-out
                    `}
                >
                    {currentScreen.icon}
                </div>

                {/* Title */}
                <h1 className="text-2xl font-bold text-gray-900 text-center mb-4">
                    {currentScreen.title}
                </h1>

                {/* Description */}
                <p className="text-gray-600 text-center leading-relaxed max-w-sm">
                    {currentScreen.description}
                </p>
            </div>

            {/* Dot Indicators */}
            <div className="flex items-center justify-center gap-2 mb-6">
                {tutorialScreens.map((screen, index) => (
                    <button
                        key={screen.id}
                        type="button"
                        onClick={() => handleDotClick(index)}
                        className={`
                            w-2.5 h-2.5 rounded-full transition-all duration-300
                            ${index === currentIndex
                                ? 'bg-teal-600 scale-125'
                                : 'bg-gray-300 hover:bg-gray-400'
                            }
                        `}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-3 mb-4">
                {!isFirstScreen && (
                    <Button
                        variant="outline"
                        onClick={handlePrev}
                        leftIcon={<ChevronLeft size={18} />}
                        className="flex-1"
                    >
                        Back
                    </Button>
                )}

                <Button
                    onClick={handleNext}
                    rightIcon={!isLastScreen ? <ChevronRight size={18} /> : undefined}
                    className="flex-1"
                >
                    {isLastScreen ? 'Get Started' : 'Next'}
                </Button>
            </div>

            {/* Screen Counter */}
            <p className="text-center text-sm text-gray-400">
                {currentIndex + 1} of {tutorialScreens.length}
            </p>
        </div>
    );
}
