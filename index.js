import express from 'express';
import taskRouter from './routes/tasks.js';

const PORT = process.env.PORT || 8000;

const app = express();

app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Todo API is running!',
    endpoints: {
      getAllTasks:   'GET    /tasks',
      getOneTask:    'GET    /tasks/:id',
      createTask:    'POST   /tasks',
      updateTitle:   'PUT    /tasks/:id',
      toggleStatus:  'PATCH  /tasks/:id',
      deleteTask:    'DELETE /tasks/:id'
    }
  });
});

app.use('/tasks',taskRouter);

app.listen(PORT, ()=>{
    console.log(`Server is up running on port ${PORT} and http://localhost:${PORT}`);
});