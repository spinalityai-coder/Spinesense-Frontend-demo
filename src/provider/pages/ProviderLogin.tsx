import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Building2, ArrowRight } from 'lucide-react';
import { Button } from '../../shared/components';

export function ProviderLogin() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Mock login - just navigate after short delay
        setTimeout(() => {
            setLoading(false);
            navigate('/provider/dashboard');
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-3 mb-3">
                        <div className="w-14 h-14 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/30">
                            <span className="text-3xl font-bold text-white">S</span>
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-white">
                        Spine<span className="text-teal-400">Sense</span>
                        <span className="text-teal-400 text-lg ml-2 font-semibold">Pro</span>
                    </h1>
                    <p className="text-slate-400 text-sm mt-2">
                        Provider Platform
                    </p>
                </div>

                {/* Card */}
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-2xl p-8">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@practice.com"
                                    className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label className="block text-sm font-medium text-slate-300">
                                    Password
                                </label>
                                <a href="#" className="text-sm text-teal-400 hover:text-teal-300 transition-colors">
                                    Forgot password?
                                </a>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                                    required
                                />
                            </div>
                        </div>

                        {/* Sign In Button */}
                        <Button
                            type="submit"
                            loading={loading}
                            className="w-full py-3 text-base"
                            rightIcon={<ArrowRight size={18} />}
                        >
                            Sign In
                        </Button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-600"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-3 bg-slate-800/50 text-slate-400">or</span>
                        </div>
                    </div>

                    {/* SSO Button */}
                    <button
                        type="button"
                        className="w-full flex items-center justify-center gap-3 px-4 py-3 border-2 border-slate-600 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:border-slate-500 transition-all"
                    >
                        <Building2 size={20} />
                        <span className="font-medium">Institutional SSO</span>
                    </button>

                    {/* Request Access */}
                    <p className="text-center mt-6 text-slate-400 text-sm">
                        Don't have an account?{' '}
                        <Link
                            to="/provider/register"
                            className="text-teal-400 hover:text-teal-300 font-medium transition-colors"
                        >
                            Request Access
                        </Link>
                    </p>
                </div>

                {/* Footer */}
                <p className="text-center text-slate-500 text-xs mt-8">
                    © 2026 SpineSense. All rights reserved.
                    <br />
                    <span className="text-slate-600">For healthcare providers only</span>
                </p>
            </div>
        </div>
    );
}

export default ProviderLogin;
