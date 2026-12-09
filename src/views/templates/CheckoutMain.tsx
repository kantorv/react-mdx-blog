import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { useTranslation } from 'react-i18next';
import { AddressFields, OrderSummary, PaymentFields } from '../../blocks/commerce';
import { KeyValueList } from '../../design-system/components/lists';
import { FormSteps } from '../../design-system/components/navigation';
import { Panel } from '../../design-system/components/surfaces';
import { asAppLanguage } from '../../i18n';
import {
    cardErrors,
    cardLastFour,
    EMPTY_ADDRESS,
    EMPTY_CARD,
    missingAddressFields,
    type Address,
    type CardDetails,
    type OrderLine,
    type PaymentMethod,
} from '../../lib/checkout';
import { localizedText } from '../../lib/localizedText';
import { useOwnPageHeading } from '../main/pageTitle';
import { useUnsavedWorkGuard } from '../main/unsavedWork';
import { CHECKOUT_BANK, CHECKOUT_CURRENCY, CHECKOUT_LINES, CHECKOUT_SHIPPING } from './checkoutData';
import { useTemplateRequest } from './templateShared';

const STEPS = ['shipping', 'payment', 'review'] as const;

/** A sample order number — six digits. A real one comes back from the server with the order. */
const newOrderNumber = () => String(100000 + Math.floor(Math.random() * 900000));

/**
 * **Checkout** — a template: three steps (shipping address, payment, review)
 * beside the order's summary, on a page with no sidebar, built from the
 * `commerce` blocks. Each step is checked before the next (the first wrong
 * field takes the focus); moving between steps takes the focus to the step's
 * heading. Placing the order sends nothing: a pretend request, then a thank
 * you with an order number. Half-filled, it guards the reader's work.
 *
 * To make it real: read the cart from the app's client instead of
 * `checkoutData.ts`, send the order instead of `run`, and hand the card to a
 * payment provider's own fields — never to the app's server.
 */
const CheckoutMain = () => {
    const { t, i18n } = useTranslation();
    const language = asAppLanguage(i18n.language);
    useOwnPageHeading();
    const { busy, run } = useTemplateRequest();

    const [step, setStep] = useState(0);
    const [address, setAddress] = useState<Address>(EMPTY_ADDRESS);
    const [method, setMethod] = useState<PaymentMethod>('card');
    const [card, setCard] = useState<CardDetails>(EMPTY_CARD);
    const [remember, setRemember] = useState(false);
    const [triedStep, setTriedStep] = useState<number | null>(null);
    const [orderNumber, setOrderNumber] = useState<string | null>(null);
    const [attempt, setAttempt] = useState(0);

    const started = address !== EMPTY_ADDRESS || card !== EMPTY_CARD || method !== 'card';
    useUnsavedWorkGuard(started && orderNumber === null);

    const lines: OrderLine[] = CHECKOUT_LINES.map((line) => ({
        id: line.id,
        name: localizedText(line.name, language),
        detail: line.detail === undefined ? undefined : localizedText(line.detail, language),
        price: line.price,
    }));

    /*
      The focus: to the step's heading when the step changes (not on the
      first render), to the first field marked wrong after a refused Next.
    */
    const stepRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const firstRender = useRef(true);
    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false;
            return;
        }
        headingRef.current?.focus();
    }, [step, orderNumber]);
    useEffect(() => {
        if (attempt > 0) stepRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }, [attempt]);

    const next = () => {
        const wrong = step === 0 ? missingAddressFields(address).length > 0 : method === 'card' && cardErrors(card).length > 0;
        if (wrong) {
            setTriedStep(step);
            setAttempt((count) => count + 1);
            return;
        }
        setStep(step + 1);
    };
    const place = () => run(() => setOrderNumber(newOrderNumber()));
    const startOver = () => {
        setStep(0);
        setAddress(EMPTY_ADDRESS);
        setMethod('card');
        setCard(EMPTY_CARD);
        setRemember(false);
        setTriedStep(null);
        setOrderNumber(null);
    };

    const stepName = t(`templates.checkout.${STEPS[step]}`);
    const fullName = `${address.firstName} ${address.lastName}`.trim();
    const addressLines = [address.line1, address.line2, [address.postalCode, address.city].filter(Boolean).join(' '), address.region, address.country]
        .map((part) => part.trim())
        .filter(Boolean);

    return (
        <Box
            data-testid="checkout"
            sx={{
                width: '100%',
                maxWidth: 1080,
                display: 'grid',
                gap: { xs: 3, md: 6 },
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) 340px' },
                alignItems: 'start',
                py: { xs: 1, md: 3 },
            }}
        >
            <Stack spacing={3} sx={{ minWidth: 0 }}>
                <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
                    {t('pages.checkout')}
                </Typography>
                <FormSteps
                    steps={STEPS.map((id) => ({ id, label: t(`templates.checkout.${id}`) }))}
                    active={orderNumber === null ? step : STEPS.length}
                    ariaLabel={t('templates.checkout.steps')}
                    doneLabel={t('templates.checkout.done')}
                    testId="checkout-steps"
                />

                {orderNumber !== null ? (
                    <Stack spacing={2} sx={{ alignItems: 'center', textAlign: 'center', py: 4 }} data-testid="checkout-done" role="status">
                        <CheckCircleRoundedIcon aria-hidden sx={{ fontSize: 56, color: 'success.main' }} />
                        <Typography ref={headingRef} tabIndex={-1} component="h2" variant="h5" sx={{ fontWeight: 700, outline: 'none' }}>
                            {t('templates.checkout.thanks')}
                        </Typography>
                        <Typography color="text.secondary">{t('templates.checkout.orderNumber', { number: orderNumber })}</Typography>
                        <Button variant="outlined" onClick={startOver} data-testid="checkout-again">
                            {t('templates.checkout.again')}
                        </Button>
                    </Stack>
                ) : (
                    <Box component="section" ref={stepRef} aria-labelledby="checkout-step-heading" data-testid={`checkout-step-${STEPS[step]}`}>
                        <Typography
                            ref={headingRef}
                            id="checkout-step-heading"
                            tabIndex={-1}
                            component="h2"
                            variant="h6"
                            sx={{ fontWeight: 700, mb: 2, outline: 'none' }}
                        >
                            {stepName}
                        </Typography>

                        {step === 0 && <AddressFields value={address} onChange={setAddress} showErrors={triedStep === 0} testId="checkout-address" />}
                        {step === 1 && (
                            <PaymentFields
                                method={method}
                                onMethodChange={setMethod}
                                card={card}
                                onCardChange={setCard}
                                remember={remember}
                                onRememberChange={setRemember}
                                bankDetails={(['bank', 'account', 'routing'] as const).map((id) => ({
                                    id,
                                    label: t(`templates.checkout.bank.${id}`),
                                    value: CHECKOUT_BANK[id],
                                }))}
                                showErrors={triedStep === 1}
                                testId="checkout-payment"
                            />
                        )}
                        {step === 2 && (
                            <Stack spacing={3}>
                                <OrderSummary lines={lines} currency={CHECKOUT_CURRENCY} shipping={CHECKOUT_SHIPPING} testId="checkout-review-order" />
                                <KeyValueList
                                    rows={[
                                        {
                                            id: 'ship-to',
                                            label: t('templates.checkout.shipTo'),
                                            value: (
                                                <Box component="span" dir="auto" sx={{ whiteSpace: 'pre-line' }}>
                                                    {[fullName, ...addressLines].join('\n')}
                                                </Box>
                                            ),
                                        },
                                        {
                                            id: 'pay-with',
                                            label: t('templates.checkout.payWith'),
                                            value:
                                                method === 'card'
                                                    ? `${t('templates.checkout.cardEnding', { last4: cardLastFour(card.number) })} · ${card.name.trim()}`
                                                    : t('commerce.payment.bank'),
                                        },
                                    ]}
                                    testId="checkout-review"
                                />
                            </Stack>
                        )}

                        <Stack direction="row" spacing={2} sx={{ mt: 4, justifyContent: step === 0 ? 'flex-end' : 'space-between' }}>
                            {step > 0 && (
                                <Button onClick={() => setStep(step - 1)} disabled={busy} data-testid="checkout-back">
                                    {t('templates.checkout.back')}
                                </Button>
                            )}
                            {step < STEPS.length - 1 ? (
                                <Button variant="contained" onClick={next} data-testid="checkout-next">
                                    {t('templates.checkout.next')}
                                </Button>
                            ) : (
                                <Button variant="contained" onClick={place} loading={busy} data-testid="checkout-place">
                                    {t('templates.checkout.place')}
                                </Button>
                            )}
                        </Stack>
                    </Box>
                )}
            </Stack>

            <Box component="aside" aria-labelledby="checkout-summary-title" sx={{ minWidth: 0 }}>
                <Panel title={<span id="checkout-summary-title">{t('commerce.summary.label')}</span>} testId="checkout-summary">
                    <OrderSummary lines={lines} currency={CHECKOUT_CURRENCY} shipping={CHECKOUT_SHIPPING} testId="checkout-order" />
                </Panel>
            </Box>
        </Box>
    );
};

export default CheckoutMain;
