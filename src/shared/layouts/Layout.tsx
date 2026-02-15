
import { Outlet } from 'react-router-dom';

export default function Layout() {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="bg-white border-b border-gray-200 h-16 flex items-center px-6">
                <h1 className="text-xl font-heading font-bold text-primary">SpineSense</h1>
            </header>
            <main className="flex-1 bg-gray-50 p-6">
                <Outlet />
            </main>
        </div>
    );
}
