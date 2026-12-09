/*
  A Claude Code session replayed as text — the timeline behind
  `AgentTerminal`. After agent-log-gif (github.com/ysamlan/agent-log-gif),
  which turns session logs into terminal GIFs; this does the same live, in
  text: the user's message typed into the prompt, a spinner with a
  whimsical verb while the agent works, its words streamed, each tool call
  blinking while it runs and turning solid when done with its result under
  it, then "Churned for 54s". Pure: `frameAt(script, ms)` says what the
  terminal shows at any moment, so the component only draws it, and a test
  can check any instant.

  Layout, as Claude Code's: the transcript scrolls (bottom-aligned, older
  lines leave at the top); below it, pinned, the status line, a gap and the
  prompt — so the prompt never moves.
*/

/** The spinner's glyphs, in order (Claude Code's; agent-log-gif cycles the same six). */
export const SPINNER_GLYPHS = ['·', '✢', '✳', '∗', '✻', '✽'] as const;

export type SessionEvent =
    | { kind: 'text'; text: string }
    | {
          kind: 'tool';
          name: string;
          arg: string;
          result: readonly string[];
          /** Lines of a diff under the result: `+` added, `-` removed. */
          diff?: readonly { sign: '+' | '-'; text: string }[];
      };

export type SessionScript = {
    /** What the user types. */
    prompt: string;
    /** The verb beside the spinner while it works ("Combobulating"). */
    verb: string;
    /** The verb when it is done ("Churned"). */
    doneVerb: string;
    /** How long the work "took", in seconds: the counter runs up to it. */
    seconds: number;
    events: readonly SessionEvent[];
};

/** How fast things happen, in milliseconds. */
export const TIMING = {
    /** Before the user starts typing, and while the finished session rests before it starts again. */
    startHold: 900,
    endHold: 5000,
    /** Per character the user types, and per character the agent streams. */
    typeChar: 38,
    streamChar: 12,
    /** From pressing Enter to the agent's first word. */
    think: 1100,
    /** A tool call's run, its blinking bullet. */
    toolRun: 1300,
    /** A pause after each committed block. */
    settle: 450,
    /** One spinner glyph, one blink. */
    glyph: 120,
    blink: 400,
} as const;

export type LineKind = 'user' | 'text' | 'tool' | 'result' | 'add' | 'del' | 'blank';

export type SessionLine = {
    kind: LineKind;
    text: string;
    /** A tool line: its name (bold) and whether it is still running (a blinking grey bullet) or done (solid). */
    tool?: { name: string; running: boolean; bulletOn: boolean };
};

export type SessionStatus =
    | { kind: 'idle' }
    | { kind: 'working'; glyph: string; verb: string; seconds: number }
    | { kind: 'done'; verb: string; seconds: number };

export type SessionFrame = {
    /** The transcript, oldest first; the terminal shows its last rows. */
    lines: SessionLine[];
    status: SessionStatus;
    /** What is typed into the prompt so far. */
    input: string;
    /** The prompt's cursor is drawn (it blinks while the prompt waits). */
    cursor: boolean;
};

type Phase =
    | { kind: 'hold'; ms: number }
    | { kind: 'type'; ms: number }
    | { kind: 'think'; ms: number }
    | { kind: 'stream'; ms: number; event: Extract<SessionEvent, { kind: 'text' }> }
    | { kind: 'run'; ms: number; event: Extract<SessionEvent, { kind: 'tool' }> }
    | { kind: 'settle'; ms: number }
    | { kind: 'end'; ms: number };

/** The session's phases, in order, each with its length. */
export const phasesOf = (script: SessionScript): Phase[] => [
    { kind: 'hold', ms: TIMING.startHold },
    { kind: 'type', ms: script.prompt.length * TIMING.typeChar },
    { kind: 'think', ms: TIMING.think },
    ...script.events.flatMap((event): Phase[] => [
        event.kind === 'text'
            ? { kind: 'stream', ms: event.text.length * TIMING.streamChar, event }
            : { kind: 'run', ms: TIMING.toolRun, event },
        { kind: 'settle', ms: TIMING.settle },
    ]),
    { kind: 'end', ms: TIMING.endHold },
];

/** The whole loop's length. */
export const durationOf = (script: SessionScript): number => phasesOf(script).reduce((sum, phase) => sum + phase.ms, 0);

/** How long the agent works: from Enter to the last settle — what the counter scales to `script.seconds`. */
const workMsOf = (phases: Phase[]): number =>
    phases.filter((phase) => phase.kind !== 'hold' && phase.kind !== 'type' && phase.kind !== 'end').reduce((sum, phase) => sum + phase.ms, 0);

/** An event once it is done: its lines in the transcript, a blank after. */
const committed = (event: SessionEvent): SessionLine[] =>
    event.kind === 'text'
        ? [{ kind: 'text', text: event.text }, { kind: 'blank', text: '' }]
        : [
              { kind: 'tool', text: event.arg, tool: { name: event.name, running: false, bulletOn: true } },
              ...event.result.map((text): SessionLine => ({ kind: 'result', text })),
              ...(event.diff ?? []).map((line): SessionLine => ({ kind: line.sign === '+' ? 'add' : 'del', text: line.text })),
              { kind: 'blank', text: '' },
          ];

/**
 * **What the terminal shows `ms` into the loop** (any `ms`: it wraps, so
 * the session plays again after its rest).
 */
export const frameAt = (script: SessionScript, ms: number): SessionFrame => {
    const phases = phasesOf(script);
    const total = phases.reduce((sum, phase) => sum + phase.ms, 0);
    const t = ((ms % total) + total) % total;
    const workMs = workMsOf(phases);
    const blinkOn = Math.floor(t / TIMING.blink) % 2 === 0;
    const glyph = SPINNER_GLYPHS[Math.floor(t / TIMING.glyph) % SPINNER_GLYPHS.length];

    const lines: SessionLine[] = [];
    let start = 0;
    let workStart = 0;
    for (const phase of phases) {
        const into = t - start;
        const inside = into < phase.ms;
        const working = (): SessionStatus => ({
            kind: 'working',
            glyph,
            verb: script.verb,
            seconds: Math.min(script.seconds, Math.floor(((t - workStart) / workMs) * script.seconds)),
        });
        switch (phase.kind) {
            case 'hold':
                if (inside) return { lines, status: { kind: 'idle' }, input: '', cursor: blinkOn };
                break;
            case 'type':
                if (inside) {
                    return { lines, status: { kind: 'idle' }, input: script.prompt.slice(0, Math.floor(into / TIMING.typeChar) + 1), cursor: true };
                }
                lines.push({ kind: 'user', text: script.prompt }, { kind: 'blank', text: '' });
                workStart = start + phase.ms;
                break;
            case 'think':
            case 'settle':
                if (inside) return { lines, status: working(), input: '', cursor: false };
                break;
            case 'stream':
                if (inside) {
                    const shown = phase.event.text.slice(0, Math.floor(into / TIMING.streamChar) + 1);
                    return { lines: [...lines, { kind: 'text', text: shown }], status: working(), input: '', cursor: false };
                }
                lines.push(...committed(phase.event));
                break;
            case 'run':
                if (inside) {
                    return {
                        lines: [...lines, { kind: 'tool', text: phase.event.arg, tool: { name: phase.event.name, running: true, bulletOn: blinkOn } }],
                        status: working(),
                        input: '',
                        cursor: false,
                    };
                }
                lines.push(...committed(phase.event));
                break;
            case 'end':
                return { lines, status: { kind: 'done', verb: script.doneVerb, seconds: script.seconds }, input: '', cursor: blinkOn };
        }
        start += phase.ms;
    }
    return { lines, status: { kind: 'done', verb: script.doneVerb, seconds: script.seconds }, input: '', cursor: true };
};

/** The finished session — what a reader who wants no motion sees, and what a screen reader reads. */
export const finalFrame = (script: SessionScript): SessionFrame => {
    const phases = phasesOf(script);
    const beforeEnd = phases.slice(0, -1).reduce((sum, phase) => sum + phase.ms, 0);
    return { ...frameAt(script, beforeEnd), cursor: true };
};

/**
 * The sample session: an agent adding retries to the service's job and a
 * test for it. Machine text, as a terminal prints it, in every language.
 */
export const SAMPLE_SESSION: SessionScript = {
    prompt: 'Add retries to the image import job, with a test',
    verb: 'Combobulating',
    doneVerb: 'Churned',
    seconds: 54,
    events: [
        { kind: 'text', text: "I'll read the job first." },
        { kind: 'tool', name: 'Read', arg: 'src/jobs/importImages.ts', result: ['Read 48 lines'] },
        {
            kind: 'tool',
            name: 'Update',
            arg: 'src/jobs/importImages.ts',
            result: ['Updated src/jobs/importImages.ts with 2 additions and 1 removal'],
            diff: [
                { sign: '-', text: "  { id: 'import-product-images' }," },
                { sign: '+', text: "  { id: 'import-product-images', retries: 4," },
                { sign: '+', text: "    backoff: 'exponential' }," },
            ],
        },
        { kind: 'tool', name: 'Write', arg: 'src/jobs/importImages.test.ts', result: ['Wrote 31 lines to src/jobs/importImages.test.ts'] },
        {
            kind: 'tool',
            name: 'Bash',
            arg: 'npx stepline test import-product-images',
            result: ['✓ retries a failed resize (3 tries)', '✓ 4 passed (1.2s)'],
        },
        {
            kind: 'text',
            text: 'Done. Each step now retries up to 4 times with exponential backoff, and the new test fails the first resize to prove it.',
        },
    ],
};
