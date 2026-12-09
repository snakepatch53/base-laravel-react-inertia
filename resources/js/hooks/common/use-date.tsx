import { formatDistance } from 'date-fns';
import { format, fromZonedTime, toZonedTime } from 'date-fns-tz';
import { enUS, es } from 'date-fns/locale';
import useIntl from './use-intl';

export default function useDate() {
    const { locale } = useIntl();
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const locales = { es, 'en-US': enUS };
    const localeObj = locales[locale] || enUS;
    const formatDate = (utcDateString, formatStr) => {
        if (!utcDateString) return '';
        const utcDate = new Date(utcDateString + (utcDateString.includes('Z') || utcDateString.includes('+') ? '' : 'Z'));
        const localDate = toZonedTime(utcDate, timeZone);
        return format(localDate, formatStr, { locale: localeObj });
    };
    const getFullDateStr = (utcDateString) => formatDate(utcDateString, "EEEE, d 'de' MMMM yyyy, hh:mm a");
    const getDateStr = (utcDateString) => formatDate(utcDateString, "EEEE, d 'de' MMMM yyyy");
    const getTime = (utcDateString) => formatDate(utcDateString, 'hh:mm a');
    const getDateNum = (utcDateString) => {
        if (!utcDateString) return '';
        const utcDate = new Date(utcDateString + (utcDateString.includes('Z') || utcDateString.includes('+') ? '' : 'Z'));
        const localDate = toZonedTime(utcDate, timeZone);
        return format(localDate, 'dd/MM/yyyy');
    };
    const toUTC = (localDateString) => {
        if (!localDateString) return '';
        const localDate = new Date(localDateString);
        const utcDate = fromZonedTime(localDate, timeZone);
        return utcDate.toISOString().slice(0, 16);
    };
    const getDate = (utcDateString) => {
        if (!utcDateString) return '';
        const utcDate = new Date(utcDateString + (utcDateString.includes('Z') || utcDateString.includes('+') ? '' : 'Z'));
        const localDate = toZonedTime(utcDate, timeZone);
        return format(localDate, "yyyy-MM-dd'T'HH:mm");
    };
    const getDiffNow = (utcDateString) => {
        if (!utcDateString) return 0;
        const utcDate = new Date(utcDateString + (utcDateString.includes('Z') || utcDateString.includes('+') ? '' : 'Z'));
        const localDate = toZonedTime(utcDate, timeZone);
        const now = new Date();
        const diff = localDate.getTime() - now.getTime();
        return diff;
    };
    const getRelativeDate = (utcDateString) => {
        if (!utcDateString) return '';
        const utcDate = new Date(utcDateString + (utcDateString.includes('Z') || utcDateString.includes('+') ? '' : 'Z'));
        const localDate = toZonedTime(utcDate, timeZone);
        const now = new Date();
        return formatDistance(localDate, now, { locale: localeObj, addSuffix: true });
    };

    return { getFullDateStr, getDateStr, getTime, getDate, getDateNum, toUTC, getDiffNow, getRelativeDate };
}
