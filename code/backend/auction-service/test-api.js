#!/usr/bin/env node

/**
 * AUCTION-SERVICE API SMOKE TEST
 *
 * Run the server first: npm run dev
 * Then run: npm run test:api
 *
 * Targets http://localhost:$PORT (default 4002), or BASE_URL if set.
 */

import 'dotenv/config';

const BASE = process.env.BASE_URL || `http://localhost:${process.env.PORT || 4002}`;

async function request(method, path, { body } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  return { status: res.status, data: text ? JSON.parse(text) : null };
}

const DAY = 24 * 60 * 60 * 1000;

const newAuction = {
  carId: '00000000-0000-4000-8000-000000000001',
  minimumBid: 10000,
  reserve: 15000,
  beginDate: new Date(Date.now() + DAY).toISOString(),
  endDate: new Date(Date.now() + 8 * DAY).toISOString(),
};

// Set by 'Create auction', used by 'Get auction by id'
let createdId;

const tests = [
  { name: 'Health check', expect: 200, fn: () => request('GET', '/health') },
  {
    name: 'List auctions', expect: 200,
    fn: () => request('GET', '/auctions'),
    check: (res) => Array.isArray(res.data?.data) && res.data.meta?.count === res.data.data.length,
  },
  {
    name: 'Create auction', expect: 201,
    fn: () => request('POST', '/auctions', { body: newAuction }),
    check: (res) => {
      createdId = res.data?.data?.id;
      return Boolean(createdId) && res.data.data.carId === newAuction.carId;
    },
  },
  {
    name: 'Get auction by id', expect: 200,
    fn: () => request('GET', `/auctions/${createdId}`),
    check: (res) => res.data?.data?.id === createdId,
  },
  {
    name: 'Get unknown auction', expect: 404,
    fn: () => request('GET', '/auctions/00000000-0000-0000-0000-000000000000'),
  },
  {
    name: 'Reject auction with missing fields', expect: 400,
    fn: () => request('POST', '/auctions', { body: { carId: newAuction.carId } }),
  },
  {
    name: 'Reject auction ending before it begins', expect: 400,
    fn: () => request('POST', '/auctions', {
      body: { ...newAuction, beginDate: newAuction.endDate, endDate: newAuction.beginDate },
    }),
  },
  {
    name: 'Reject auction with reserve below minimum bid', expect: 400,
    fn: () => request('POST', '/auctions', { body: { ...newAuction, reserve: 5000 } }),
  },
];

async function runTests() {
  console.log('\nAUCTION-SERVICE API SMOKE TEST\n');
  console.log(`Target: ${BASE}\n`);

  let failed = 0;
  for (const test of tests) {
    try {
      const result = await test.fn();
      const ok = result.status === test.expect && (test.check?.(result) ?? true);
      if (!ok) failed++;
      console.log(`${ok ? 'OK  ' : 'FAIL'} ${test.name} (got ${result.status}, expected ${test.expect})`);
      if (!ok) console.log(`     ${JSON.stringify(result.data)}`);
    } catch (error) {
      console.log(`\nConnection error: ${error.cause?.code || error.message}`);
      console.log(`Make sure the server is running at ${BASE} (npm run dev)\n`);
      process.exit(1);
    }
  }

  console.log(`\n${tests.length - failed}/${tests.length} passed\n`);
  process.exit(failed ? 1 : 0);
}

runTests();
