import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const routeNameMap: Record<string, string> = {
    'provider': 'Provider',
    'dashboard': 'Dashboard',
    'patients': 'Patients',
    'referrals': 'Referrals',
    'practice': 'Practice',
    'staff': 'Staff',
    'schedule': 'Schedule',
    'notes': 'Notes',
    'imaging': 'Imaging',
    'visit': 'Visit',
    'prior-auth': 'Prior Authorization',
    'work-note': 'Work Note',
};

export default function Breadcrumbs() {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    // Don't show breadcrumbs on dashboard or if clear
    if (location.pathname === '/provider/dashboard' || pathnames.length === 0) {
        return null;
    }

    return (
        <nav className="flex items-center text-sm text-gray-500 mb-4">
            <Link to="/provider/dashboard" className="hover:text-teal-600 transition-colors flex items-center">
                <Home size={14} className="mr-1" />
                Home
            </Link>
            {pathnames.map((value, index) => {
                const to = `/${pathnames.slice(0, index + 1).join('/')}`;
                const isLast = index === pathnames.length - 1;

                // Skip "provider" as we have Home
                if (value === 'provider') return null;

                // Decipher name
                let name = routeNameMap[value] || value;
                // If it's an ID (simple check), make it look nice
                if (value.length > 20 || !isNaN(Number(value))) {
                    name = 'Details';
                }
                // Capitalize if not in map
                if (!routeNameMap[value] && name === value) {
                    name = value.charAt(0).toUpperCase() + value.slice(1);
                }

                return (
                    <div key={to} className="flex items-center">
                        <ChevronRight size={14} className="mx-1 text-gray-400" />
                        {isLast ? (
                            <span className="font-medium text-gray-800">{name}</span>
                        ) : (
                            <Link to={to} className="hover:text-teal-600 transition-colors">
                                {name}
                            </Link>
                        )}
                    </div>
                );
            })}
        </nav>
    );
}
