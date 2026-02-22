import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface AuthInputProps {
    id: string;
    label: string;
    type?: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    icon: React.ReactNode;
    /** If true, renders a toggle button for password visibility */
    isPassword?: boolean;
    showPassword?: boolean;
    onTogglePassword?: () => void;
}

export function AuthInput({
    id,
    label,
    type = 'text',
    value,
    onChange,
    placeholder,
    icon,
    isPassword,
    showPassword,
    onTogglePassword,
}: AuthInputProps) {
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    return (
        <div>
            <label className="text-xs font-bold text-nature-600 uppercase tracking-wider mb-2 block">
                {label}
            </label>
            <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-400">
                    {icon}
                </span>
                <input
                    id={id}
                    type={inputType}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className={`w-full pl-12 ${isPassword ? 'pr-12' : 'pr-4'} py-3.5 rounded-2xl bg-nature-50/80 border border-nature-200 text-nature-900 text-sm placeholder-nature-400 focus:outline-none focus:ring-2 focus:ring-nature-500/40 focus:border-nature-400 transition-all`}
                />
                {isPassword && onTogglePassword && (
                    <button
                        type="button"
                        onClick={onTogglePassword}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-nature-400 hover:text-nature-600 transition-colors"
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                )}
            </div>
        </div>
    );
}
