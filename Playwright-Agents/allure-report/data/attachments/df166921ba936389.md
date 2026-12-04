# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api_test\public-objects\response-contract.spec.ts >> Public API Transport and Contract >> Validate response content types and unsupported methods
- Location: tests\api_test\public-objects\response-contract.spec.ts:6:3

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1  | import { expect } from '@playwright/test';
  2  | import { test } from '../../../fixtures/apiFixture';
  3  | import { deleteTestObject, expectJsonContentType, expectNotRateLimited, parseAPIObject, uniqueObjectPayload } from './helpers';
  4  | 
  5  | test.describe('Public API Transport and Contract', () => {
  6  |   test('Validate response content types and unsupported methods', async ({ APIManager }) => {
  7  |     // Confirm JSON responses, then verify an unsupported method cannot mutate data.
  8  |     const payload = uniqueObjectPayload('response-contract');
  9  |     const createResponse = await APIManager.restfulApi.createObject(payload);
> 10 |     expect(createResponse.ok()).toBeTruthy();
     |                                 ^ Error: expect(received).toBeTruthy()
  11 |     expectJsonContentType(createResponse.headers()['content-type']);
  12 | 
  13 |     const createBody: unknown = await createResponse.json();
  14 |     const created = parseAPIObject(createBody);
  15 |     try {
  16 |       const getResponse = await APIManager.restfulApi.getObject(created.id);
  17 |       expect(getResponse.ok()).toBeTruthy();
  18 |       expectJsonContentType(getResponse.headers()['content-type']);
  19 | 
  20 |       const unsupportedResponse = await APIManager.restfulApi.rawRequest(
  21 |         `https://api.restful-api.dev/objects/${encodeURIComponent(created.id)}`,
  22 |         'TRACE',
  23 |       );
  24 |       await expectNotRateLimited(unsupportedResponse);
  25 |       expect(unsupportedResponse.ok()).toBeFalsy();
  26 | 
  27 |       const persistedResponse = await APIManager.restfulApi.getObject(created.id);
  28 |       const persistedBody: unknown = await persistedResponse.json();
  29 |       expect(parseAPIObject(persistedBody)).toEqual(created);
  30 |     } finally {
  31 |       await deleteTestObject(APIManager.restfulApi, created.id);
  32 |     }
  33 |   });
  34 | });
  35 | 
```