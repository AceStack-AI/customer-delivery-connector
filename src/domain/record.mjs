export const recognizedStates = new Set(['accepted','review','rejected']);

export function record(id, branch, parcel, date) {
    return {id,branch,parcel,date};
}

export function nonempty(text) {
    return typeof text==='string' && text.trim().length>0;
}
