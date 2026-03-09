import {useCallback, useMemo} from 'react';

type FormatCurrencyFn = (value: number | string | null | undefined) => string;

const ENV_LOCALE = import.meta.env.VITE_DEFAULT_LOCALE || 'pt-BR';
const ENV_CURRENCY = import.meta.env.VITE_DEFAULT_CURRENCY || 'BRL';

export function useCurrency(
    locale: string = ENV_LOCALE,
    currency: string = ENV_CURRENCY
): FormatCurrencyFn {

    const formatter = useMemo(() => {
        return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: currency,
            maximumFractionDigits: 2,
            minimumFractionDigits: 2,
        });
    }, [locale, currency]);

    return useCallback((value) => {
        if (value === null || value === undefined) {
            return formatter.format(0);
        }

        const numericValue = Number(value);

        if (isNaN(numericValue)) {
            return formatter.format(0);
        }

        return formatter.format(numericValue);
    }, [formatter]);
}
