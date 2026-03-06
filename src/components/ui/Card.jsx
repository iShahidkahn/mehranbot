import React from 'react';

const Card = ({ children, title, className = '', headerAction }) => {
    return (
        <div className={`bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden ${className}`}>
            {(title || headerAction) && (
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                    {title && <h3 className="font-semibold text-gray-900">{title}</h3>}
                    {headerAction}
                </div>
            )}
            <div className="px-6 py-4">{children}</div>
        </div>
    );
};

export default Card;
