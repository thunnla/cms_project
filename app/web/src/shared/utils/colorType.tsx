export function getColorTypeOutline(type: string) {
    switch (type) {
        case 'success':
            return 'border-green-500 text-green-500';
        case 'error':
            return 'border-red-500 text-red-500';
        case 'info':
            return 'border-blue-500 text-blue-500';
        case 'warning':
            return 'border-yellow-500 text-yellow-500';
        default:
            return 'border-gray-500 text-gray-500';
    }
}

export function getColorTypeBackground(type: string) {
    switch (type) {
        case 'success':
            return 'bg-green-100 text-green-600';
        case 'error':
            return 'bg-red-100 text-red-600';
        case 'info':
            return 'bg-blue-100 text-blue-600';
        case 'warning':
            return 'bg-yellow-100 text-yellow-700';
        default:
            return 'bg-gray-100 text-gray-700';
    }
}