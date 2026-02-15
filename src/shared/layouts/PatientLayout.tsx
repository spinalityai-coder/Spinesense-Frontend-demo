import { ReactNode } from 'react';
import { NavLink, useLocation, Outlet } from 'react-router-dom';
import { Home, FileText, BookOpen, Search, User, Bell } from 'lucide-react';

interface PatientLayoutProps {
    children?: ReactNode;
}

const navItems = [
    { to: '/patient/dashboard', icon: Home, label: 'Home' },
    { to: '/patient/upload', icon: FileText, label: 'Assessment' },
    { to: '/patient/journal', icon: BookOpen, label: 'Journal' },
    { to: '/patient/search', icon: Search, label: 'Search' },
    { to: '/patient/profile', icon: User, label: 'Profile' },
];

export function PatientLayout({ children }: PatientLayoutProps) {
    const location = useLocation();

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Top Header */}
            <header className="sticky top-0 z-40 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">S</span>
                    </div>
                    <span className="font-semibold text-lg text-slate-800">
                        Spine<span className="text-teal-600">Sense</span>
                    </span>
                </div>

                <button className="relative p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors">
                    <Bell size={22} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto pb-20 px-4 py-4 animate-fade-in">
                {children || <Outlet />}
            </main>

            {/* Bottom Tab Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
                <div className="flex items-center justify-around py-2">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.to ||
                            (item.to === '/patient/dashboard' && location.pathname === '/patient');
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${isActive
                                    ? 'text-teal-600'
                                    : 'text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                                <span className={`text-xs ${isActive ? 'font-semibold' : 'font-medium'}`}>
                                    {item.label}
                                </span>
                            </NavLink>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
}

export default PatientLayout;
