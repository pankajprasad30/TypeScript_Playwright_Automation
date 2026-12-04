# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api_test\public-objects\patch-data-only.spec.ts >> Partially Update Objects with PATCH >> Patch only the data field
- Location: tests\api_test\public-objects\patch-data-only.spec.ts:6:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 0

@@ -3,7 +3,6 @@
      "generation": 4,
      "price": 99.5,
    },
    "id": "ff808181a2289a8e01a2407468c701de",
    "name": "patch-data-1796377700213",
-   "updatedAt": 1796377700774,
  }
```

# Test source

```ts
  1  | import { expect } from '@playwright/test';
  2  | import { test } from '../../../fixtures/apiFixture';
  3  | import { parseAPIObject, withTestObject } from './helpers';
  4  | 
  5  | test.describe('Partially Update Objects with PATCH', () => {
  6  |   test('Patch only the data field', async ({ APIManager }) => {
  7  |     // Change only data and verify the omitted name and ID remain unchanged.
  8  |     await withTestObject(APIManager.restfulApi, async (created) => {
  9  |       const replacementData = { generation: 4, price: 99.5 };
  10 |       const response = await APIManager.restfulApi.patchObject(created.id, {
  11 |         data: replacementData,
  12 |       });
  13 |       expect(response.ok()).toBeTruthy();
  14 | 
  15 |       const responseBody: unknown = await response.json();
  16 |       const updated = parseAPIObject(responseBody);
  17 |       expect(updated.id).toBe(created.id);
  18 |       expect(updated.name).toBe(created.name);
  19 |       expect(updated.data).toMatchObject(replacementData);
  20 | 
  21 |       const getResponse = await APIManager.restfulApi.getObject(created.id);
  22 |       const persistedBody: unknown = await getResponse.json();
> 23 |       expect(parseAPIObject(persistedBody)).toEqual(updated);
     |                                             ^ Error: expect(received).toEqual(expected) // deep equality
  24 |     }, {
  25 |       name: `patch-data-${Date.now()}`,
  26 |       data: { original: true },
  27 |     });
  28 |   });
  29 | });
  30 | 
```