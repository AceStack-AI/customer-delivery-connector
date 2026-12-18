import { readLegacy } from './legacy.mjs';
import { readCurrent } from './current.mjs';

const adapters = new Map([[1,readLegacy],[2,readCurrent]]);

export function normalize(schema, data) {
    const adapter=adapters.get(schema);
    if (!adapter || !data || typeof data!=='object') throw new TypeError('Unknown connector schema or missing data.');
    return adapter(data);
}
