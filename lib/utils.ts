import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function formatMonth(date: string) {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
