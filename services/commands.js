const commands = [
    "for adding a task : node main.js add \"Buy Milk\"",
    "for listing all tasks : node main.js list",
    "for listing tasks done status : node main.js list done",
    "for listing tasks in-progress status : node main.js list in-progress",
    "for listing tasks todo status : node main.js list todo",
    "for updating a task : node main.js update 1 \"Buy Bread\"",
    "for deleting a task : node main.js delete 1",
    "for marking a task as in-progress : node main.js mark-in-progress 1",
    "for marking a task as done : node main.js mark-done 1"
]

export function getCommands() {
    commands.forEach((command)=>{
        console.log(command);
    });
    return commands;
}