import fs from 'fs';

export function listTask(status){
    const filePath = 'tasks.json';
    if(fs.existsSync(filePath)){
        const data = fs.readFileSync(filePath, 'utf-8');
        const jsonData = data ? JSON.parse(data) : { tasks: [] };
        const tasks = jsonData.tasks;
        const filteredTasks = tasks.filter(task => task.status === status);
        if (filteredTasks.length > 0) {
            console.table(filteredTasks);
        } else {
            console.log("No tasks found.");
        }
    }
}

export function listAllTasks(){
    const filePath = 'tasks.json';
    if(fs.existsSync(filePath)){
        const data = fs.readFileSync(filePath, 'utf-8');
        const jsonData = data ? JSON.parse(data) : { tasks: [] };
        if (jsonData.tasks.length > 0) {
            console.table(jsonData.tasks);
        } else {
            console.log("No tasks found.");
        }
    }
}