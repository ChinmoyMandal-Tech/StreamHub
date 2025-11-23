import Login from "./Login";
import Registration from "./Registration";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import React from 'react';
import {
    Shield,
    Zap,
    Users,
    Globe
} from 'lucide-react';

function Welcome() {
    const { user, register, login } = useAuth();
    const [page, setPage] = useState("welcome");

    useEffect(()=>{console.log(page)},[page])

    const handleFormSubmit = async (formData) => {
        let result;
            if (page === "register") {
                result = await register(formData)
                if (result.success) {
                    setPage("login"); 
                }
                return result;
            } else if (page === "login") {
                result = await login(formData);
                return result;
            }
    }

    const features = [
        {
            icon: Shield,
            title: 'Secure & Safe',
            description: 'Your data is protected with enterprise-grade security'
        },
        {
            icon: Zap,
            title: 'Lightning Fast',
            description: 'Experience blazing fast performance and reliability'
        },
        {
            icon: Users,
            title: 'Collaborative',
            description: 'Work together seamlessly with your team'
        },
        {
            icon: Globe,
            title: 'Global Access',
            description: 'Access your account from anywhere in the world'
        }
    ];

    if (user) return null;
    if (page === "welcome") return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
            {/* Navigation */}
            <nav className="bg-white/10 backdrop-blur-md border-b border-white/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-2">
                            <div className="bg-white rounded-lg p-2">
                                <Shield className="h-6 w-6 text-indigo-600" />
                            </div>
                            <span className="text-white text-xl font-bold">StreamHub</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => setPage('login')}
                                className="text-white hover:text-gray-200 px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer">
                                Sign In
                            </button>
                            <button
                                onClick={() => setPage('register')}
                                className="bg-white text-indigo-600 hover:bg-gray-100 px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 cursor-pointer">
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                        Welcome to the Future
                        <br />
                        <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
                            of Learning & Entertainment
                        </span>
                    </h1>
                    <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
                        Join thousands of viewers exploring knowledge and stories. Start watching in seconds.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => setPage('register')}
                            className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl cursor-pointer"
                        >
                            Create new account
                        </button>
                        <button
                            onClick={() => setPage('login')}
                            className="bg-indigo-500/30 backdrop-blur-sm text-white  hover:scale-105 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 border-2 border-white/30 cursor-pointer"
                        >
                            Sign In
                        </button>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                            <div className="bg-white rounded-xl p-3 w-fit mb-4">
                                <feature.icon className="h-6 w-6 text-indigo-600" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                            <p className="text-white/80">{feature.description}</p>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
    
    return (
        <>
            {page === "login" && <Login
                handleFormSubmit={handleFormSubmit}
                onSwitchToRegistration={() => setPage("register")}
                onBack={() => setPage("welcome")} />}
            
            {page === "register" && <Registration
                handleFormSubmit={handleFormSubmit}
                onSwitchToLogin={() => setPage("login")}
                onBack={() => setPage("welcome")} />}

        
        </>
 )
}

export default Welcome;