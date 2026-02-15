
import { TriangleAlert, Phone, Ambulance, Stethoscope, CheckCircle2 } from 'lucide-react';

import { Card } from '../../shared/components/Card';
import { useNavigate } from 'react-router-dom';

export default function RedFlagAlert() {
    const navigate = useNavigate();

    const handleDismiss = () => {
        // In a real app, we might log that the user acknowledged the warning
        navigate('/patient/dashboard');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Urgent Header */}
            <div className="bg-gradient-to-b from-red-600 to-red-700 pt-12 pb-24 px-4 text-center">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border-2 border-white/20">
                        <TriangleAlert size={48} className="text-white" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        IMPORTANT: Your Symptoms Require Immediate Attention
                    </h1>
                    <p className="text-red-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Based on your responses, you may be experiencing symptoms that require urgent medical evaluation.
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 max-w-4xl mx-auto w-full px-4 -mt-16 pb-12">
                <Card className="p-8 shadow-xl border-t-4 border-t-red-500 mb-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <TriangleAlert size={24} className="text-red-600 mr-2" />
                        Detected Red Flags
                    </h2>
                    <div className="bg-red-50 border border-red-100 rounded-lg p-5 mb-8">
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                <span className="w-2 h-2 rounded-full bg-red-500 mt-2 mr-3 flex-shrink-0" />
                                <span className="text-gray-800 font-medium text-lg">Progressive or severe leg weakness</span>
                            </li>
                            <li className="flex items-start">
                                <span className="w-2 h-2 rounded-full bg-red-500 mt-2 mr-3 flex-shrink-0" />
                                <span className="text-gray-800 font-medium text-lg">Difficulty with bladder or bowel control</span>
                            </li>
                        </ul>
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 mb-5">Recommended Actions</h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                        {/* 911 Card */}
                        <div className="border-2 border-red-500 rounded-xl p-6 bg-white hover:bg-red-50 transition-colors cursor-pointer group flex flex-col items-center text-center">
                            <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-4 group-hover:bg-red-200 transition-colors">
                                <Phone size={32} />
                            </div>
                            <h4 className="font-bold text-red-600 text-3xl mb-1">911</h4>
                            <p className="text-sm text-gray-600 font-medium">
                                Call if you cannot walk or have lost bowel/bladder control
                            </p>
                        </div>

                        {/* ER Card */}
                        <div className="border border-gray-200 rounded-xl p-6 bg-white hover:border-red-300 hover:bg-gray-50 transition-all cursor-pointer group flex flex-col items-center text-center">
                            <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                                <Ambulance size={32} />
                            </div>
                            <h4 className="font-bold text-gray-900 text-lg mb-2">Emergency Room</h4>
                            <p className="text-sm text-gray-600">
                                Go to the nearest Emergency Room immediately
                            </p>
                        </div>

                        {/* Doctor Card */}
                        <div className="border border-gray-200 rounded-xl p-6 bg-white hover:border-teal-300 hover:bg-gray-50 transition-all cursor-pointer group flex flex-col items-center text-center">
                            <div className="w-16 h-16 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mb-4 group-hover:bg-teal-200 transition-colors">
                                <Stethoscope size={32} />
                            </div>
                            <h4 className="font-bold text-gray-900 text-lg mb-2">Call Doctor</h4>
                            <p className="text-sm text-gray-600">
                                Contact your spine specialist or primary care physician
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-center">
                        <button
                            onClick={handleDismiss}
                            className="text-gray-500 hover:text-gray-700 font-medium text-sm flex items-center py-2 px-4 rounded hover:bg-gray-100 transition-colors"
                        >
                            <CheckCircle2 size={16} className="mr-2" />
                            I understand the urgency
                        </button>
                    </div>
                </Card>

                <p className="text-center text-gray-400 text-sm">
                    SpineSense provides information, not medical advice. Only a doctor can diagnose you.
                </p>
            </div>
        </div>
    );
}
