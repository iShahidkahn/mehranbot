import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Card from '../ui/Card';

const StatCard = ({ label, value, change, status, ratio }) => {
    return (
        <Card className="hover:shadow-md transition-shadow">
            <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-500">{label}</span>
                <div className="flex items-end justify-between mt-1">
                    <h2 className="text-2xl font-bold text-gray-900">{value}</h2>
                    {change && (
                        <div className={`flex items-center text-xs font-semibold ${status === 'up' ? 'text-red-600' : 'text-green-600'}`}>
                            {status === 'up' ? <TrendingUp size={14} className="mr-1" /> : <TrendingDown size={14} className="mr-1" />}
                            {change}
                        </div>
                    )}
                </div>
                {ratio !== undefined && (
                    <div className="mt-4">
                        <div className="w-full bg-gray-100 rounded-full h-1.5">
                            <div
                                className="bg-indigo-600 h-1.5 rounded-full"
                                style={{ width: `${ratio}%` }}
                            ></div>
                        </div>
                    </div>
                )}
            </div>
        </Card>
    );
};

export default StatCard;
