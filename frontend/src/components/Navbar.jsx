import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white border-b border-slate-200 px-6 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">

                <div className="flex items-center gap-3">
                    <div className="bg-violet-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xl">
                        C
                    </div>

                    <div>
                        <h1 className="font-bold text-xl text-slate-800">
                            ConnectCRM
                        </h1>
                        <p className="text-xs text-slate-500">
                            Customer Management
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden sm:block text-right">
                        <p className="text-sm font-semibold text-slate-800">
                            {user?.name}
                        </p>
                        <p className="text-xs text-slate-500">
                            Account
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 bg-slate-100 hover:bg-red-50 hover:text-red-600 text-slate-700 rounded-lg text-sm font-medium transition"
                    >
                        Logout
                    </button>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;