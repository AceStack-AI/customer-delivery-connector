import { nonempty, record } from '../domain/record.mjs';
import { time } from '../domain/window.mjs';

export function readLegacy(data) {
    const { pickupId, site, parcel, pickupTime }=data;
    if (![pickupId,site,parcel].every(nonempty)) throw new TypeError('Legacy records require a pickup ID, site and parcel.');
    time(pickupTime);
    return record(pickupId.trim(),site.trim(),parcel.trim(),pickupTime);
}
