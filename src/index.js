import express from 'express';
import todosRouter from './routes/todos.js';

const app = express();
app.use(express.json());
app.use('/api', todosRouter);

const PORT = process.env.PORT || 3456;

let server;
if (process.env.NODE_ENV !== 'test') {
  server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export { app };
export default app;
