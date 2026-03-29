import fs from 'fs';

export function deleteTask(id){
    const filePath = 'tasks.json';
    if(fs.existsSync(filePath)){
        const data = fs.readFileSync(filePath, 'utf-8');
        const jsonData = data ? JSON.parse(data) : { tasks: [] };
        const tasks = jsonData.tasks;
        const filteredTasks = tasks.filter(task => task.id !== id);
        if(filteredTasks.length === tasks.length){
            console.log(`Task with id ${id} not found.`);
            return;
        }
        jsonData.tasks = filteredTasks;
        fs.writeFileSync(filePath, JSON.stringify(jsonData, null, 2));
        console.log(`Task with id ${id} deleted successfully.`);
    } else {
        console.log("No tasks found.");
    }
}