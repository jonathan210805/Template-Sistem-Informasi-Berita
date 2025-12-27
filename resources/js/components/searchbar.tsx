import React from 'react';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, placeholder }) => {
    return (
        <div className="mb-6 flex w-full max-w-md items-center rounded-lg border border-gray-300 bg-white px-3 py-2 text-black shadow-sm">
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder || 'Cari berita...'}
                className="w-full border-none bg-transparent text-sm focus:outline-none"
            />
        </div>
    );
};

export default SearchBar;
