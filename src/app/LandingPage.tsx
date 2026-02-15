import { Link } from 'react-router-dom';
import { User, Stethoscope, ArrowRight } from 'lucide-react';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col items-center justify-center p-4">
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-2xl mb-6 shadow-lg shadow-secondary/20">
                    <span className="text-white text-3xl font-bold font-heading">S</span>
                </div>
                <h1 className="text-5xl font-heading font-bold text-white mb-4 tracking-tight">
                    SpineSense
                </h1>
                <p className="text-xl text-slate-300 font-light tracking-wide">
                    AI-Assisted Spine Care Platform
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
                {/* Patient Portal Card */}
                <Link
                    to="/patient/dashboard"
                    className="group relative overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-secondary/20"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <User className="w-32 h-32 text-secondary" />
                    </div>
                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors text-secondary">
                            <User className="w-6 h-6" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Patient Portal</h2>
                        <p className="text-slate-400 mb-6">
                            View your assessment results, track your recovery, and understand your spine health journey.
                        </p>
                        <div className="flex items-center text-secondary font-medium group-hover:translate-x-1 transition-transform">
                            Enter Portal <ArrowRight className="w-4 h-4 ml-2" />
                        </div>
                    </div>
                </Link>

                {/* Provider Platform Card */}
                <Link
                    to="/provider/dashboard"
                    className="group relative overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/50"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Stethoscope className="w-32 h-32 text-blue-400" />
                    </div>
                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors text-blue-400">
                            <Stethoscope className="w-6 h-6" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Provider Platform</h2>
                        <p className="text-slate-400 mb-6">
                            Review patient cases, analyze surgical candidates, and manage your spine practice.
                        </p>
                        <div className="flex items-center text-blue-400 font-medium group-hover:translate-x-1 transition-transform">
                            Access Platform <ArrowRight className="w-4 h-4 ml-2" />
                        </div>
                    </div>
                </Link>
            </div>

            <div className="mt-12 text-slate-500 text-sm">
                © 2026 Sense Medical. secure • compliant • intelligent
            </div>
        </div>
    );
}
