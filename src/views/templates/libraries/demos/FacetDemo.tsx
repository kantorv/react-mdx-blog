import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '../../../../design-system/components/content';
import { useSnackbar } from '../../../../design-system/components/feedback';
import { SegmentedToggle, SliderField, SwitchField } from '../../../../design-system/components/forms';
import { DemoFrame } from './DemoFrame';

/** What the made-up library's code looks like: machine text, as written in every language. */
const FACET_CODE = `import { Card, Switch, Slider, Segmented, Button } from 'facet';

export const Notifications = () => (
  <Card title="Notifications">
    <Switch label="Email me about replies" defaultChecked />
    <Slider label="Send a digest every" min={1} max={7} unit="days" />
    <Segmented label="Sound" options={['Off', 'Soft', 'Loud']} />
    <Button>Save</Button>
  </Card>
);`;

const SOUNDS = ['off', 'soft', 'loud'] as const;

/**
 * **Facet's live demo**, after the sites that put code beside what it
 * renders: the code, then the card it would draw — live, built from this
 * design system's own fields (each labelled, keyboard-ready), in the page's
 * language. "Save" shows a snackbar, as the templates do.
 */
const FacetDemo = () => {
    const { t } = useTranslation();
    const { show } = useSnackbar();
    const [email, setEmail] = useState(true);
    const [days, setDays] = useState(3);
    const [sound, setSound] = useState<(typeof SOUNDS)[number]>('soft');
    const say = (key: string, options?: Record<string, unknown>) => t(`templates.libraries.demos.facet.${key}`, options);
    return (
        <Box sx={{ display: 'grid', gap: 2 }}>
            <CodeBlock label={t('templates.libraries.example')} language="tsx" testId="facet-code">
                {FACET_CODE}
            </CodeBlock>
            <DemoFrame title={say('title')} testId="facet-demo">
                <Box sx={{ display: 'grid', gap: 2 }}>
                    <SwitchField label={say('email')} checked={email} onChange={setEmail} testId="facet-email" />
                    <SliderField
                        label={say('digest')}
                        value={days}
                        onChange={setDays}
                        min={1}
                        max={7}
                        valueLabel={say('days', { count: days })}
                        valueText={say('days', { count: days })}
                        testId="facet-digest"
                    />
                    <SegmentedToggle
                        options={SOUNDS.map((value) => ({ value, label: say(`sound.${value}`) }))}
                        value={sound}
                        onChange={setSound}
                        ariaLabel={say('sound.label')}
                        size="small"
                        testId="facet-sound"
                    />
                    <Box>
                        <Button variant="contained" onClick={() => show({ message: say('saved'), severity: 'success' })} data-testid="facet-save">
                            {say('save')}
                        </Button>
                    </Box>
                </Box>
            </DemoFrame>
        </Box>
    );
};

export default FacetDemo;
