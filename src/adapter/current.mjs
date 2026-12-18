import { readLegacy } from './legacy.mjs';

export function readCurrent(data) {
    return readLegacy({ pickupId:data.pickupId ?? data.id,
        site:data.site ?? data.branchCode, parcel:data.tracking?.id, pickupTime:data.pickupTime ?? data.scheduledAt });
}
