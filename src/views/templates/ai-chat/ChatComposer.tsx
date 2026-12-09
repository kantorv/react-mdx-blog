import { useRef, useState, type MouseEvent } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import InputBase from '@mui/material/InputBase';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded';
import AttachFileRoundedIcon from '@mui/icons-material/AttachFileRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import StopRoundedIcon from '@mui/icons-material/StopRounded';
import { useTranslation } from 'react-i18next';
import { AnchoredMenu } from '../../../design-system/components/menus';
import { IconAction } from '../../../design-system/components/toolbars';
import { seriesColor } from '../../../design-system/theme';
import { ChatIcon } from './ChatIcon';
import { chatActions, useChatState } from './chatStore';
import { bubbleRadiusOf, COMPOSER_INPUT_ID, radiusOf, sendSx, tint, useChatApp, useChatFormat } from './chatSite';
import type { Attachment } from './chatTypes';

/** The size of a picked file, as a file manager says it. */
const sizeOf = (bytes: number): string => (bytes < 1024 ? `${bytes} B` : bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

const kindOf = (file: File): Attachment['kind'] =>
    file.type.startsWith('image/') ? 'image' : file.type === 'application/pdf' ? 'pdf' : /\.(csv|xlsx?)$/i.test(file.name) ? 'sheet' : /\.(ts|tsx|js|py|go|rs|json)$/i.test(file.name) ? 'code' : 'doc';

/**
 * **The model picker** — the model in use, a menu of the app's models (each
 * with what it is for and its tag), the one in use marked. Picking one
 * answers the next messages "with" it.
 */
export const ModelPicker = ({ testId }: { testId: string }) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const state = useChatState(app);
    const actions = chatActions(app);
    const [anchor, setAnchor] = useState<HTMLElement | null>(null);
    const current = app.models.find((model) => model.id === state.model) ?? app.models[0];
    if (current === undefined || app.models.length < 2) return null;
    return (
        <>
            <ButtonBase
                onClick={(event: MouseEvent<HTMLElement>) => setAnchor(event.currentTarget)}
                aria-haspopup="menu"
                aria-expanded={anchor !== null}
                aria-label={t('templates.aiChat.modelPicker', { model: current.name })}
                data-testid={testId}
                sx={{ gap: 0.5, px: 1, py: 0.5, borderRadius: radiusOf(app.look), fontWeight: 600, fontSize: '0.875rem', color: 'text.primary', '&:hover': { bgcolor: 'action.hover' } }}
            >
                <span dir="ltr">{current.name}</span>
                <ExpandMoreRoundedIcon fontSize="small" sx={{ color: 'text.secondary' }} />
            </ButtonBase>
            <AnchoredMenu
                anchorEl={anchor}
                onClose={() => setAnchor(null)}
                testId={`${testId}-menu`}
                entries={app.models.map((model) => ({
                    id: model.id,
                    selected: model.id === current.id,
                    onClick: () => actions.setModel(model.id),
                    label: (
                        <Box sx={{ display: 'grid', py: 0.25 }}>
                            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', fontWeight: 600 }}>
                                <span dir="ltr">{model.name}</span>
                                {model.badge !== undefined && (
                                    <Box component="span" sx={{ fontSize: '0.6875rem', px: 0.75, borderRadius: 99, border: '1px solid', borderColor: 'divider', color: 'text.secondary' }}>
                                        {format.text(model.badge)}
                                    </Box>
                                )}
                            </Box>
                            <Box sx={{ fontSize: '0.8125rem', color: 'text.secondary', whiteSpace: 'normal', maxWidth: 280 }}>{format.text(model.note)}</Box>
                        </Box>
                    ),
                }))}
            />
        </>
    );
};

/**
 * **The composer** — the box to type into (Enter sends, Shift + Enter is a
 * new line; the words `dir="auto"`), files to attach (kept here, never
 * uploaded), the app's modes as switches (`aria-pressed`), the send button,
 * which becomes Stop while an answer arrives, and the line under it.
 * Shaped by the look: a pill, a roomy box with a row of tools, or a bar.
 */
export const ChatComposer = ({
    onSend,
    onStop,
    arriving,
    autoFocus = false,
    showModel = false,
    testId = 'composer',
}: {
    onSend: (text: string, files: readonly Attachment[]) => void;
    onStop: () => void;
    arriving: boolean;
    autoFocus?: boolean;
    showModel?: boolean;
    testId?: string;
}) => {
    const { t } = useTranslation();
    const app = useChatApp();
    const format = useChatFormat();
    const state = useChatState(app);
    const actions = chatActions(app);
    const { look } = app;
    const [text, setText] = useState('');
    const [files, setFiles] = useState<readonly Attachment[]>([]);
    const fileInput = useRef<HTMLInputElement>(null);
    const canSend = text.trim() !== '' && !arriving;

    const send = () => {
        if (!canSend) return;
        onSend(text.trim(), files);
        setText('');
        setFiles([]);
    };

    const modes = app.modes.map((mode) => {
        const on = state.modes.includes(mode.id);
                return look.composer === 'pill' ? (
            <IconAction key={mode.id} label={format.text(mode.label)} pressed={on} onClick={() => actions.toggleMode(mode.id)} testId={`${testId}-mode-${mode.id}`}>
                <ChatIcon name={mode.icon} fontSize="small" />
            </IconAction>
        ) : (
            <ButtonBase
                key={mode.id}
                aria-pressed={on}
                onClick={() => actions.toggleMode(mode.id)}
                data-testid={`${testId}-mode-${mode.id}`}
                sx={(theme) => ({
                    gap: 0.5,
                    px: 1.25,
                    py: 0.5,
                    borderRadius: 99,
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    border: '1px solid',
                    borderColor: on ? seriesColor(theme, look.slot) : 'divider',
                    bgcolor: on ? tint(seriesColor(theme, look.slot), 0.16) : 'transparent',
                    color: on ? 'text.primary' : 'text.secondary',
                    '&:hover': { color: 'text.primary' },
                })}
            >
                <ChatIcon name={mode.icon} sx={{ fontSize: 16 }} />
                {format.text(mode.label)}
            </ButtonBase>
        );
    });

    const attach = (
        <>
            <input
                ref={fileInput}
                type="file"
                multiple
                hidden
                data-testid={`${testId}-files`}
                onChange={(event) => {
                    const picked = Array.from(event.target.files ?? []).map((file) => ({ name: file.name, size: sizeOf(file.size), kind: kindOf(file) }));
                    setFiles((current) => [...current, ...picked]);
                    event.target.value = '';
                }}
            />
            <IconAction label={t('templates.aiChat.attach')} onClick={() => fileInput.current?.click()} testId={`${testId}-attach`}>
                {look.composer === 'box' ? <AddRoundedIcon fontSize="small" /> : <AttachFileRoundedIcon fontSize="small" />}
            </IconAction>
        </>
    );

    const sendButton = (
        <ButtonBase
            aria-label={arriving ? t('templates.aiChat.stop') : t('templates.aiChat.send')}
            disabled={!arriving && !canSend}
            onClick={arriving ? onStop : send}
            data-testid={arriving ? `${testId}-stop` : `${testId}-send`}
            sx={[
                { width: 36, height: 36, flexShrink: 0, borderRadius: look.corners === 'sharp' ? 1 : '50%' },
                sendSx(look),
                { '&.Mui-disabled': { bgcolor: 'action.disabledBackground', color: 'action.disabled' } },
            ]}
        >
            {arriving ? <StopRoundedIcon fontSize="small" /> : <ArrowUpwardRoundedIcon fontSize="small" />}
        </ButtonBase>
    );

    const input = (
        <InputBase
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    send();
                }
            }}
            placeholder={format.text(app.placeholder)}
            multiline
            maxRows={8}
            // eslint-disable-next-line jsx-a11y/no-autofocus -- a new chat's one field, as every chat app opens
            autoFocus={autoFocus}
            inputProps={{ 'aria-label': t('templates.aiChat.message', { name: app.assistant }), dir: 'auto', 'data-testid': `${testId}-input`, id: testId === 'composer' ? COMPOSER_INPUT_ID : undefined }}
            sx={{ flexGrow: 1, minWidth: 0, fontSize: look.density === 'compact' ? '0.9375rem' : '1rem', py: 0.75, px: look.composer === 'box' ? 0.5 : 0 }}
        />
    );

    const fileChips = files.length > 0 && (
        <Stack component="ul" aria-label={t('templates.aiChat.files')} direction="row" sx={{ listStyle: 'none', m: 0, p: 0, gap: 0.75, flexWrap: 'wrap' }}>
            {files.map((file, index) => (
                <Box component="li" key={`${file.name}-${index}`} sx={{ display: 'flex', alignItems: 'center', gap: 0.5, paddingInlineStart: 1.25, borderRadius: radiusOf(look), border: '1px solid', borderColor: 'divider', fontSize: '0.8125rem', bgcolor: 'background.paper' }}>
                    <bdi>{file.name}</bdi>
                    <Box component="span" dir="ltr" sx={{ color: 'text.secondary' }}>
                        {file.size}
                    </Box>
                    <IconAction label={t('templates.aiChat.removeFile', { name: file.name })} onClick={() => setFiles((current) => current.filter((_, at) => at !== index))} testId={`${testId}-remove-${index}`}>
                        <CloseRoundedIcon sx={{ fontSize: 16 }} />
                    </IconAction>
                </Box>
            ))}
        </Stack>
    );

    const frame = {
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.paper',
        boxShadow: look.composer === 'bar' ? 0 : 1,
        '&:focus-within': { borderColor: 'text.secondary' },
    } as const;

    return (
        <Box data-testid={testId} sx={{ width: '100%' }}>
            {look.composer === 'box' ? (
                <Box sx={{ ...frame, borderRadius: bubbleRadiusOf(look) + 0.5, p: 1.25, display: 'grid', gap: 1 }}>
                    {fileChips}
                    {input}
                    <Stack direction="row" sx={{ alignItems: 'center', gap: 0.75, flexWrap: 'wrap' }}>
                        {attach}
                        {modes}
                        <Box sx={{ flexGrow: 1 }} />
                        {showModel && <ModelPicker testId={`${testId}-model`} />}
                        {sendButton}
                    </Stack>
                </Box>
            ) : look.composer === 'pill' ? (
                <Box sx={{ ...frame, borderRadius: look.corners === 'sharp' ? 1.5 : 4, px: 1, py: 0.5, display: 'grid', gap: 0.5 }}>
                    {fileChips !== false && <Box sx={{ px: 1, pt: 0.75 }}>{fileChips}</Box>}
                    <Stack direction="row" sx={{ alignItems: 'flex-end', gap: 0.5 }}>
                        <Box sx={{ py: 0.25 }}>{attach}</Box>
                        {input}
                        <Stack direction="row" sx={{ alignItems: 'center', py: 0.25 }}>
                            {modes}
                            {sendButton}
                        </Stack>
                    </Stack>
                </Box>
            ) : (
                <Box sx={{ ...frame, borderRadius: radiusOf(look), p: 1, display: 'grid', gap: 0.75 }}>
                    {(app.modes.length > 0 || files.length > 0) && (
                        <Stack direction="row" sx={{ gap: 0.75, flexWrap: 'wrap', alignItems: 'center' }}>
                            {modes}
                            {fileChips}
                        </Stack>
                    )}
                    <Stack direction="row" sx={{ alignItems: 'flex-end', gap: 0.5 }}>
                        {attach}
                        {input}
                        {sendButton}
                    </Stack>
                </Box>
            )}
            <Typography sx={{ mt: 0.75, fontSize: '0.75rem', color: 'text.secondary', textAlign: 'center' }}>{format.text(app.disclaimer)}</Typography>
        </Box>
    );
};
