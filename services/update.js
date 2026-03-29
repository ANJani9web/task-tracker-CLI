import fs from 'fs';
import { getCurrentISTTime } from '../utils/date.js';
import STATUS from '../models/status.js';

export function updateTask(id, description) {
    const filePath = 'tasks.json';
    if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath, 'utf-8');
        const jsonData = data ? JSON.parse(data) : { tasks: [] };
        const tasks = jsonData.tasks;
        const task = tasks.find(task => task.id === id);
        if (task) {
            task.description = description;
            task.updatedAt = getCurrentISTTime();
            fs.writeFileSync(filePath, JSON.stringify(jsonData, null, 2));
            console.log(`Task with id ${id} updated successfully.`);
        } else {
            console.log(`Task with id ${id} not found.`);
        }
    } else {
        console.log("No tasks found.");
    }
}

export function markTaskInProgress(id) {
    const filePath = 'tasks.json';
    if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath, 'utf-8');
        const jsonData = data ? JSON.parse(data) : { tasks: [] };

        const tasks = jsonData.tasks;
        const task = tasks.find(task => task.id === id);
        if (task) {
            task.status = STATUS.IN_PROGRESS;
            task.updatedAt = getCurrentISTTime();
            fs.writeFileSync(filePath, JSON.stringify(jsonData, null, 2));
            console.log(`Task with id ${id} marked as in-progress.`);
        } else {
            console.log(`Task with id ${id} not found.`);
        }
    } else {
        console.log("No tasks found.");
    }
}

export function markTaskDone(id) {
    const filePath = 'tasks.json';
    if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath, 'utf-8');
        const jsonData = data ? JSON.parse(data) : { tasks: [] };

        const tasks = jsonData.tasks;
        const task = tasks.find(task => task.id === id);
        if (task) {
            task.status = STATUS.DONE;
            task.updatedAt = getCurrentISTTime();
            fs.writeFileSync(filePath, JSON.stringify(jsonData, null, 2));
            console.log(`Task with id ${id} marked as done.`);
        } else {
            console.log(`Task with id ${id} not found.`);
        }
    } else {
        console.log("No tasks found.");
    }
}
