import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const successMessage = location.state?.message;

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.email.trim() || !formData.password) {
            return setError('Please enter email and password');
        }

        try {
            setLoading(true);

            const response = await api.post('/auth/login', {
                email: formData.email.trim().toLowerCase(),
                password: formData.password
            });

            const { token, user } = response.data;

            login(user, token);

            navigate('/dashboard');

        } catch (err) {
            setError(
                err.response?.data?.message || 'Login failed'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-slate-50">

            {/* Left Section */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-violet-700 via-purple-700 to-indigo-800 text-white flex-col justify-center px-16">

                <div className="max-w-lg">
                    <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center text-3xl font-bold mb-8">
                        C
                    </div>

                    <h1 className="text-5xl font-bold leading-tight mb-6">
                        Welcome back.
                        <br />
                        Your business,
                        <br />
                        all in one place.
                    </h1>

                    <p className="text-violet-100 text-lg leading-8">
                        Manage your contacts, stay organized and
                        build meaningful relationships with your
                        customers.
                    </p>
                </div>

            </div>

            {/* Right Section */}
            <div className="flex-1 flex items-center justify-center px-6 py-12">

                <div className="w-full max-w-md">

                    <div className="lg:hidden flex items-center gap-2 mb-8">
                        <div className="bg-violet-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xl">
                            C
                        </div>
                        <span className="font-bold text-xl">ConnectCRM</span>
                    </div>

                    <h2 className="text-3xl font-bold text-slate-800">
                        Sign in to your account
                    </h2>

                    <p className="text-slate-500 mt-2 mb-8">
                        Enter your credentials to continue.
                    </p>

                    {successMessage && (
                        <div className="mb-5 p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm">
                            {successMessage}
                        </div>
                    )}

                    {error && (
                        <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="block text-sm font-medium mb-2 text-slate-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2 text-slate-700">
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-500"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white py-3 rounded-xl font-semibold transition"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>

                    </form>

                    <p className="text-center text-sm text-slate-500 mt-7">
                        Don't have an account?{' '}
                        <Link
                            to="/register"
                            className="text-violet-600 font-semibold hover:underline"
                        >
                            Create an account
                        </Link>
                    </p>

                </div>
            </div>

        </div>
    );
};

export default Login;