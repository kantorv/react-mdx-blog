import { useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { visuallyHidden } from '../../../design-system/components/a11y';
import { ConfirmDialog, FormDialog } from '../../../design-system/components/dialogs';
import { useSnackbar } from '../../../design-system/components/feedback';
import { SearchField, SegmentedToggle, SelectField, SettingsSection, SwitchField, TextInputField } from '../../../design-system/components/forms';
import { ExpandableRow } from '../../../design-system/components/lists';
import { EmptyState } from '../../../design-system/components/states';
import { PanelTabs, tabPanelProps } from '../../../design-system/components/tabs';
import { IconAction } from '../../../design-system/components/toolbars';
import { seriesColor } from '../../../design-system/theme';
import { PricingCard } from '../../../blocks/marketing';
import { ChatIcon } from './ChatIcon';
import { AppHeading } from './ChatParts';
import { chatActions, typed, useChatState } from './chatStore';
import { chatPathOf, conversationPath, radiusOf, tint, useChatApp, useChatFormat, CHAT_HEADING_ID } from './chatSite';
import type { LibraryItem, Screen, Setting } from './chatTypes';

type ScreenOf<K extends Screen['kind']> = Extract<Screen, { kind: K }>;

/** A screen's page inside the app's window: it scrolls on its own, its `h1` and words first. */
export const ScreenBody = ({ title, intro, actions, children, wide = false, testId }: { title: string; intro?: ReactNode; actions?: ReactNode; children: ReactNode; wide?: boolean; testId: string }) => {
    const app = useChatApp();
    return (
        <Box data-testid={testId} sx={{ flexGrow: 1, minHeight: 0, overflowY: 'auto' }}>
            <Box sx={{ maxWidth: wide ? 1160 : 920, mx: 'auto', px: { xs: 2, md: 4 }, py: { xs: 3, md: 5 } }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ gap: 2, alignItems: { sm: 'flex-end' }, mb: 3 }}>
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                        <AppHeading app={app} component="h1" id={CHAT_HEADING_ID} tabIndex={-1} sx={{ outline: 'none', m: 0, fontSize: { xs: '1.75rem', md: '2.25rem' }, lineHeight: 1.15 }}>
                            {title}
                        </AppHeading>
                        {intro !== undefined && <Typography sx={{ mt: 1, color: 'text.secondary', maxWidth: 640 }}>{intro}</Typography>}
                    </Box>
                    {actions}
                </Stack>
                {children}
            </Box>
        </Box>
    );
};

/** Filter chips: one pressed at a time, the first "All". */
const FilterChips = ({ options, value, onChange, label, testId }: { options: readonly { id: string; label: string }[]; value: string; onChange: (id: string) => void; label: string; testId: string }) => {
    const app = useChatApp();
    return (
        <Stack direction="row" role="group" aria-label={label} sx={{ gap: 0.75, flexWrap: 'wrap' }} data-testid={testId}>
            {options.map((option) => {
                const on = option.id === value;
                return (
                    <ButtonBase
                        key={option.id}
                        aria-pressed={on}
                        onClick={() => onChange(option.id)}
                        data-testid={`${testId}-${option.id}`}
                        sx={(theme) => ({
                            px: 1.5,
                            py: 0.625,
                            borderRadius: 99,
                            fontSize: '0.8125rem',
                            fontWeight: 600,
                            border: '1px solid',
                            borderColor: on ? seriesColor(theme, app.look.slot) : 'divider',
                            bgcolor: on ? tint(seriesColor(theme, app.look.slot), 0.16) : 'background.paper',
                            color: on ? 'text.primary' : 'text.secondary',
                        })}
                    >
                        {option.label}
                    </ButtonBase>
                );
            })}
        </Stack>
    );
};

/**
 * **A library** — projects, spaces, files or saved prompts as cards: a
 * filter and a search over them, a button that adds one (named in a
 * dialog, kept while the tab is open), and in each the chats filed in it.
 */
export const LibraryScreen = ({ screen }: { screen: ScreenOf<'library'> }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const state = useChatState(app);
    const { show } = useSnackbar();
    const [filter, setFilter] = useState('all');
    const [query, setQuery] = useState('');
    const [added, setAdded] = useState<readonly LibraryItem[]>([]);
    const [naming, setNaming] = useState<string | null>(null);
    const items = [...added, ...screen.items].filter(
        (item) => (filter === 'all' || item.filter === filter) && `${format.text(item.title)} ${format.text(item.text)}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
    );
    return (
        <ScreenBody
            title={format.text(screen.title)}
            intro={screen.intro === undefined ? undefined : format.text(screen.intro)}
            wide
            testId="library-screen"
            actions={
                <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => setNaming('')} data-testid="library-add" sx={{ flexShrink: 0, borderRadius: radiusOf(app.look) }}>
                    {format.text(screen.action)}
                </Button>
            }
        >
            <Stack direction={{ xs: 'column', md: 'row' }} sx={{ gap: 2, mb: 3, alignItems: { md: 'center' } }}>
                <FilterChips
                    label={t('templates.aiChat.filter')}
                    value={filter}
                    onChange={setFilter}
                    options={[{ id: 'all', label: t('templates.aiChat.all') }, ...screen.filters.map((entry) => ({ id: entry.id, label: format.text(entry.label) }))]}
                    testId="library-filter"
                />
                <Box sx={{ flexGrow: 1 }} />
                <Box sx={{ width: { md: 280 } }}>
                    <SearchField value={query} onChange={setQuery} placeholder={t('templates.aiChat.searchLibrary', { name: format.text(screen.nav) })} clearLabel={t('templates.aiChat.clearSearch')} testId="library-search" />
                </Box>
            </Stack>
            {items.length === 0 ? (
                <EmptyState testId="library-empty">{t('templates.aiChat.nothingFound')}</EmptyState>
            ) : (
                <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' } }}>
                    {items.map((item) => {
                                                const chats = state.conversations.filter((conversation) => conversation.project === item.id && !conversation.archived);
                        return (
                            <li key={item.id}>
                                <Box
                                    component="article"
                                    aria-labelledby={`library-${item.id}-title`}
                                    data-testid={`library-item-${item.id}`}
                                    sx={{ height: '100%', p: 2, display: 'grid', gap: 1, alignContent: 'start', borderRadius: radiusOf(app.look), border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}
                                >
                                    <Stack direction="row" sx={{ gap: 1.25, alignItems: 'center' }}>
                                        <Box sx={(theme) => ({ width: 34, height: 34, display: 'grid', placeItems: 'center', borderRadius: radiusOf(app.look), bgcolor: tint(seriesColor(theme, app.look.slot), 0.16), color: 'text.primary' })}>
                                            <ChatIcon name={item.icon} fontSize="small" />
                                        </Box>
                                        <Typography id={`library-${item.id}-title`} component="h2" dir="auto" sx={{ fontWeight: 700, fontSize: '1rem', minWidth: 0 }}>
                                            {format.text(item.title)}
                                        </Typography>
                                    </Stack>
                                    <Typography dir="auto" sx={{ fontSize: '0.875rem', color: 'text.secondary' }}>
                                        {format.text(item.text)}
                                    </Typography>
                                    <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>{format.text(item.meta)}</Typography>
                                    {chats.length > 0 && (
                                        <Box component="ul" aria-label={t('templates.aiChat.chatsIn', { name: format.text(item.title) })} sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 0.25, borderBlockStart: '1px solid', borderColor: 'divider', pt: 1 }}>
                                            {chats.map((conversation) => (
                                                <li key={conversation.id}>
                                                    <Link component={RouterLink} to={conversationPath(app.id, conversation.id)} dir="auto" underline="hover" color="inherit" sx={{ fontSize: '0.8125rem' }}>
                                                        {format.text(conversation.title)}
                                                    </Link>
                                                </li>
                                            ))}
                                        </Box>
                                    )}
                                </Box>
                            </li>
                        );
                    })}
                </Box>
            )}
            <FormDialog
                open={naming !== null}
                onClose={() => setNaming(null)}
                onSubmit={() => {
                    if (naming === null || naming.trim() === '') return;
                    const name = naming.trim();
                    setAdded((current) => [{ id: `added-${current.length + 1}`, title: typed(name), icon: screen.items[0]?.icon ?? 'folder', filter: screen.filters[0]?.id ?? 'all', text: typed(''), meta: { en: 'Just now', he: 'עכשיו' } }, ...current]);
                    setNaming(null);
                    setFilter('all');
                    show({ message: t('templates.aiChat.addedSnack', { name }) });
                }}
                title={format.text(screen.action)}
                submitLabel={t('templates.aiChat.create')}
                cancelLabel={t('templates.aiChat.cancel')}
                submitDisabled={naming === null || naming.trim() === ''}
                testId="library-dialog"
            >
                <TextInputField label={t('templates.aiChat.name')} placeholder={format.text(screen.newItem)} value={naming ?? ''} onChange={setNaming} dir="auto" testId="library-name" />
            </FormDialog>
        </ScreenBody>
    );
};

/**
 * **Explore** — custom assistants or characters: a search and a category
 * filter; with neither, the featured ones first. Each card starts a chat
 * with it (the chat greets as it, `?with=<id>`).
 */
export const ExploreScreen = ({ screen }: { screen: ScreenOf<'explore'> }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const [category, setCategory] = useState('all');
    const [query, setQuery] = useState('');
    const searching = query.trim() !== '' || category !== 'all';
    const matches = screen.agents.filter(
        (agent) =>
            (category === 'all' || agent.category === category) &&
            `${format.text(agent.name)} ${format.text(agent.description)} ${agent.by}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
    );
    const featured = screen.agents.filter((agent) => screen.featured.includes(agent.id));
    const cards = (agents: typeof screen.agents, big = false) => (
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', lg: big ? 'repeat(2, minmax(0, 1fr))' : 'repeat(3, minmax(0, 1fr))' } }}>
            {agents.map((agent) => {
                                return (
                    <li key={agent.id}>
                        <Box
                            component="article"
                            aria-labelledby={`agent-${agent.id}-${big ? 'f' : 'a'}`}
                            data-testid={`agent-${agent.id}`}
                            sx={{ position: 'relative', height: '100%', p: big ? 2.5 : 2, display: 'flex', gap: 1.5, borderRadius: radiusOf(app.look), border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', '&:hover': { borderColor: 'text.secondary' }, '&:focus-within': { borderColor: 'primary.main' } }}
                        >
                            <Box sx={(theme) => ({ width: big ? 56 : 44, height: big ? 56 : 44, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: app.look.corners === 'round' ? '50%' : radiusOf(app.look), bgcolor: tint(seriesColor(theme, app.look.slot + agent.id.length), 0.2), color: 'text.primary' })}>
                                <ChatIcon name={agent.icon} />
                            </Box>
                            <Box sx={{ minWidth: 0, display: 'grid', gap: 0.5, alignContent: 'start' }}>
                                <Typography id={`agent-${agent.id}-${big ? 'f' : 'a'}`} component="h3" dir="auto" sx={{ fontWeight: 700, fontSize: '0.9375rem' }}>
                                    <Link
                                        component={RouterLink}
                                        to={`${chatPathOf(app)}?with=${agent.id}`}
                                        underline="none"
                                        color="inherit"
                                        sx={{ '&::after': { content: '""', position: 'absolute', inset: 0, borderRadius: radiusOf(app.look) }, '&:focus-visible': { outline: 'none' } }}
                                    >
                                        {format.text(agent.name)}
                                    </Link>
                                </Typography>
                                <Typography dir="auto" sx={{ fontSize: '0.8125rem', color: 'text.secondary', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                    {format.text(agent.description)}
                                </Typography>
                                <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                                    {t('templates.aiChat.by', { name: agent.by })}
                                    {agent.stat !== undefined && (
                                        <>
                                            {' · '}
                                            {typeof agent.stat === 'string' ? <span dir="ltr">{agent.stat}</span> : <bdi>{format.text(agent.stat)}</bdi>}
                                        </>
                                    )}
                                </Typography>
                            </Box>
                        </Box>
                    </li>
                );
            })}
        </Box>
    );
    return (
        <ScreenBody title={format.text(screen.title)} intro={screen.intro === undefined ? undefined : format.text(screen.intro)} wide testId="explore-screen">
            <Box sx={{ maxWidth: 560, mb: 2 }}>
                <SearchField value={query} onChange={setQuery} placeholder={t('templates.aiChat.searchAgents')} clearLabel={t('templates.aiChat.clearSearch')} testId="explore-search" />
            </Box>
            <Box sx={{ mb: 4 }}>
                <FilterChips
                    label={t('templates.aiChat.category')}
                    value={category}
                    onChange={setCategory}
                    options={[{ id: 'all', label: t('templates.aiChat.all') }, ...screen.categories.map((entry) => ({ id: entry.id, label: format.text(entry.label) }))]}
                    testId="explore-category"
                />
            </Box>
            {!searching && featured.length > 0 && (
                <Box component="section" aria-labelledby="explore-featured" sx={{ mb: 5 }}>
                    <AppHeading app={app} component="h2" id="explore-featured" sx={{ fontSize: '1.25rem', mb: 2 }}>
                        {t('templates.aiChat.featured')}
                    </AppHeading>
                    {cards(featured, true)}
                </Box>
            )}
            <Box component="section" aria-labelledby="explore-all">
                <AppHeading app={app} component="h2" id="explore-all" sx={{ fontSize: '1.25rem', mb: 2 }}>
                    {category === 'all' ? t('templates.aiChat.allAgents') : format.text(screen.categories.find((entry) => entry.id === category)?.label ?? { en: '' })}
                </AppHeading>
                <Typography role="status" sx={visuallyHidden}>
                    {searching ? t('templates.aiChat.matches', { count: matches.length }) : ''}
                </Typography>
                {matches.length === 0 ? <EmptyState testId="explore-empty">{t('templates.aiChat.nothingFound')}</EmptyState> : cards(matches)}
            </Box>
        </ScreenBody>
    );
};

/** One setting drawn: a switch, a select, words, things remembered, the archived chats, or a heavy button asked first. */
const SettingRow = ({ setting }: { setting: Setting }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const state = useChatState(app);
    const actions = chatActions(app);
    const { show } = useSnackbar();
    const [asking, setAsking] = useState(false);
    const [words, setWords] = useState(setting.kind === 'text' ? format.text(setting.value) : '');
    switch (setting.kind) {
        case 'switch':
            return (
                <SwitchField
                    label={format.text(setting.label)}
                    help={setting.help === undefined ? undefined : format.text(setting.help)}
                    checked={state.settings[setting.id] === true}
                    onChange={(checked) => actions.setSetting(setting.id, checked)}
                    testId={`setting-${setting.id}`}
                />
            );
        case 'select':
            return (
                <Box sx={{ maxWidth: 360 }}>
                    <SelectField
                        label={format.text(setting.label)}
                        helperText={setting.help === undefined ? undefined : format.text(setting.help)}
                        value={String(state.settings[setting.id] ?? setting.value)}
                        onChange={(value: string) => actions.setSetting(setting.id, value)}
                        options={setting.options.map((option) => ({ value: option.id, label: format.text(option.label) }))}
                        fullWidth
                        testId={`setting-${setting.id}`}
                    />
                </Box>
            );
        case 'text':
            return (
                <Box sx={{ display: 'grid', gap: 1, maxWidth: 640 }}>
                    <TextInputField
                        label={format.text(setting.label)}
                        helperText={setting.help === undefined ? undefined : format.text(setting.help)}
                        value={words}
                        onChange={setWords}
                        multiline={setting.multiline}
                        dir="auto"
                        testId={`setting-${setting.id}`}
                    />
                    <Box>
                        <Button variant="outlined" size="small" onClick={() => show({ message: t('templates.aiChat.savedSnack', { name: format.text(setting.label) }) })} data-testid={`setting-${setting.id}-save`}>
                            {t('templates.aiChat.save')}
                        </Button>
                    </Box>
                </Box>
            );
        case 'memory': {
            const kept = setting.items.filter((item) => (state.memories[setting.id] ?? []).includes(item.id));
            return (
                <Box sx={{ display: 'grid', gap: 1 }}>
                    <Typography id={`setting-${setting.id}-label`} sx={{ fontWeight: 600, fontSize: '0.9375rem' }}>
                        {format.text(setting.label)}
                    </Typography>
                    {kept.length === 0 ? (
                        <EmptyState testId={`setting-${setting.id}-empty`}>{t('templates.aiChat.nothingRemembered', { name: app.assistant })}</EmptyState>
                    ) : (
                        <Box component="ul" aria-labelledby={`setting-${setting.id}-label`} data-testid={`setting-${setting.id}`} sx={{ listStyle: 'none', m: 0, p: 0, border: '1px solid', borderColor: 'divider', borderRadius: radiusOf(app.look) }}>
                            {kept.map((item, index) => (
                                <Box component="li" key={item.id} sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1.5, py: 0.75, borderBlockStart: index === 0 ? 'none' : '1px solid', borderColor: 'divider' }}>
                                    <Typography dir="auto" sx={{ flexGrow: 1, fontSize: '0.875rem' }}>
                                        {format.text(item.text)}
                                    </Typography>
                                    <IconAction label={t('templates.aiChat.forget', { name: format.text(item.text) })} onClick={() => actions.forget(setting.id, item.id)} testId={`forget-${item.id}`}>
                                        <CloseRoundedIcon fontSize="small" />
                                    </IconAction>
                                </Box>
                            ))}
                        </Box>
                    )}
                </Box>
            );
        }
        case 'archived': {
            const archived = state.conversations.filter((conversation) => conversation.archived).length;
            return (
                <Stack direction="row" sx={{ alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                    <Typography sx={{ flexGrow: 1 }} data-testid={`setting-${setting.id}`}>
                        {format.text(setting.label)}: {format.whole(archived)}
                    </Typography>
                    <Button variant="outlined" size="small" disabled={archived === 0} onClick={() => actions.restoreArchived()} data-testid={`setting-${setting.id}-restore`}>
                        {t('templates.aiChat.restoreAll')}
                    </Button>
                </Stack>
            );
        }
        case 'danger':
            return (
                <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ alignItems: { sm: 'center' }, gap: 2 }}>
                    <Box sx={{ flexGrow: 1 }}>
                        <Typography sx={{ fontWeight: 600, fontSize: '0.9375rem' }}>{format.text(setting.label)}</Typography>
                        <Typography sx={{ fontSize: '0.8125rem', color: 'text.secondary' }}>{format.text(setting.help)}</Typography>
                    </Box>
                    <Button color="error" variant="outlined" onClick={() => setAsking(true)} data-testid={`setting-${setting.id}`}>
                        {format.text(setting.action)}
                    </Button>
                    <ConfirmDialog
                        open={asking}
                        onClose={() => setAsking(false)}
                        onConfirm={() => {
                            actions.removeAll();
                            setAsking(false);
                            show({ message: t('templates.aiChat.allDeleted') });
                        }}
                        title={format.text(setting.action)}
                        message={format.text(setting.help)}
                        confirmLabel={format.text(setting.action)}
                        cancelLabel={t('templates.aiChat.cancel')}
                        tone="destructive"
                        testId={`setting-${setting.id}-dialog`}
                    />
                </Stack>
            );
    }
};

const SETTINGS_TABS_ID = 'chat-settings';

/** **Settings** — a tab per area (general, personalisation, data…), each a few groups of settings that act at once. */
export const SettingsScreen = ({ screen }: { screen: ScreenOf<'settings'> }) => {
    const { t } = useTranslation();
    const format = useChatFormat();
    const [tab, setTab] = useState(screen.tabs[0]?.id ?? '');
    const current = screen.tabs.find((entry) => entry.id === tab) ?? screen.tabs[0];
    return (
        <ScreenBody title={format.text(screen.title)} testId="settings-screen">
            <PanelTabs
                tabs={screen.tabs.map((entry) => ({ id: entry.id, label: format.text(entry.label) }))}
                value={current?.id ?? false}
                onChange={setTab}
                fullWidth={false}
                ariaLabel={t('templates.aiChat.settingsTabs')}
                idPrefix={SETTINGS_TABS_ID}
                testId="settings-tabs"
            />
            {current !== undefined && (
                <Box {...tabPanelProps(SETTINGS_TABS_ID, current.id)} sx={{ pt: 3, display: 'grid', gap: 4 }} data-testid={`settings-panel-${current.id}`}>
                    {current.groups.map((group) => (
                        <SettingsSection key={group.id} title={format.text(group.title)} description={group.description === undefined ? undefined : format.text(group.description)} testId={`settings-group-${group.id}`}>
                            {group.settings.map((setting) => (
                                <SettingRow key={setting.id} setting={setting} />
                            ))}
                        </SettingsSection>
                    ))}
                </Box>
            )}
        </ScreenBody>
    );
};

/** **Pricing** — the plans as cards, by the month or the year where they differ, and questions, one open at a time. */
export const PricingScreen = ({ screen }: { screen: ScreenOf<'pricing'> }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const { show } = useSnackbar();
    const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
    const [open, setOpen] = useState<string | null>(null);
    const yearly = screen.plans.some((plan) => plan.yearly !== undefined && plan.yearly !== plan.monthly);
    return (
        <ScreenBody
            title={format.text(screen.title)}
            intro={screen.intro === undefined ? undefined : format.text(screen.intro)}
            wide
            testId="pricing-screen"
            actions={
                yearly ? (
                    <SegmentedToggle
                        ariaLabel={t('templates.aiChat.billing')}
                        value={billing}
                        onChange={setBilling}
                        options={[
                            { value: 'monthly', label: t('templates.aiChat.monthly') },
                            { value: 'yearly', label: t('templates.aiChat.yearly') },
                        ]}
                        testId="billing"
                    />
                ) : undefined
            }
        >
            <Box component="section" aria-labelledby="pricing-plans">
                <Typography component="h2" id="pricing-plans" sx={visuallyHidden}>
                    {t('templates.aiChat.plans')}
                </Typography>
                <Box sx={{ display: 'grid', gap: 2.5, alignItems: 'stretch', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: `repeat(${Math.min(screen.plans.length, 4)}, minmax(0, 1fr))` } }}>
                    {screen.plans.map((plan) => {
                        const price = billing === 'yearly' && plan.yearly !== undefined ? plan.yearly : plan.monthly;
                        return (
                            <PricingCard
                                key={plan.id}
                                plan={{ id: plan.id, name: format.text(plan.name), price, currency: 'USD', description: format.text(plan.description), features: plan.features.map(format.text), recommended: plan.recommended }}
                                actionLabel={format.text(plan.action)}
                                onAction={() => show({ message: t('templates.aiChat.planSnack', { name: app.name, plan: format.text(plan.name) }) })}
                                testId={`plan-${plan.id}`}
                            />
                        );
                    })}
                </Box>
            </Box>
            {screen.faq.length > 0 && (
                <Box component="section" aria-labelledby="pricing-faq" sx={{ mt: 6, maxWidth: 760 }}>
                    <AppHeading app={app} component="h2" id="pricing-faq" sx={{ fontSize: '1.5rem', mb: 2 }}>
                        {t('templates.aiChat.questions')}
                    </AppHeading>
                    <Box sx={{ display: 'grid', gap: 1 }}>
                        {screen.faq.map((entry) => (
                            <ExpandableRow key={entry.id} title={format.text(entry.q)} expanded={open === entry.id} onChange={(expanded) => setOpen(expanded ? entry.id : null)} headingLevel={3} testId={`faq-${entry.id}`}>
                                <Typography sx={{ color: 'text.secondary' }}>{format.text(entry.a)}</Typography>
                            </ExpandableRow>
                        ))}
                    </Box>
                </Box>
            )}
        </ScreenBody>
    );
};
