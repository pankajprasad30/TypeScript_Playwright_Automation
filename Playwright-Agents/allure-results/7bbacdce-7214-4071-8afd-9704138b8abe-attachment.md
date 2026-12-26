# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api_test\public-objects\post-unicode-name.spec.ts >> Create Objects with POST >> Create an object with a Unicode and punctuation name
- Location: tests\api_test\public-objects\post-unicode-name.spec.ts:6:3

# Error details

```
Error: Create test object returned 405: {"error":"You’ve reached the daily request limit for our public API (50 requests per 24 hours). Create a free account or sign in at https://restful-api.dev/sign-in to increase your limits and unlock advanced features"}

expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1   | import { randomUUID } from 'node:crypto';
  2   | import { APIResponse, expect } from '@playwright/test';
  3   | import { RestFul } from '../../../api/api_actions/restful_api';
  4   | import { JsonValue } from '../../../api/common/APIBase';
  5   | 
  6   | export type APIObject = {
  7   |   id: string;
  8   |   name: string;
  9   |   data: JsonValue;
  10  |   createdAt?: string | number;
  11  |   updatedAt?: string | number;
  12  | };
  13  | 
  14  | export type APIObjectPayload = {
  15  |   name: string;
  16  |   data: JsonValue;
  17  | };
  18  | 
  19  | export function isJsonValue(value: unknown): value is JsonValue {
  20  |   if (
  21  |     value === null ||
  22  |     typeof value === 'string' ||
  23  |     typeof value === 'number' ||
  24  |     typeof value === 'boolean'
  25  |   ) {
  26  |     return true;
  27  |   }
  28  | 
  29  |   if (Array.isArray(value)) {
  30  |     return value.every(isJsonValue);
  31  |   }
  32  | 
  33  |   if (typeof value !== 'object') {
  34  |     return false;
  35  |   }
  36  | 
  37  |   return Object.values(value).every(isJsonValue);
  38  | }
  39  | 
  40  | export function parseAPIObject(value: unknown): APIObject {
  41  |   if (
  42  |     typeof value !== 'object' ||
  43  |     value === null ||
  44  |     Array.isArray(value)
  45  |   ) {
  46  |     throw new Error('Expected the API response to be an object.');
  47  |   }
  48  | 
  49  |   const record = value as Record<string, unknown>;
  50  |   if (
  51  |     typeof record.id !== 'string' ||
  52  |     typeof record.name !== 'string' ||
  53  |     !Object.prototype.hasOwnProperty.call(record, 'data') ||
  54  |     !isJsonValue(record.data)
  55  |   ) {
  56  |     throw new Error('API object response is missing a valid id, name, or data field.');
  57  |   }
  58  | 
  59  |   return {
  60  |     id: record.id,
  61  |     name: record.name,
  62  |     data: record.data,
  63  |     ...(typeof record.createdAt === 'string' || typeof record.createdAt === 'number'
  64  |       ? { createdAt: record.createdAt }
  65  |       : {}),
  66  |     ...(typeof record.updatedAt === 'string' || typeof record.updatedAt === 'number'
  67  |       ? { updatedAt: record.updatedAt }
  68  |       : {}),
  69  |   };
  70  | }
  71  | 
  72  | export function parseAPIObjectList(value: unknown): APIObject[] {
  73  |   if (!Array.isArray(value)) {
  74  |     throw new Error('Expected the API response to be an array.');
  75  |   }
  76  |   return value.map(parseAPIObject);
  77  | }
  78  | 
  79  | export function uniqueObjectPayload(
  80  |   prefix = 'playwright-api',
  81  |   data: JsonValue = { source: 'playwright-api-test' },
  82  | ): APIObjectPayload {
  83  |   return {
  84  |     name: `${prefix}-${randomUUID()}`,
  85  |     data,
  86  |   };
  87  | }
  88  | 
  89  | export async function createTestObject(
  90  |   api: RestFul,
  91  |   payload: APIObjectPayload = uniqueObjectPayload(),
  92  | ): Promise<APIObject> {
  93  |   const response = await api.createObject(payload);
  94  |   expect(
  95  |     response.ok(),
  96  |     `Create test object returned ${response.status()}: ${await response.text()}`,
> 97  |   ).toBeTruthy();
      |     ^ Error: Create test object returned 405: {"error":"You’ve reached the daily request limit for our public API (50 requests per 24 hours). Create a free account or sign in at https://restful-api.dev/sign-in to increase your limits and unlock advanced features"}
  98  |   const body: unknown = await response.json();
  99  |   const created = parseAPIObject(body);
  100 |   expect(created.name).toBe(payload.name);
  101 |   return created;
  102 | }
  103 | 
  104 | export async function deleteTestObject(api: RestFul, id: string): Promise<void> {
  105 |   const response = await api.deleteObject(id);
  106 |   if (!response.ok() && response.status() !== 404) {
  107 |     throw new Error(`Cleanup failed for test object ${id}: HTTP ${response.status()}`);
  108 |   }
  109 | }
  110 | 
  111 | export async function withTestObject<T>(
  112 |   api: RestFul,
  113 |   run: (object: APIObject) => Promise<T>,
  114 |   payload: APIObjectPayload = uniqueObjectPayload(),
  115 | ): Promise<T> {
  116 |   const object = await createTestObject(api, payload);
  117 |   try {
  118 |     return await run(object);
  119 |   } finally {
  120 |     await deleteTestObject(api, object.id);
  121 |   }
  122 | }
  123 | 
  124 | export async function expectNotRateLimited(response: APIResponse): Promise<void> {
  125 |   const body = await response.text();
  126 |   expect(body.toLowerCase(), 'The API daily request limit was reached').not.toContain('daily request limit');
  127 | }
  128 | 
  129 | export async function expectClientError(response: APIResponse): Promise<void> {
  130 |   await expectNotRateLimited(response);
  131 |   expect(response.status(), `Expected a 4xx response, received ${response.status()}`).toBeGreaterThanOrEqual(400);
  132 |   expect(response.status(), `Expected a 4xx response, received ${response.status()}`).toBeLessThan(500);
  133 | }
  134 | 
  135 | export function expectJsonContentType(contentType: string | undefined): void {
  136 |   expect(contentType).toMatch(/^application\/json(?:\s*;|$)/i);
  137 | }
  138 | 
```