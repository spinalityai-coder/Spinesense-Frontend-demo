import { ReactNode, useState } from 'react';
import { NavLink, useLocation, Outlet } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Calendar,
    FileText,
    Image,
    Building2,
    UserCog,
    Bell,
    Search,
    ChevronLeft,
    ChevronRight,
    Inbox,
    Menu
} from 'lucide-react';
import Breadcrumbs from '../../components/shared/Breadcrumbs';

interface ProviderLayoutProps {
    children?: ReactNode;
}

const mainNavItems = [
    { to: '/provider/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/provider/referrals', icon: Inbox, label: 'Referrals' },
    { to: '/provider/patients', icon: Users, label: 'Patients' },
    { to: '/provider/schedule', icon: Calendar, label: 'Schedule' },
    { to: '/provider/notes', icon: FileText, label: 'Notes' },
    { to: '/provider/imaging/mock-study-id', icon: Image, label: 'Imaging' },
];

const adminNavItems = [
    { to: '/provider/practice', icon: Building2, label: 'Practice' },
    { to: '/provider/staff', icon: UserCog, label: 'Staff' },
];

export function ProviderLayout({ children }: ProviderLayoutProps) {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    const NavItem = ({ to, icon: Icon, label }: { to: string; icon: typeof LayoutDashboard; label: string }) => {
        const isActive = location.pathname === to ||
            (to === '/provider/dashboard' && location.pathname === '/provider');

        return (
            <NavLink
                to={to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${isActive
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                    }`}
            >
                <Icon size={20} />
                {!collapsed && <span className="font-medium">{label}</span>}
            </NavLink>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Mobile Overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed lg:static inset-y-0 left-0 z-50 bg-slate-800 text-white transition-all duration-300 flex flex-col ${collapsed ? 'w-16' : 'w-64'
                    } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
            >
                {/* Logo */}
                <div className={`p-4 border-b border-slate-700 flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
                    <div className="w-9 h-9 bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">S</span>
                    </div>
                    {!collapsed && (
                        <div>
                            <div className="font-semibold text-white">SpineSense</div>
                            <div className="text-xs text-slate-400">Pro Platform</div>
                        </div>
                    )}
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
                    {mainNavItems.map((item) => (
                        <NavItem key={item.to} {...item} />
                    ))}

                    {/* Admin Section */}
                    {!collapsed && (
                        <div className="pt-4 mt-4 border-t border-slate-700">
                            <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                Admin
                            </div>
                        </div>
                    )}
                    {collapsed && <div className="pt-4 mt-4 border-t border-slate-700" />}

                    {adminNavItems.map((item) => (
                        <NavItem key={item.to} {...item} />
                    ))}
                </nav>

                {/* Collapse Toggle */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="hidden lg:flex items-center justify-center p-3 border-t border-slate-700 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                >
                    {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top Bar */}
                <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 lg:px-6 py-3 flex items-center justify-between gap-4">
                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileOpen(true)}
                        className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                    >
                        <Menu size={22} />
                    </button>

                    {/* Search */}
                    <div className="flex-1 max-w-md">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search patients, notes..."
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="flex items-center gap-4">
                        {/* Notifications */}
                        <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-1 right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-xs font-semibold rounded-full flex items-center justify-center px-1">
                                7
                            </span>
                        </button>

                        {/* User */}
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                MT
                            </div>
                            <div className="hidden sm:block">
                                <div className="text-sm font-medium text-gray-800">Dr. Torres</div>
                                <div className="text-xs text-gray-500">Spine Surgeon</div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-4 lg:p-6 animate-fade-in">
                    <Breadcrumbs />
                    {children || <Outlet />}
                </main>
            </div>
        </div>
    );
}

export default ProviderLayout;
