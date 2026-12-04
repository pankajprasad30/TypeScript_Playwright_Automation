# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api_test\public-objects\patch-empty-body.spec.ts >> Partially Update Objects with PATCH >> Handle an empty PATCH body
- Location: tests\api_test\public-objects\patch-empty-body.spec.ts:6:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 0

@@ -1,7 +1,6 @@
  Object {
-   "createdAt": 1796377702014,
    "data": Object {
      "source": "playwright-api-test",
    },
    "id": "ff808181a2289a8e01a240746e7d01df",
    "name": "playwright-api-76bfc1e3-32f3-4e5d-b528-3603221812d3",
```

# Test source

```ts
  1  | import { expect } from '@playwright/test';
  2  | import { test } from '../../../fixtures/apiFixture';
  3  | import { expectClientError, parseAPIObject, withTestObject } from './helpers';
  4  | 
  5  | test.describe('Partially Update Objects with PATCH', () => {
  6  |   test('Handle an empty PATCH body', async ({ APIManager }) => {
  7  |     // An empty patch must either be a no-op or a controlled client error.
  8  |     await withTestObject(APIManager.restfulApi, async (created) => {
  9  |       const response = await APIManager.restfulApi.patchObject(created.id, {});
  10 |       expect(response.status()).toBeLessThan(500);
  11 | 
  12 |       if (response.ok()) {
  13 |         const body: unknown = await response.json();
  14 |         expect(parseAPIObject(body)).toEqual(created);
  15 |       } else {
  16 |         await expectClientError(response);
  17 |       }
  18 | 
  19 |       const getResponse = await APIManager.restfulApi.getObject(created.id);
  20 |       const persistedBody: unknown = await getResponse.json();
> 21 |       expect(parseAPIObject(persistedBody)).toEqual(created);
     |                                             ^ Error: expect(received).toEqual(expected) // deep equality
  22 |     });
  23 |   });
  24 | });
  25 | 
```