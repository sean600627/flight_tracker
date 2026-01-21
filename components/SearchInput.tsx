'use client';

import { useState } from 'react';

interface SearchInputProps {
    onSearch: (query: string) => void;
    isLoading?: boolean;
}

export default function SearchInput({ onSearch, isLoading }: SearchInputProps) {
    const [value, setValue] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setValue(newValue);
        onSearch(newValue);
    };

    return (
        <div className="w-full max-w-2xl mx-auto relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className={`h-6 w-6 text-slate-400 transaction-colors duration-300 ${isLoading ? 'animate-pulse text-blue-400' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <input
                    type="text"
                    value={value}
                    onChange={handleChange}
                    className="block w-full pl-12 pr-4 py-4 glass-input rounded-xl text-lg placeholder-slate-400 focus:ring-0"
                    placeholder="Enter flight number (e.g., AA123)..."
                />
                {isLoading && (
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                        <div className="w-5 h-5 border-t-2 border-blue-500 rounded-full animate-spin"></div>
                    </div>
                )}
            </div>
        </div>
    );
}
