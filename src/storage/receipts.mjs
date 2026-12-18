export function createReceipts() {
    const receipts=new Map();
    return {
        write(event) {
            const key=JSON.stringify([event.tenant,event.eventId]);
            if (receipts.has(key)) return receipts.get(key);
            receipts.set(key,event);
            return event;
        },
        read(tenant) {
            return [...receipts.values()].filter(event=>event.tenant===tenant);
        },
    };
}
