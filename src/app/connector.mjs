import { createReceipts } from '../storage/receipts.mjs';
import { createImporter } from './importer.mjs';
import { reportFor } from './operator.mjs';

export function connector(events, allowedTenants) {
    const tenants=new Set(allowedTenants);
    const receipts=createReceipts();
    const ingest=createImporter(receipts,tenants);
    events.forEach(ingest);
    return {
        ingest,
        report(tenant,from,to) {
            if (!tenants.has(tenant)) throw new TypeError('Unknown tenant.');
            return reportFor(receipts,tenant,from,to);
        },
    };
}
