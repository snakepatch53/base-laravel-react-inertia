const dateFormatter = new Intl.DateTimeFormat('es-EC', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
});

const dateTimeFormatter = new Intl.DateTimeFormat('es-EC', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
});

const numberFormatter = new Intl.NumberFormat('es-EC');

function toDate(value?: string | null) {
    if (!value) return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDate(value?: string | null) {
    const date = toDate(value);
    return date ? dateFormatter.format(date) : '—';
}

export function formatDateTime(value?: string | null) {
    const date = toDate(value);
    return date ? dateTimeFormatter.format(date) : '—';
}

export function formatNumber(value?: number | string | null) {
    return numberFormatter.format(Number(value ?? 0));
}
