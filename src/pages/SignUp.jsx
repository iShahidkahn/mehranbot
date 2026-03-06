import React from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const SignUp = () => {
    return (
        <AuthLayout
            title="Create an account"
            subtitle="Start tracking your screen time today"
            footer={
                <>
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
                        Log in
                    </Link>
                </>
            }
        >
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <Input
                    label="Full Name"
                    type="text"
                    placeholder="John Doe"
                    required
                />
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
                <Input
                    label="Confirm Password"
                    type="password"
                    placeholder="••••••••"
                    required
                />

                <Button className="w-full mt-6" type="submit">
                    Create account
                </Button>
            </form>
        </AuthLayout>
    );
};

export default SignUp;
