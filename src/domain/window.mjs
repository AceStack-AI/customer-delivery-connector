const utc = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/;

export function time(value) {
    if (!utc.test(value) || !Number.isFinite(Date.parse(value))) throw new TypeError('Use a UTC timestamp.');
    return Date.parse(value);
}

export function windowFor(from,to) {
    const start=time(from),end=time(to);
    if (end<=start) throw new TypeError('The reporting window needs an exclusive end after its start.');
    return { start,end };
}

export const within = (value,window) => {
    const instant=time(value);
    return instant>=window.start && instant<window.end;
};
