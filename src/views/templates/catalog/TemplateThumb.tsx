import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';
import { seriesColor } from '../../../design-system/theme';
import type { ThumbKind } from './templateCatalog';

/*
  A template's page as a wireframe: its layout in a few bars, boxes and one
  accent, drawn in the theme's colours, so a card of the Templates index
  says at a glance what kind of page it opens. Decoration: the card's words
  say the same.
*/

const tint = (colour: string, opacity: number) => `color-mix(in srgb, ${colour} ${Math.round(opacity * 100)}%, transparent)`;

/** A line of text, as a bar. */
const Bar = ({ w, h = 6, strong = false, sx }: { w: string | number; h?: number; strong?: boolean; sx?: SxProps<Theme> }) => (
    <Box sx={[{ width: w, height: h, borderRadius: 99, bgcolor: strong ? 'text.secondary' : 'action.selected', flexShrink: 0 }, ...(Array.isArray(sx) ? sx : [sx])]} />
);

/** A box: a card, a field, a panel. */
const Panel = ({ children, sx }: { children?: ReactNode; sx?: SxProps<Theme> }) => (
    <Box sx={[{ border: '1px solid', borderColor: 'divider', borderRadius: 1.5, bgcolor: 'background.paper', p: 1, display: 'flex', flexDirection: 'column', gap: 0.75, minWidth: 0 }, ...(Array.isArray(sx) ? sx : [sx])]}>
        {children}
    </Box>
);

/** A button in the accent. */
const Button = ({ slot, w = 44 }: { slot: number; w?: number }) => <Box sx={(theme) => ({ width: w, height: 12, borderRadius: 1, bgcolor: seriesColor(theme, slot), flexShrink: 0 })} />;

/** Rows of a table. */
const Rows = ({ n, slot }: { n: number; slot: number }) => (
    <>
        {Array.from({ length: n }, (_, index) => (
            <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 0.5, borderBlockEnd: '1px solid', borderColor: 'divider' }}>
                <Bar w="30%" />
                <Bar w="22%" />
                <Box sx={(theme) => ({ width: 26, height: 8, borderRadius: 99, bgcolor: tint(seriesColor(theme, slot + (index % 3)), 0.45) })} />
                <Box sx={{ flexGrow: 1 }} />
                <Bar w="12%" />
            </Box>
        ))}
    </>
);

/** A small line chart in the accent. */
const Chart = ({ slot }: { slot: number }) => (
    <Box component="svg" viewBox="0 0 100 40" preserveAspectRatio="none" sx={{ width: '100%', height: 44, display: 'block' }}>
        <Box component="polyline" points="0,32 14,26 28,29 42,18 56,22 70,10 84,14 100,6" vectorEffect="non-scaling-stroke" sx={(theme) => ({ fill: 'none', stroke: seriesColor(theme, slot), strokeWidth: 2 })} />
    </Box>
);

/** Words on the start side, a picture on the end side: the split hero. */
const Split = ({ slot, picture }: { slot: number; picture: ReactNode }) => (
    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 1.5, alignItems: 'center', height: '100%' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
            <Bar w="40%" h={5} sx={(theme) => ({ bgcolor: seriesColor(theme, slot) })} />
            <Bar w="95%" h={10} strong />
            <Bar w="70%" h={10} strong />
            <Bar w="90%" />
            <Bar w="80%" />
            <Box sx={{ display: 'flex', gap: 0.75, mt: 0.5 }}>
                <Button slot={slot} />
                <Box sx={{ width: 44, height: 12, borderRadius: 1, border: '1px solid', borderColor: 'divider' }} />
            </Box>
        </Box>
        <Panel sx={{ minHeight: 96 }}>{picture}</Panel>
    </Box>
);

const drawings: Record<ThumbKind, (slot: number) => ReactNode> = {
    signin: (slot) => (
        <Box sx={{ display: 'grid', placeItems: 'center', height: '100%' }}>
            <Panel sx={{ width: '52%', p: 1.5, gap: 1 }}>
                <Bar w="50%" h={9} strong sx={{ alignSelf: 'center' }} />
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <Panel sx={{ flexGrow: 1, p: 0.5 }} />
                    <Panel sx={{ flexGrow: 1, p: 0.5 }} />
                </Box>
                <Panel sx={{ p: 0.75 }} />
                <Panel sx={{ p: 0.75 }} />
                <Box sx={(theme) => ({ height: 14, borderRadius: 1, bgcolor: seriesColor(theme, slot) })} />
            </Panel>
        </Box>
    ),
    checkout: (slot) => (
        <Box sx={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 1.5, height: '100%' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    {[0, 1, 2].map((step) => (
                        <Box key={step} sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexGrow: step < 2 ? 1 : 0 }}>
                            <Box sx={(theme) => ({ width: 12, height: 12, borderRadius: '50%', bgcolor: step === 0 ? seriesColor(theme, slot) : 'action.selected' })} />
                            {step < 2 && <Box sx={{ flexGrow: 1, height: 2, bgcolor: 'divider' }} />}
                        </Box>
                    ))}
                </Box>
                <Panel sx={{ p: 0.75 }} />
                <Box sx={{ display: 'flex', gap: 0.75 }}>
                    <Panel sx={{ flexGrow: 1, p: 0.75 }} />
                    <Panel sx={{ flexGrow: 1, p: 0.75 }} />
                </Box>
                <Panel sx={{ p: 0.75 }} />
                <Button slot={slot} w={60} />
            </Box>
            <Panel sx={{ bgcolor: 'background.sunken' }}>
                <Bar w="60%" strong />
                {[0, 1, 2].map((line) => (
                    <Box key={line} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Bar w="50%" />
                        <Bar w="20%" />
                    </Box>
                ))}
                <Box sx={{ borderBlockStart: '1px solid', borderColor: 'divider', pt: 0.75, display: 'flex', justifyContent: 'space-between' }}>
                    <Bar w="30%" strong />
                    <Bar w="25%" h={8} strong />
                </Box>
            </Panel>
        </Box>
    ),
    marketing: (slot) => (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.75, height: '100%' }}>
            <Bar w="60%" h={11} strong sx={{ mt: 1 }} />
            <Bar w="40%" h={11} sx={(theme) => ({ bgcolor: seriesColor(theme, slot) })} />
            <Bar w="55%" />
            <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5 }}>
                <Panel sx={{ width: 70, p: 0.75 }} />
                <Button slot={slot} />
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, width: '100%', mt: 1.5 }}>
                {[0, 1, 2].map((card) => (
                    <Panel key={card}>
                        <Box sx={(theme) => ({ width: 14, height: 14, borderRadius: 1, bgcolor: tint(seriesColor(theme, slot), 0.35) })} />
                        <Bar w="70%" strong />
                        <Bar w="90%" />
                    </Panel>
                ))}
            </Box>
        </Box>
    ),
    dashboard: (slot) => (
        <Box sx={{ display: 'flex', gap: 1, height: '100%' }}>
            <Box sx={{ width: 40, display: 'flex', flexDirection: 'column', gap: 0.75, pt: 0.5 }}>
                {[0, 1, 2, 3, 4].map((item) => (
                    <Bar key={item} w="100%" />
                ))}
            </Box>
            <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0 }}>
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0.75 }}>
                    {[0, 1, 2, 3].map((tile) => (
                        <Panel key={tile}>
                            <Bar w="60%" />
                            <Bar w="45%" h={9} strong />
                        </Panel>
                    ))}
                </Box>
                <Panel>
                    <Chart slot={slot} />
                </Panel>
                <Rows n={2} slot={slot} />
            </Box>
        </Box>
    ),
    crud: (slot) => (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Bar w="25%" h={10} strong />
                <Box sx={{ flexGrow: 1 }} />
                <Panel sx={{ width: 80, p: 0.6 }} />
                <Button slot={slot} />
            </Box>
            <Panel sx={{ gap: 0 }}>
                <Rows n={5} slot={slot} />
            </Panel>
        </Box>
    ),
    marketplace: (slot) => (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, height: '100%' }}>
            <Bar w="50%" h={10} strong sx={{ mt: 0.5 }} />
            <Panel sx={{ width: '62%', flexDirection: 'row', alignItems: 'center', p: 0.75 }}>
                <Box sx={{ flexGrow: 1 }} />
                <Button slot={slot} w={30} />
            </Panel>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0.75, width: '100%', mt: 0.5 }}>
                {[0, 1, 2, 3, 4, 5].map((card) => (
                    <Panel key={card} sx={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Box sx={(theme) => ({ width: 16, height: 16, borderRadius: 1, flexShrink: 0, bgcolor: tint(seriesColor(theme, slot + card), 0.5) })} />
                        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                            <Bar w="80%" strong />
                            <Bar w="60%" />
                        </Box>
                    </Panel>
                ))}
            </Box>
        </Box>
    ),
    scanner: (slot) => (
        <Split
            slot={slot}
            picture={
                <Box sx={{ display: 'grid', placeItems: 'center', height: '100%' }}>
                    <Box
                        sx={(theme) => ({
                            width: 64,
                            height: 64,
                            borderRadius: '50%',
                            background: `conic-gradient(${seriesColor(theme, slot)} 0 78%, ${theme.vars?.palette.action.selected ?? theme.palette.action.selected} 78% 100%)`,
                            mask: 'radial-gradient(circle, transparent 55%, black 56%)',
                        })}
                    />
                </Box>
            }
        />
    ),
    service: (slot) => (
        <Split
            slot={slot}
            picture={[0, 1, 2, 3].map((line) => (
                <Box key={line} sx={{ display: 'flex', gap: 0.75, alignItems: 'center' }}>
                    <Box sx={(theme) => ({ width: 8, height: 8, borderRadius: '50%', bgcolor: line < 3 ? seriesColor(theme, 5) : 'action.selected' })} />
                    <Bar w={`${80 - line * 12}%`} sx={(theme) => ({ bgcolor: line === 1 ? tint(seriesColor(theme, slot), 0.6) : 'action.selected' })} />
                </Box>
            ))}
        />
    ),
    serviceAgent: (slot) => (
        <Split
            slot={slot}
            picture={
                <Box sx={{ bgcolor: 'background.sunken', borderRadius: 1, p: 0.75, display: 'flex', flexDirection: 'column', gap: 0.6, height: '100%' }}>
                    <Bar w="60%" sx={(theme) => ({ bgcolor: seriesColor(theme, slot) })} />
                    <Bar w="85%" />
                    <Bar w="70%" />
                    <Bar w="40%" sx={(theme) => ({ bgcolor: tint(seriesColor(theme, 5), 0.7) })} />
                    <Bar w="75%" />
                </Box>
            }
        />
    ),
    guide: (slot) => (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, height: '100%' }}>
            <Box sx={(theme) => ({ borderRadius: 1.5, p: 1.25, bgcolor: tint(seriesColor(theme, slot), 0.16), display: 'flex', flexDirection: 'column', gap: 0.75 })}>
                <Bar w="55%" h={10} strong />
                <Bar w="75%" />
            </Box>
            <Panel sx={{ flexDirection: 'row', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
                {[0, 1, 2].map((node) => (
                    <Box key={node} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
                        <Box sx={(theme) => ({ flexGrow: 1, height: 26, borderRadius: 1, border: '1px solid', borderColor: node === 1 ? seriesColor(theme, slot) : 'divider' })} />
                        {node < 2 && <Box sx={{ width: 10, height: 2, bgcolor: 'text.disabled' }} />}
                    </Box>
                ))}
            </Panel>
        </Box>
    ),
    library: (slot) => (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.75, height: '100%' }}>
            <Box sx={(theme) => ({ px: 1, height: 12, width: 90, borderRadius: 99, border: '1px solid', borderColor: tint(seriesColor(theme, slot), 0.6) })} />
            <Bar w="55%" h={11} strong />
            <Bar w="40%" h={11} sx={(theme) => ({ bgcolor: seriesColor(theme, slot) })} />
            <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5 }}>
                {['npm', 'pnpm', 'yarn', 'bun'].map((manager, index) => (
                    <Box key={manager} sx={(theme) => ({ width: 22, height: 6, borderRadius: 99, bgcolor: index === 0 ? seriesColor(theme, slot) : 'action.selected' })} />
                ))}
            </Box>
            <Panel sx={{ width: '62%', p: 0.75, bgcolor: 'background.sunken' }}>
                <Bar w="70%" h={5} strong />
            </Panel>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0.75, width: '100%', mt: 0.5 }}>
                {[0, 1, 2].map((card) => (
                    <Panel key={card}>
                        <Bar w="60%" strong />
                        <Bar w="90%" />
                    </Panel>
                ))}
            </Box>
        </Box>
    ),
    startup: (slot) => (
        <Box
            data-mui-color-scheme="dark"
            sx={(theme) => ({
                m: -1.5,
                p: 1.5,
                height: 'calc(100% + 24px)',
                colorScheme: 'dark',
                bgcolor: 'background.default',
                backgroundImage: `radial-gradient(ellipse 70% 60% at 50% -10%, ${tint(seriesColor(theme, slot), 0.45)}, transparent 70%)`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 0.75,
            })}
        >
            <Bar w="62%" h={11} strong sx={{ bgcolor: 'text.primary', mt: 0.5 }} />
            <Bar w="45%" h={11} sx={{ bgcolor: 'text.secondary' }} />
            <Box sx={{ display: 'flex', gap: 0.5, mt: 0.25 }}>
                <Box sx={{ width: 40, height: 11, borderRadius: 99, bgcolor: 'text.primary' }} />
                <Box sx={{ width: 40, height: 11, borderRadius: 99, border: '1px solid', borderColor: 'divider' }} />
            </Box>
            <Panel sx={{ width: '88%', mt: 1, flexGrow: 1 }}>
                <Rows n={3} slot={slot} />
            </Panel>
        </Box>
    ),
    chat: (slot) => (
        // An AI chat app: the chats down the side, a question in a bubble, an answer in the open, the composer at the foot.
        <Box sx={{ display: 'flex', gap: 1, height: '100%' }}>
            <Box sx={{ width: '26%', display: 'flex', flexDirection: 'column', gap: 0.75, pt: 0.5 }}>
                <Box sx={{ height: 12, borderRadius: 1, border: '1px solid', borderColor: 'divider' }} />
                {['80%', '65%', '90%', '55%', '75%'].map((width, index) => (
                    <Bar key={index} w={width} strong={index === 1} />
                ))}
            </Box>
            <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 0.75, minWidth: 0 }}>
                <Box sx={{ alignSelf: 'flex-end', width: '55%', height: 16, borderRadius: 2, bgcolor: 'action.selected' }} />
                <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
                    <Box sx={(theme) => ({ width: 10, height: 10, borderRadius: '50%', bgcolor: seriesColor(theme, slot) })} />
                    <Bar w="40%" strong />
                </Box>
                <Bar w="92%" />
                <Bar w="85%" />
                <Bar w="70%" />
                <Box sx={{ flexGrow: 1 }} />
                <Panel sx={{ flexDirection: 'row', alignItems: 'center', borderRadius: 99, py: 0.5 }}>
                    <Bar w="50%" />
                    <Box sx={{ flexGrow: 1 }} />
                    <Box sx={(theme) => ({ width: 12, height: 12, borderRadius: '50%', bgcolor: tint(seriesColor(theme, slot), 0.9) })} />
                </Panel>
            </Box>
        </Box>
    ),
};

/** **A template's page as a wireframe**, `kind` its layout and `slot` its accent. */
export const TemplateThumb = ({ kind, slot }: { kind: ThumbKind; slot: number }) => (
    <Box data-testid={`thumb-${kind}`} sx={{ height: 180, p: 1.5, overflow: 'hidden', bgcolor: 'background.default' }}>
        {drawings[kind](slot)}
    </Box>
);
