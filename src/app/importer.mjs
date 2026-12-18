import { normalize } from '../adapter/normalize.mjs';
import { nonempty, recognizedStates } from '../domain/record.mjs';
import { time } from '../domain/window.mjs';

export function createImporter(receipts, tenants) {
    return input=>{
        if (!tenants.has(input.tenant) || !nonempty(input.eventId) || !Number.isSafeInteger(input.sequence)
            || input.sequence<1 || !recognizedStates.has(input.state)) throw new TypeError('Invalid event envelope.');
        time(input.occurredAt);
        try {
            const payload=normalize(input.schema,input.data);
            return receipts.write({...input, data:payload});
        } catch(error) {
            return receipts.write({...input,data:null,state:'rejected', reason:error.message});
        }
    };
}
