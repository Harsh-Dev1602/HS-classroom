import { useAuth } from '../Context/AuthProvider';
import Sidebar from './Sidebar.jsx';
import { Outlet } from 'react-router-dom';

function Dashboard() {
    const [authUser] = useAuth();

    return (
        <div
            style={{ height: "calc(100vh - 100px)" }}
            className="w-full overflow-hidden bg-[#f8fafc] flex"
        >
            {/* Desktop Sidebar (w-72) & Mobile Fixed Bottom Navbar */}
            {authUser?.user?.role && (
                <div className="md:w-72 shrink-0">
                    <Sidebar />
                </div>
            )}

            {/* Main Content Area - Extra bottom padding on mobile for fixed bottom nav */}
            <div className="flex-1 min-w-0 overflow-y-auto pb-24 md:pb-6">
                <div className="container mx-auto">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}

export default Dashboard;