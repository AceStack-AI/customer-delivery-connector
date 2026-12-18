import { createServer } from 'node:http';
import { connector } from './app/connector.mjs';
import { reportHandler } from './web/reports.mjs';
import fixture from '../fixtures/synthetic-import.json' with { type:'json' };

createServer(reportHandler(connector(fixture.events,fixture.tenants),fixture.defaults))
    .listen(Number(process.env.CONNECTOR_PORT || 4196),'127.0.0.1');
