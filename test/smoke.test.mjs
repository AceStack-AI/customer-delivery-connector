import assert from 'node:assert/strict';
import { test } from 'node:test';
import { connector } from '../src/app/connector.mjs';
import { FROM, TO, legacy } from './helpers.mjs';

test('older clients can complete ordinary imports and duplicate deliveries are idempotent',()=>{
    const first=legacy('a',1);
    const model=connector([first],['north','south']);
    assert.strictEqual(model.ingest(first),model.ingest(first));
    assert.deepEqual(model.report('north',FROM,TO).counts,{accepted:1,review:0,rejected:0});
});

test('tenant boundaries and the exclusive end are respected',()=>{
    const model=connector([legacy('north-only',1),legacy('south-only',1,'review',{tenant:'south'}),
        legacy('end',1,'review',{occurredAt:TO})],['north','south']);
    assert.deepEqual(model.report('north',FROM,TO).counts,{accepted:1,review:0,rejected:0});
    assert.equal(model.report('south',FROM,TO).taskList[0].pickupId,'south-only');
    assert.throws(()=>model.report('unknown',FROM,TO),/Unknown tenant/);
});
