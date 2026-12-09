import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { StateBadge } from '../../../../design-system/components/feedback';
import { DemoFrame } from './DemoFrame';

/** How long a cached answer counts as fresh, in the demo's own seconds. */
const STALE_AFTER = 30;
/** How long a pretend request takes, in real milliseconds. */
const FETCH_MS = 700;

const KEYS = ["['todos']", "['user', 42]", "['issues', { state: 'open' }]"] as const;

type Entry = { key: string; updatedAt: number; fetching: boolean };
type EntryStatus = 'fetching' | 'fresh' | 'stale';

/** What an entry is at `now`: being fetched, fresh until `STALE_AFTER` seconds old, then stale. */
const entryStatus = (entry: Entry, now: number): EntryStatus =>
    entry.fetching ? 'fetching' : now - entry.updatedAt < STALE_AFTER ? 'fresh' : 'stale';

const BADGE = { fetching: 'running', fresh: 'done', stale: 'waiting' } as const;

/**
 * **Cachet's live demo**: a query cache to drive by hand. Three keys, a
 * clock that moves only when asked ("Wait 20 s"), and the moves a cache
 * makes: a read served from the cache (and refetched in the background once
 * stale), a refetch of the stale keys, an invalidation. Each entry's state is
 * a `StateBadge`; the counters and the last thing that happened are text,
 * that line a polite live region. Nothing is sent: a "request" is a timer.
 */
const CachetDemo = () => {
    const { t } = useTranslation();
    const [now, setNow] = useState(0);
    const [entries, setEntries] = useState<Entry[]>(() => KEYS.map((key, index) => ({ key, updatedAt: -index * 15, fetching: false })));
    const [counts, setCounts] = useState({ requests: 0, hits: 0 });
    const [last, setLast] = useState('');
    const timers = useRef<number[]>([]);
    // The clock as the pretend request's timer reads it when it lands, which may be after a "Wait".
    const nowRef = useRef(now);
    useEffect(() => {
        nowRef.current = now;
    }, [now]);
    useEffect(() => {
        const pending = timers.current;
        return () => pending.forEach((id) => window.clearTimeout(id));
    }, []);

    const fetchKeys = (keys: readonly string[]) => {
        if (keys.length === 0) return;
        setEntries((current) => current.map((entry) => (keys.includes(entry.key) ? { ...entry, fetching: true } : entry)));
        setCounts((current) => ({ ...current, requests: current.requests + keys.length }));
        timers.current.push(
            window.setTimeout(() => {
                setEntries((current) => current.map((entry) => (keys.includes(entry.key) ? { ...entry, fetching: false, updatedAt: nowRef.current } : entry)));
                setLast(t('templates.libraries.demos.cachet.fetched', { count: keys.length }));
            }, FETCH_MS),
        );
    };

    const read = () => {
        const todos = entries[0];
        const status = entryStatus(todos, now);
        setCounts((current) => ({ ...current, hits: current.hits + 1 }));
        if (status === 'stale') {
            setLast(t('templates.libraries.demos.cachet.readStale'));
            fetchKeys([todos.key]);
        } else {
            setLast(t('templates.libraries.demos.cachet.readFresh'));
        }
    };
    const wait = () => {
        setNow((value) => value + 20);
        setLast(t('templates.libraries.demos.cachet.waited'));
    };
    const refetchStale = () => {
        const stale = entries.filter((entry) => entryStatus(entry, now) === 'stale').map((entry) => entry.key);
        if (stale.length === 0) setLast(t('templates.libraries.demos.cachet.nothingStale'));
        fetchKeys(stale);
    };
    const invalidate = () => {
        setLast(t('templates.libraries.demos.cachet.invalidated'));
        fetchKeys([KEYS[0]]);
    };

    return (
        <DemoFrame title={t('templates.libraries.demos.cachet.title')} testId="cachet-demo">
            <Box component="ul" aria-label={t('templates.libraries.demos.cachet.cache')} sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1 }}>
                {entries.map((entry) => {
                    const status = entryStatus(entry, now);
                    return (
                        <Box
                            component="li"
                            key={entry.key}
                            data-testid={`cachet-entry-${status}`}
                            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, p: 1.25, borderRadius: 2, bgcolor: 'background.sunken' }}
                        >
                            <Box sx={{ minWidth: 0 }}>
                                <Typography dir="ltr" sx={{ fontFamily: (theme) => theme.typography.fontFamilyMonospace, fontSize: '0.875rem', textAlign: 'start' }}>
                                    {entry.key}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    {t('templates.libraries.demos.cachet.age', { seconds: Math.max(0, now - entry.updatedAt) })}
                                </Typography>
                            </Box>
                            <StateBadge state={BADGE[status]} label={t(`templates.libraries.demos.cachet.status.${status}`)} size="small" testId={`cachet-badge-${entry.key}`} />
                        </Box>
                    );
                })}
            </Box>
            <Stack direction="row" useFlexGap role="group" aria-label={t('templates.libraries.demos.cachet.actions')} sx={{ mt: 2, flexWrap: 'wrap', gap: 1 }}>
                <Button variant="contained" size="small" onClick={read} data-testid="cachet-read">
                    {t('templates.libraries.demos.cachet.read')}
                </Button>
                <Button variant="outlined" size="small" onClick={wait} data-testid="cachet-wait">
                    {t('templates.libraries.demos.cachet.wait')}
                </Button>
                <Button variant="outlined" size="small" onClick={refetchStale} data-testid="cachet-refetch">
                    {t('templates.libraries.demos.cachet.refetch')}
                </Button>
                <Button variant="outlined" size="small" onClick={invalidate} data-testid="cachet-invalidate">
                    {t('templates.libraries.demos.cachet.invalidate')}
                </Button>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }} data-testid="cachet-counts">
                {t('templates.libraries.demos.cachet.counts', { requests: counts.requests, hits: counts.hits })}
            </Typography>
            <Typography variant="body2" role="status" aria-live="polite" sx={{ mt: 0.5, minHeight: '1.5em' }} data-testid="cachet-last">
                {last}
            </Typography>
        </DemoFrame>
    );
};

export default CachetDemo;
