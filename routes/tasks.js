import express from 'express';

const router = express.Router();
let tasks = [];

// GET /tasks - get all tasks
router.get('/', (req, res)=>{
    res.status(200).json(tasks);
});

// GET /tasks/:id - get one task
router.get('/:id', (req, res)=>{
    const task = tasks.find(t => t.id == req.params.id);
    if(!task) return res.status(404).json({message: 'Task not found'});
    res.status(200).json(task);
});

// POST /tasks - create a task 
router.post('/', (req, res)=>{
    if(!req.body.title || req.body.title.trim() === ''){
        return res.status(400).json({message: 'Title is required'});
    }

    const newTask = {
        id: crypto.randomUUID(),
        title: req.body.title.trim(),
        completed: false
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// PUT /tasks/:id - update title 
router.put('/:id', (req, res)=>{
    const task = tasks.find(t => t.id === req.params.id);
    if(!task) return res.status(404).json({message: 'Task not found'});

    if(!req.body.title || req.body.title.trim() === ''){
        return res.status(400).json({message: 'Title cannot be empty'});
    }

    task.title = req.body.title.trim();
    res.status(200).json(task);
});

// PATCH /tasks/:id - toggle completed
router.patch('/:id', (req, res)=>{
    const task = tasks.find(t => t.id === req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    task.completed = req.body.completed;
    res.status(200).json(task);
})

// DELETE /tasks/:id — delete a task
router.delete('/:id', (req, res) => {
    const index = tasks.findIndex(t => t.id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Task not found' });

    tasks.splice(index, 1);
    res.status(200).json({ message: 'Task deleted successfully' });
    });

export default router;