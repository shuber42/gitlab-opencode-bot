import request from 'supertest';
import { app } from '../../src/index.js';

describe('PUT /api/todos/:id/toggle', () => {
  beforeEach(async () => {
    const { todosMap } = await import('../../src/services/todos.js');
    todosMap.clear();
  });

  it('404 when todo does not exist', async () => {
    const res = await request(app).put('/api/todos/999/toggle');
    expect(res.status).toBe(404);
  });

  it('completes an uncompleted TODO and returns updated entity', async () => {
    const createRes = await request(app).post('/api/todos').send({ title: 'Test task' });
    expect(createRes.status).toBe(201);
    const todoId = createRes.body.id;
    expect(createRes.body.completed).toBe(false);

    const toggleRes = await request(app).put(`/api/todos/${todoId}/toggle`);
    expect(toggleRes.status).toBe(200);
    expect(toggleRes.body.completed).toBe(true);
    expect(toggleRes.body.id).toBe(todoId);
  });

  it('uncompletes a completed TODO', async () => {
    const createRes = await request(app).post('/api/todos').send({ title: 'Already done' });
    const todoId = createRes.body.id;

    await request(app).put(`/api/todos/${todoId}/toggle`);
    const toggleBack = await request(app).put(`/api/todos/${todoId}/toggle`);
    expect(toggleBack.status).toBe(200);
    expect(toggleBack.body.completed).toBe(false);
  });

});
