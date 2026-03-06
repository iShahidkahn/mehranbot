import React from 'react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { Smartphone } from 'lucide-react';

const AppUsageList = ({ apps }) => {
    return (
        <Card title="Top Used Apps">
            <div className="divide-y divide-gray-100">
                {apps.map((app) => (
                    <div key={app.id} className="py-4 flex items-center justify-between first:pt-0 last:pb-0 group cursor-pointer">
                        <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 ${app.icon_color} rounded-xl flex items-center justify-center text-white`}>
                                <Smartphone size={18} />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{app.name}</p>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-500">{app.category}</span>
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-gray-900">{app.time}</p>
                            <Badge variant="neutral" className="mt-0.5">Today</Badge>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default AppUsageList;
