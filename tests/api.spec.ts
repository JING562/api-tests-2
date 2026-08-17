import { test, expect } from '@playwright/test';

test.describe('JSONPlaceholder API Tests', () => {

  test('GET - retrieve a specific post', async ({ request }) => {
    const response = await request.get('/posts/1');
    
    // Assert response status code
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    // Assert response body contents
    const body = await response.json();
    expect(body).toHaveProperty('id', 1);
    expect(body).toHaveProperty('userId');
    expect(body.title).toContain('sunt aut facere');
  });


  test('POST - create a new post', async ({ request }) => {
    const response = await request.post('/posts', {
      data: {
        title: 'foo',
        body: 'bar',
        userId: 1,
      }
    });

    // Assert creation success
    expect(response.status()).toBe(201);
    
    const body = await response.json();
    expect(body).toEqual({
      id: 101, // Mock API always returns 101 for new items
      title: 'foo',
      body: 'bar',
      userId: 1
    });
  });

  test('PUT - update an existing post', async ({ request }) => {
    const response = await request.put('/posts/1', {
      data: {
        id: 1,
        title: 'updated title',
        body: 'updated body',
        userId: 1,
      }
    });

    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.title).toBe('updated title');
    expect(body.body).toBe('updated body');
  });

  test('DELETE - remove a post', async ({ request }) => {
    const response = await request.delete('/posts/1');
    
    // Mock API returns 200 for successful deletion
    expect(response.status()).toBe(200);
  });
});
