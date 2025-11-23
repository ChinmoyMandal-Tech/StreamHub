import React, { useState } from 'react';
import { Eye, EyeOff, User, Mail, Lock, ArrowLeft, AwardIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Login({ handleFormSubmit, onSwitchToRegistration, onBack }) {

    const { loading } = useAuth();
    // const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    // const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        userName: '',
        password: '',
    });
    const [mainError, setMainError] = useState("");
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const validatePassword = (password) => {
        if (!password) return 'Password is required';
        if (password.length < 6) return 'Password must be at least 6 characters';
        return "";
    };

    const validateName = (userName) => {
        if (!userName) return 'user name is required';
        if (userName.length < 2) return 'user name must be at least 2 characters';
        return '';
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        // Validate on change if field was touched
        if (touched[name]) {
            validateField(name, value);
        }
    };

    const validateField = (fieldName, value) => {
        let error = '';

        switch (fieldName) {
            case 'userName':
                error = validateName(value);
                break;
            case 'password':
                error = validatePassword(value);
                break;
            default:
                break;
        }

        setErrors(prev => ({ ...prev, [fieldName]: error }));
        return error;
    };

    const validateForm = () => {
        const newErrors = {};
        newErrors.userName = validateName(formData.userName);
        newErrors.password = validatePassword(formData.password);

        setErrors(newErrors);
        setTouched({
            userName: true,
            password: true
        });

        // Check if there are any errors
        return !Object.values(newErrors).some(error => error !== '');
    };

    const handleSubmit = async () => {
        if (!validateForm()) {
            return;
        }

        const result = await handleFormSubmit(formData);
        if (result.success) {
            setFormData({
                userName: '',
                password: ''
            });
        }
        else {
            setMainError(result.error)
        }

    };


    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Card */}
                <div className="bg-white rounded-2xl shadow-xl p-8 transform transition-all duration-500">
                    {/* Header */}
                    <div onClick={onBack} className='flex items-center cursor-pointer group'>
                        <ArrowLeft className='' />
                        <span className="hidden group-hover:block duration-700 transition-transform ml-2">Back to Home</span>
                    </div>
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-4">
                            <User className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-800">
                            Welcome Back
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Sign in to continue
                        </p>
                        {mainError && (
                            <p className="text-red-500 text-sm mt-1">{mainError}</p>
                        )}
                    </div>
                    {/* Form */}
                    <div className="space-y-5">

                        {/* userName Field */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                User name
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    name="userName"
                                    value={formData.userName}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="Enter your user name or email"
                                />
                            </div>
                            {touched.userName && errors.userName && (
                                <p className="text-red-500 text-sm mt-1">{errors.userName}</p>
                            )}

                        </div>

                        {/* Password Field */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="Enter your password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                    ) : (
                                        <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                    )}
                                </button>
                            </div>
                            {touched.password && errors.password && (
                                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                            )}

                        </div>

                        {/* Remember Me & Forgot Password (Login Only) */}
                            <div
                                onClick={() => window.alert("comming soon.")}
                                className="flex items-center justify-between text-sm">
                                <label className="flex items-center">
                                    <input
                                    type="checkbox"
                                    disabled
                                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    <span className="ml-2 text-gray-600">Remember me</span>
                                </label>
                                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                                    Forgot password?
                                </a>
                            </div>
                        

                        {/* Submit Button */}
                        <button
                            onClick={handleSubmit}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
                        >
                            {loading ? "Logining..." : 'Sign In'}

                        </button>
                    </div>

                    {/* Divider */}
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white text-gray-500">Or continue with</span>
                        </div>
                    </div>

                    {/* Social Login */}
                    <div className="grid grid-cols-2 gap-4">
                        <button onClick={() => window.alert("Use manual login or registration process for now")} className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
                            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            <span className="text-sm font-medium text-gray-700">Google</span>
                        </button>
                        <button onClick={() => window.alert("Use manual login or registration process for now")} className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
                            <svg className="w-5 h-5 mr-2" fill="#1877F2" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                            <span className="text-sm font-medium text-gray-700">Facebook</span>
                        </button>
                    </div>

                    {/* Toggle Login/Register */}
                    <div className="mt-6 text-center">
                        <p className="text-gray-600 space-x-1">
                            <span>"Don't have an account? </span>
                            <button
                                type="button"
                                onClick={() => onSwitchToRegistration()}
                                className="text-blue-600 hover:text-blue-700 font-semibold"
                            >
                                Sign up
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;