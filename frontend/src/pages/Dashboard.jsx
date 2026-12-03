
import { useEffect, useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import CustomerForm from '../components/CustomerForm';
import api from '../services/api';

const Dashboard = () => {
    const [customers, setCustomers] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Fetch customers from backend
    const fetchCustomers = async () => {
        try {
            setFetchLoading(true);
            setError('');

            const response = await api.get('/customers');

            setCustomers(response.data.customers || []);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to fetch customers'
            );
        } finally {
            setFetchLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    // Search customers
    const filteredCustomers = useMemo(() => {
        const keyword = search.toLowerCase().trim();

        if (!keyword) return customers;

        return customers.filter(customer =>
            [
                customer.name,
                customer.email,
                customer.phone,
                customer.company,
                customer.address
            ].some(value =>
                value?.toLowerCase().includes(keyword)
            )
        );
    }, [customers, search]);

    // Add or update customer
    const handleSubmit = async (formData) => {
        try {
            setLoading(true);
            setError('');
            setSuccess('');

            if (selectedCustomer) {
                await api.put(
                    `/customers/${selectedCustomer._id}`,
                    formData
                );

                setSuccess('Customer updated successfully!');
            } else {
                await api.post('/customers', formData);

                setSuccess('Customer added successfully!');
            }

            setShowForm(false);
            setSelectedCustomer(null);

            await fetchCustomers();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to save customer'
            );
        } finally {
            setLoading(false);
        }
    };

    // Open add form
    const handleAdd = () => {
        setSelectedCustomer(null);
        setShowForm(true);
        setError('');
        setSuccess('');
    };

    // Open edit form
    const handleEdit = (customer) => {
        setSelectedCustomer(customer);
        setShowForm(true);
        setError('');
        setSuccess('');
    };

    // Delete customer
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this customer?'
        );

        if (!confirmed) return;

        try {
            setError('');
            setSuccess('');

            await api.delete(`/customers/${id}`);

            setSuccess('Customer deleted successfully!');

            await fetchCustomers();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to delete customer'
            );
        }
    };

    const closeForm = () => {
        setShowForm(false);
        setSelectedCustomer(null);
    };

    return (
        <div className="min-h-screen bg-slate-50">

            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

                    <div>
                        <p className="text-sm text-violet-600 font-semibold mb-1">
                            CUSTOMER MANAGEMENT
                        </p>

                        <h1 className="text-3xl font-bold text-slate-800">
                            Customers
                        </h1>

                        <p className="text-slate-500 mt-1">
                            Manage and organize your customer information.
                        </p>
                    </div>

                    <button
                        onClick={handleAdd}
                        className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-3 rounded-xl font-medium shadow-sm transition flex items-center justify-center gap-2"
                    >
                        <span className="text-xl">+</span>
                        Add Customer
                    </button>

                </div>

                {/* Alerts */}
                {error && (
                    <div className="mb-5 bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl text-sm">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mb-5 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-sm">
                        {success}
                    </div>
                )}

                {/* Stats Card */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500 font-medium">
                                    Total Customers
                                </p>

                                <h2 className="text-3xl font-bold text-slate-800 mt-2">
                                    {customers.length}
                                </h2>
                            </div>

                            <div className="w-12 h-12 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center text-2xl">
                                ♙
                            </div>
                        </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500 font-medium">
                                    Companies
                                </p>

                                <h2 className="text-3xl font-bold text-slate-800 mt-2">
                                    {new Set(customers.map(c => c.company.toLowerCase())).size}
                                </h2>
                            </div>

                            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl">
                                ▣
                            </div>
                        </div>
                    </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-slate-500 font-medium">
                            Recent Customers
                        </p>

                        <h2 className="text-3xl font-bold text-slate-800 mt-2">
                            {customers.slice(0, 5).length}
                        </h2>
                    </div>

                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl">
                        ✓
                    </div>
                </div>
            </div>

                </div>

                {/* Customer Table Section */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                    <div className="p-5 sm:p-6 border-b border-slate-200">

                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                            <div>
                                <h2 className="text-lg font-bold text-slate-800">
                                    Customer List
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    {filteredCustomers.length} customers found
                                </p>
                            </div>

                            <div className="relative w-full md:w-80">
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search customers..."
                                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-violet-500"
                                />
                            </div>

                        </div>

                    </div>

                    {/* Loading */}
                    {fetchLoading ? (
                        <div className="py-16 text-center text-slate-500">
                            Loading customers...
                        </div>
                    ) : filteredCustomers.length === 0 ? (
                        <div className="py-16 text-center px-4">
                            <div className="text-4xl mb-3">♙</div>

                            <h3 className="text-lg font-semibold text-slate-700">
                                No customers found
                            </h3>

                            <p className="text-slate-500 text-sm mt-1">
                                Add your first customer to get started.
                            </p>

                            <button
                                onClick={handleAdd}
                                className="mt-5 bg-violet-600 hover:bg-violet-700 text-white px-5 py-2.5 rounded-lg font-medium"
                            >
                                Add Customer
                            </button>
                        </div>
                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full min-w-[850px] text-left">

                                <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold">Customer</th>
                                        <th className="px-6 py-4 font-semibold">Company</th>
                                        <th className="px-6 py-4 font-semibold">Phone</th>
                                        <th className="px-6 py-4 font-semibold">Address</th>
                                        <th className="px-6 py-4 font-semibold text-right">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">

                                    {filteredCustomers.map((customer) => (
                                        <tr
                                            key={customer._id}
                                            className="hover:bg-slate-50 transition"
                                        >

                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">

                                                    <div className="w-10 h-10 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center font-bold">
                                                        {customer.name.charAt(0).toUpperCase()}
                                                    </div>

                                                    <div>
                                                        <p className="font-semibold text-slate-800">
                                                            {customer.name}
                                                        </p>

                                                        <p className="text-sm text-slate-500">
                                                            {customer.email}
                                                        </p>
                                                    </div>

                                                </div>
                                            </td>

                                            <td className="px-6 py-4 text-sm text-slate-700">
                                                {customer.company}
                                            </td>

                                            <td className="px-6 py-4 text-sm text-slate-700">
                                                {customer.phone}
                                            </td>

                                            <td className="px-6 py-4 text-sm text-slate-500 max-w-xs truncate">
                                                {customer.address}
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex justify-end gap-2">

                                                    <button
                                                        onClick={() => handleEdit(customer)}
                                                        className="px-3 py-1.5 text-sm rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 font-medium"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(customer._id)}
                                                        className="px-3 py-1.5 text-sm rounded-lg bg-red-50 text-red-600 hover:bg-red-100 font-medium"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>
                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </main>

            {/* Add/Edit Customer Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">

                    <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">

                        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200">

                            <div>
                                <h2 className="text-xl font-bold text-slate-800">
                                    {selectedCustomer ? 'Edit Customer' : 'Add New Customer'}
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    Enter customer information below.
                                </p>
                            </div>

                            <button
                                onClick={closeForm}
                                className="w-9 h-9 rounded-lg hover:bg-slate-100 text-slate-500 text-xl"
                            >
                                ×
                            </button>

                        </div>

                        <div className="p-6">
                            <CustomerForm
                                customer={selectedCustomer}
                                onSubmit={handleSubmit}
                                onCancel={closeForm}
                                loading={loading}
                            />
                        </div>

                    </div>

                </div>
            )}

        </div>
    );
};

export default Dashboard;
