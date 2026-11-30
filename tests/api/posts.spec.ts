import { test, expect } from '@playwright/test';
import { expectValidPost } from '../../utils/schemas';

// JSONPlaceholder is a public practice API. It accepts writes but doesn't save them,
// so each write test checks the response only.
test.describe('Posts API', () => {
  test('GET a single post returns a valid post', { tag: '@smoke' }, async ({ request }) => {
    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    const body = await response.json();
    expectValidPost(body);
    expect(body.id).toBe(1);
  });

  test('GET posts filtered by user returns only that user\'s posts', async ({ request }) => {
    const response = await request.get('/posts', { params: { userId: 1 } });

    expect(response.status()).toBe(200);
    const posts: unknown[] = await response.json();
    expect(posts.length).toBeGreaterThan(0);
    for (const post of posts) {
      expectValidPost(post);
      expect(post.userId).toBe(1);
    }
  });

  test('POST creates a post', async ({ request }) => {
    const newPost = { title: 'QA automation', body: 'Created by an API test', userId: 1 };
    const response = await request.post('/posts', { data: newPost });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expectValidPost(body);
    expect(body).toMatchObject(newPost);
  });

  test('PUT replaces a post', async ({ request }) => {
    const updated = { id: 1, title: 'Replaced title', body: 'Replaced body', userId: 1 };
    const response = await request.put('/posts/1', { data: updated });

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(updated);
  });

  test('PATCH updates only the fields sent', async ({ request }) => {
    const response = await request.patch('/posts/1', { data: { title: 'Patched title' } });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expectValidPost(body);
    expect(body.title).toBe('Patched title');
    expect(body.body.length).toBeGreaterThan(0);
  });

  test('DELETE removes a post', async ({ request }) => {
    const response = await request.delete('/posts/1');
    expect(response.status()).toBe(200);
  });

  test('GET a post that does not exist returns 404', async ({ request }) => {
    const response = await request.get('/posts/99999');
    expect(response.status()).toBe(404);
  });
});
