# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api_test\public-objects\https-only.spec.ts >> Public API Transport and Contract >> Use HTTPS for public API requests
- Location: tests\api_test\public-objects\https-only.spec.ts:8:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "https:"
Received: "http:"
```

# Test source

```ts
  1  | import { expect } from '@playwright/test';
  2  | import { test } from '../../../fixtures/apiFixture';
  3  | import { createTestObject, deleteTestObject, expectClientError, expectJsonContentType } from './helpers';
  4  | 
  5  | const API_BASE_URL = 'https://api.restful-api.dev/objects';
  6  | 
  7  | test.describe('Public API Transport and Contract', () => {
  8  |   test('Use HTTPS for public API requests', async ({ APIManager }) => {
  9  |     // Read through HTTPS, then verify the test-owned write also uses HTTPS.
  10 |     const getResponse = await APIManager.restfulApi.rawRequest(API_BASE_URL, 'GET');
  11 |     expect(getResponse.ok()).toBeTruthy();
  12 |     expect(new URL(getResponse.url()).protocol).toBe('https:');
  13 |     expectJsonContentType(getResponse.headers()['content-type']);
  14 | 
  15 |     const created = await createTestObject(APIManager.restfulApi);
  16 |     try {
  17 |       expect(new URL(API_BASE_URL).protocol).toBe('https:');
  18 |     } finally {
  19 |       await deleteTestObject(APIManager.restfulApi, created.id);
  20 |     }
  21 | 
  22 |     // Cleartext HTTP must redirect to HTTPS or reject the request.
  23 |     const httpResponse = await APIManager.restfulApi.rawRequest(
  24 |       'http://api.restful-api.dev/objects',
  25 |       'GET',
  26 |     );
  27 |     if (httpResponse.ok()) {
> 28 |       expect(new URL(httpResponse.url()).protocol).toBe('https:');
     |                                                    ^ Error: expect(received).toBe(expected) // Object.is equality
  29 |     } else {
  30 |       await expectClientError(httpResponse);
  31 |     }
  32 |   });
  33 | });
  34 | 
```