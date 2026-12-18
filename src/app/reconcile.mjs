import { within } from '../domain/window.mjs';

export function currentReceipts(receipts, window) {
    return receipts.filter(row=>within(row.occurredAt,window));
}
