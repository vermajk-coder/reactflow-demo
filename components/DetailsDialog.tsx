import React from 'react';
import { X } from 'lucide-react';

interface DetailsDialogProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    data: Record<string, any>;
}

export const DetailsDialog = ({ isOpen, onClose, title, data }: DetailsDialogProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
            <div
                className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
            >
                <div className="flex items-center justify-between px-4 py-3 border-b bg-gray-50">
                    <h3 className="font-semibold text-gray-900">{title}</h3>
                    <button
                        onClick={onClose}
                        className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>
                <div className="p-4 space-y-3">
                    {Object.entries(data).map(([key, value]) => {
                        // Skip internal React Flow properties or complex objects if needed
                        if (typeof value === 'object' && value !== null) return null;

                        return (
                            <div key={key} className="flex flex-col">
                                <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{key}</span>
                                <span className="text-sm text-gray-900">{String(value)}</span>
                            </div>
                        );
                    })}
                    {Object.keys(data).length === 0 && (
                        <p className="text-gray-500 italic">No details available.</p>
                    )}
                </div>
            </div>
        </div>
    );
};
