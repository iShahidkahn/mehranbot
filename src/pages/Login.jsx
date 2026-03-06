import React from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const Login = () => {
    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to your account to continue"
            footer={
                <>
                    Don't have an account?{' '}
                    <Link to="/signup" className="font-medium text-indigo-600 hover:text-indigo-500">
                        Sign up
                    </Link>
                </>
            }
        >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <Input
                    label="Email address"
                    type="email"
                    placeholder="name@example.com"
                    required
                />
                <Input
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    required
                />

                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <input
                            id="remember_me"
                            name="remember_me"
                            type="checkbox"
                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                        />
                        <label htmlFor="remember_me" className="ml-2 block text-sm text-gray-900">
                            Remember me
                        </label>
                    </div>

                    <div className="text-sm">
                        <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">
                            Forgot your password?
                        </a>
                    </div>
                </div>

                <Button className="w-full" type="submit">
                    Sign in
                </Button>
            </form>
        </AuthLayout>
    );
};

export default Login;
