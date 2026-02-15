import { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';

interface AuthLayoutProps {
    children?: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-700 to-teal-700 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                            <span className="text-2xl font-bold bg-gradient-to-br from-teal-500 to-teal-600 bg-clip-text text-transparent">
                                S
                            </span>
                        </div>
                    </div>
                    <h1 className="text-2xl font-bold text-white">
                        Spine<span className="text-teal-400">Sense</span>
                    </h1>
                    <p className="text-slate-300 text-sm mt-1">
                        AI-Assisted Spine Care Platform
                    </p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-xl shadow-xl p-6 sm:p-8">
                    {children || <Outlet />}
                </div>

                {/* Footer */}
                <p className="text-center text-slate-400 text-xs mt-6">
                    © 2026 SpineSense. All rights reserved.
                </p>
            </div>
        </div>
    );
}

export default AuthLayout;
