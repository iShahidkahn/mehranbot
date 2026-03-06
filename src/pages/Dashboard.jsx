import React from 'react';
import PageLayout from '../components/layout/PageLayout';
import StatCard from '../components/dashboard/StatCard';
import { WeeklyBarChart, CategoryPieChart } from '../components/dashboard/UsageCharts';
import AppUsageList from '../components/dashboard/AppUsageList';
import { dailyStats, appUsage, weeklyChartData, categoryChartData } from '../data/mockData';
import { PlusCircle } from 'lucide-react';
import Button from '../components/ui/Button';

const Dashboard = () => {
    return (
        <PageLayout>
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-500">Overview of your screen time today.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="secondary" className="gap-2">
                        Download Report
                    </Button>
                    <Button className="gap-2">
                        <PlusCircle size={18} />
                        Add Limit
                    </Button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {dailyStats.map((stat) => (
                    <StatCard key={stat.label} {...stat} />
                ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2">
                    <WeeklyBarChart data={weeklyChartData} />
                </div>
                <div>
                    <CategoryPieChart data={categoryChartData} />
                </div>
            </div>

            {/* Table/List Section */}
            <div className="grid grid-cols-1 gap-6">
                <AppUsageList apps={appUsage} />
            </div>
        </PageLayout>
    );
};

export default Dashboard;
