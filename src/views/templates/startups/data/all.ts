import type { Startup } from '../startupTypes';
import { burrow } from './burrow';
import { driftwood } from './driftwood';
import { gridlock } from './gridlock';
import { keystone } from './keystone';
import { kindling } from './kindling';
import { lumen } from './lumen';
import { northlight } from './northlight';
import { plate } from './plate';
import { relay } from './relay';
import { tracewell } from './tracewell';

/** Every startup site's data at once, in the sidebar's order (`STARTUP_INDEX`) — for the tests; the page loads one site (`load.ts`). */
export const STARTUPS: readonly Startup[] = [tracewell, lumen, keystone, driftwood, relay, gridlock, plate, northlight, burrow, kindling];
