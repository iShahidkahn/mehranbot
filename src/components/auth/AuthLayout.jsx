import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const AuthLayout = ({ children, title, subtitle, footer }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
                <div className="mx-auto h-12 w-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl">
                    S
                </div>
                <h2 className="mt-6 text-3xl font-extrabold text-gray-900">{title}</h2>
                <p className="mt-2 text-sm text-gray-600">
                    {subtitle}
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <Card className="px-10 py-8">
                    {children}
                    {footer && (
                        <div className="mt-6 text-center text-sm text-gray-600">
                            {footer}
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
};

export default AuthLayout;
