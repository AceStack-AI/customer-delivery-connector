import { connector } from './app/connector.mjs';
import fixture from '../fixtures/synthetic-import.json' with { type:'json' };

const report=connector(fixture.events,fixture.tenants);
const {tenant,from,to}=fixture.defaults;
console.log(JSON.stringify(report.report(tenant,from,to),null,2));
