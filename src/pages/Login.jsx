import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, CheckSquare } from 'lucide-react';
import { ROLES } from '../config/roles';
import Input from '../components/Input';
import Button from '../components/Button';
import Select from '../components/Select';

const Login = ({ setRole }) => {
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState(ROLES.BRANCH_ADMIN);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (setRole) {
            setRole(selectedRole);
        }
        // Simulate login
        navigate('/dashboard');
    };

    const roleOptions = Object.values(ROLES).map(role => ({ value: role, label: role }));

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-50px] right-[-50px] w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>

            <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-xl shadow-xl p-8 z-10 mx-4 border border-slate-100 dark:border-slate-700">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex justify-center items-center mb-6">
                        <div className="w-12 h-12 bg-[#8e68e5] rounded-xl flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-purple-500/30">
                            N
                        </div>
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                        Welcome to New Gym! 👋
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">
                        Please sign-in to your account
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleLogin} className="space-y-5">
                    
                    <Select
                        label="Select Role (Demo)"
                        options={roleOptions}
                        value={selectedRole}
                        onChange={(val) => setSelectedRole(val)}
                    />

                    <Input
                        label="Email"
                        type="email"
                        placeholder="admin@newgym.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        icon={Mail}
                        autoFocus
                    />

                    <div>
                        <div className="flex justify-between items-center mb-1.5">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
                            <a href="#" className="text-xs font-medium text-[#8e68e5] hover:underline">Forgot Password?</a>
                        </div>
                        <Input
                            type="password"
                            placeholder="············"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            icon={Lock}
                        />
                    </div>

                    <div className="flex items-center gap-2">
                         <input 
                            type="checkbox" 
                            id="remember" 
                            className="w-4 h-4 rounded border-slate-300 text-[#8e68e5] focus:ring-[#8e68e5]"
                        />
                        <label htmlFor="remember" className="text-sm text-slate-600 dark:text-slate-400 cursor-pointer">Remember Me</label>
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                        Sign in
                    </Button>
                </form>

                <div className="mt-6 text-center text-sm">
                    <span className="text-slate-500 dark:text-slate-400">New on our platform? </span>
                    <a href="#" className="text-[#8e68e5] font-medium hover:underline">Create an account</a>
                </div>
            </div>
        </div>
    );
};

export default Login;
