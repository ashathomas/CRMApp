import { useEffect, useState } from 'react';

const initialForm = {
    name: '',
    email: '',
    phone: '',
    company: '',
    address: ''
};

const CustomerForm = ({ customer, onSubmit, onCancel, loading }) => {
    const [formData, setFormData] = useState(initialForm);
    const [error, setError] = useState('');

    useEffect(() => {
        if (customer) {
            setFormData({
                name: customer.name || '',
                email: customer.email || '',
                phone: customer.phone || '',
                company: customer.company || '',
                address: customer.address || ''
            });
        } else {
            setFormData(initialForm);
        }

        setError('');
    }, [customer]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const values = Object.values(formData);

        if (values.some(value => !value.trim())) {
            setError('Please fill in all fields.');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            setError('Please enter a valid email address.');
            return;
        }

        if (!/^[0-9+\-\s()]{7,20}$/.test(formData.phone.trim())) {
            setError('Please enter a valid phone number.');
            return;
        }

        onSubmit(formData);
    };

    const fields = [
        {
            name: 'name',
            label: 'Customer Name',
            placeholder: 'Enter customer name',
            type: 'text'
        },
        {
            name: 'email',
            label: 'Email Address',
            placeholder: 'customer@example.com',
            type: 'email'
        },
        {
            name: 'phone',
            label: 'Phone Number',
            placeholder: '+91 9876543210',
            type: 'tel'
        },
        {
            name: 'company',
            label: 'Company',
            placeholder: 'Enter company name',
            type: 'text'
        },
        {
            name: 'address',
            label: 'Address',
            placeholder: 'Enter customer address',
            type: 'text'
        }
    ];

    return (
        <form onSubmit={handleSubmit} className="space-y-4">

            {error && (
                <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
                    {error}
                </div>
            )}

            {fields.map((field) => (
                <div key={field.name}>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        {field.label}
                    </label>

                    <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition"
                    />
                </div>
            ))}

            <div className="flex gap-3 pt-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="flex-1 border border-slate-200 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white py-2.5 rounded-lg font-medium"
                >
                    {loading
                        ? 'Saving...'
                        : customer
                            ? 'Update Customer'
                            : 'Add Customer'}
                </button>
            </div>

        </form>
    );
};

export default CustomerForm;