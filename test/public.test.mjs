import assert from 'node:assert/strict';
import { test } from 'node:test';
import { connector } from '../src/app/connector.mjs';
import { FROM, TO, legacy } from './helpers.mjs';

test('an accepted correction supersedes the earlier review row',()=>{
    const model=connector([legacy('p',1,'review'),legacy('p',2)],['north']);
    const report=model.report('north',FROM,TO);
    assert.deepEqual(report.counts,{accepted:1,review:0,rejected:0});
    assert.deepEqual(report.taskList,[]);
});
