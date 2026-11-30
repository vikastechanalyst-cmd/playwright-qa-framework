import { expect } from '@playwright/test';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

/** Checks that a response body has the shape of a Post. */
export function expectValidPost(value: unknown): asserts value is Post {
  expect(value).toEqual(
    expect.objectContaining({
      userId: expect.any(Number),
      id: expect.any(Number),
      title: expect.any(String),
      body: expect.any(String),
    }),
  );
}
