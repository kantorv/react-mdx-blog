import { useTheme } from '@mui/material/styles';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';

/** A `YYYY-MM-DD` day as the reader's language writes it ("11 Mar 2024"), in UTC so it never slips a day. */
export const formatDay = (day: string, language: string): string =>
    new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${day}T00:00:00Z`));

/** "Back" points the way the reader reads: left in English, right in Hebrew. MUI's icons do not flip by themselves. */
export const BackIcon = () => {
    const { direction } = useTheme();
    return <ArrowBackRoundedIcon sx={direction === 'rtl' ? { transform: 'scaleX(-1)' } : undefined} />;
};
