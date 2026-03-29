import { addTask } from './services/add.js';
import { listTask, listAllTasks } from './services/list.js';
import { deleteTask } from './services/delete.js';
import { updateTask, markTaskInProgress, markTaskDone } from './services/update.js';
import { getCommands } from './services/commands.js';

const args = process.argv;
// console.log(args);

const command = args[2];

if(command=="help"){
    getCommands();
}else if(command=="add"){
    const description = args[3];
    addTask(description);
}else if(command=="list"){
    const status = args[3];
    if(status){
        console.log(`Listing tasks with status: ${status}`);
        listTask(status);
    }else{
        listAllTasks();
    }
}else if(command=="delete"){
    const id = parseInt(args[3]);
    deleteTask(id);
}else if(command=="update"){
    const id = parseInt(args[3]);
    const description = args[4];
    updateTask(id, description);
}else if(command=="mark-in-progress"){
    const id = parseInt(args[3]);
    markTaskInProgress(id);
}else if(command=="mark-done"){
    const id = parseInt(args[3]);
    markTaskDone(id);
}
