import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Register = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.name.trim()) {
            return setError('Name is required');
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            return setError('Please enter a valid email address');
        }

        if (formData.password.length < 6) {
            return setError('Password must be at least 6 characters');
        }

        try {
            setLoading(true);

            await api.post('/auth/register', {
                name: formData.name.trim(),
                email: formData.email.trim().toLowerCase(),
                password: formData.password
            });

            navigate('/login', {
                state: { message: 'Registration successful! Please login.' }
            });

        } catch (err) {
            setError(
                err.response?.data?.message || 'Registration failed'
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
                        Build better
                        <br />
                        customer relationships.
                    </h1>

                    <p className="text-violet-100 text-lg leading-8">
                        Organize your customers, manage your business
                        contacts and keep everything in one place
                        with ConnectCRM.
                    </p>

                    <div className="mt-10 flex gap-3 items-center">
                        <div className="flex -space-x-3">
                            <div className="w-10 h-10 rounded-full bg-orange-300 border-2 border-violet-700 flex items-center justify-center text-slate-800 font-bold">A</div>
                            <div className="w-10 h-10 rounded-full bg-pink-300 border-2 border-violet-700 flex items-center justify-center text-slate-800 font-bold">J</div>
                            <div className="w-10 h-10 rounded-full bg-blue-300 border-2 border-violet-700 flex items-center justify-center text-slate-800 font-bold">M</div>
                        </div>
                        <p className="text-sm text-violet-100">
                            Keep your customer relationships organized.
                        </p>
                    </div>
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

                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-slate-800">
                            Create your account
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Start managing your customers today.
                        </p>
                    </div>

                    {error && (
                        <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="block text-sm font-medium mb-2 text-slate-700">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                                required
                            />
                        </div>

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
                                placeholder="Create a password"
                                className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-500"
                                minLength={6}
                                required
                            />

                            <p className="text-xs text-slate-400 mt-2">
                                Password must contain at least 6 characters.
                            </p>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white py-3 rounded-xl font-semibold transition"
                        >
                            {loading ? 'Creating account...' : 'Create Account'}
                        </button>

                    </form>

                    <p className="text-center text-sm text-slate-500 mt-7">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="text-violet-600 font-semibold hover:underline"
                        >
                            Sign in
                        </Link>
                    </p>

                </div>
            </div>

        </div>
    );
};

export default Register;