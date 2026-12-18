import { currentReceipts } from './reconcile.mjs';
import { windowFor } from '../domain/window.mjs';

export function reportFor(receipts, tenant, from, to) {
    const rows=currentReceipts(receipts.read(tenant),windowFor(from,to));
    const counts={accepted:0,review:0,rejected:0};
    for(const row of rows) counts[row.state]++;
    const taskList=rows.filter(row=>row.state==='review'&&row.data).map(row=>({
        pickupId:row.data.id,branch:row.data.branch,parcel:row.data.parcel,receiptId:row.eventId,
    }));
    const errorQueue=rows.filter(row=>row.state==='rejected').map(row=>({
        receiptId:row.eventId,reason:row.reason ?? 'customer rejection',
    }));
    return {tenant,from,to,counts,taskList,errorQueue};
}
