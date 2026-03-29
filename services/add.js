import fs from 'fs';
import Task from '../models/task.js';

export function addTask(description) {

    const filePath = 'tasks.json';
    let jsonData = { tasks: [] };

    if(fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath, 'utf-8');
        jsonData = data ? JSON.parse(data) : { tasks: [] };
    }

    const tasks = jsonData.tasks;
    const maxId = tasks.reduce((max, task) => Math.max(max, task.id), 0);
    const newTask = new Task(maxId + 1, description);
    tasks.push(newTask);
    fs.writeFileSync(filePath, JSON.stringify(jsonData, null, 2));
    console.log(`Task added successfully with task id : ${newTask.id}`);
}