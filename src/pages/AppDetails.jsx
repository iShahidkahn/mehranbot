import React from 'react';
import { useParams, Link } from 'react-router-dom';
import PageLayout from '../components/layout/PageLayout';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { Smartphone, ChevronLeft, Calendar, Clock, ArrowRight } from 'lucide-react';
import { appTrendData } from '../data/mockData';

const AppDetails = () => {
    const { appId } = useParams();

    // Static placeholder for "Instagram"
    const app = {
        name: "Instagram",
        category: "Social",
        time: "1h 25m",
        color: "bg-pink-500",
        description: "Instagram is a photo and video sharing social networking service owned by Meta."
    };

    return (
        <PageLayout>
            <div className="mb-8">
                <Link to="/" className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500 mb-4 transition-colors">
                    <ChevronLeft size={16} className="mr-1" />
                    Back to Dashboard
                </Link>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className={`w-16 h-16 ${app.color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                            <Smartphone size={32} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">{app.name}</h1>
                            <div className="flex items-center gap-2 mt-1">
                                <Badge variant="indigo">{app.category}</Badge>
                                <span className="text-gray-400 text-sm">•</span>
                                <span className="text-sm text-gray-500">Most active: 8:00 PM</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                        <div className="text-right">
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Today's Usage</p>
                            <h2 className="text-2xl font-bold text-gray-900">{app.time}</h2>
                        </div>
                        <div className="h-10 w-px bg-gray-100"></div>
                        <div className="p-2 bg-green-50 text-green-700 rounded-lg">
                            <Clock size={20} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card title="Activity Trend">
                        <div className="h-80 w-full mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={appTrendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis
                                        dataKey="time"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 12 }}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 12 }}
                                    />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="usage"
                                        stroke="#6366f1"
                                        fillOpacity={1}
                                        fill="url(#colorUsage)"
                                        strokeWidth={3}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>

                    <Card title="Insights">
                        <div className="space-y-4">
                            <div className="flex items-start gap-3 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                                <div className="mt-0.5 text-indigo-600">
                                    <Calendar size={18} />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-indigo-900">Peak Usage Pattern</p>
                                    <p className="text-sm text-indigo-700/80">Your usage peaks during evening hours (7 PM - 9 PM) which accounts for 65% of your total app time.</p>
                                </div>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Overall, your usage for {app.name} has increased by 15% compared to last week. Consider setting a daily limit of 45 minutes to stay within your productivity goals.
                            </p>
                        </div>
                    </Card>
                </div>

                <div className="space-y-8">
                    <Card title="App Info">
                        <div className="space-y-6">
                            <div>
                                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">About</p>
                                <p className="text-sm text-gray-700 leading-relaxed">{app.description}</p>
                            </div>
                            <div className="pt-6 border-t border-gray-100">
                                <Button variant="danger" className="w-full">
                                    Set App Limit
                                </Button>
                            </div>
                        </div>
                    </Card>

                    <Card title="Notifications">
                        <div className="space-y-4">
                            {[1, 2, 3].map((n) => (
                                <div key={n} className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600">App alerts</span>
                                    <div className="w-8 h-4 bg-gray-200 rounded-full relative">
                                        <div className="absolute left-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </PageLayout>
    );
};

export default AppDetails;
