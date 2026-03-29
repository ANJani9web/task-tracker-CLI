# Task Tracker CLI

Sample solution for the [task-tracker challenge](https://roadmap.sh/projects/task-tracker) from [roadmap.sh](https://roadmap.sh/).

A simple command-line interface (CLI) application for managing tasks. Built with Node.js and stores data in JSON format.

## Features

- ✅ Add new tasks
- 📋 List all tasks or filter by status
- ✏️ Update task descriptions
- ❌ Delete tasks
- 🔄 Mark tasks as in-progress
- ✔️ Mark tasks as done
- 💾 Persistent storage in JSON file

## Installation

1. Clone or download this repository
2. Make sure you have Node.js installed
3. Navigate to the project directory

```bash
cd task-tracker
```

## Usage

Run the application using Node.js with the following commands:

### Available Commands

| Command | Description | Example |
|---------|-------------|---------|
| `help` | Show available commands | `node main.js help` |
| `add` | Add a new task | `node main.js add "Buy groceries"` |
| `list` | List all tasks or filter by status | `node main.js list` or `node main.js list todo` |
| `update` | Update task description | `node main.js update 1 "Updated description"` |
| `delete` | Delete a task | `node main.js delete 1` |
| `mark-in-progress` | Mark task as in progress | `node main.js mark-in-progress 1` |
| `mark-done` | Mark task as completed | `node main.js mark-done 1` |

### Task Statuses

- `todo` - Task is pending
- `in-progress` - Task is currently being worked on
- `done` - Task is completed

### Examples

```bash
# Get help
node main.js help

# Add a new task
node main.js add "Complete the project documentation"

# List all tasks
node main.js list

# List tasks with specific status
node main.js list todo
node main.js list in-progress
node main.js list done

# Update a task description
node main.js update 1 "Complete the updated project documentation"

# Mark task as in progress
node main.js mark-in-progress 1

# Mark task as done
node main.js mark-done 1

# Delete a task
node main.js delete 1
```

## Project Structure

```
task-tracker/
├── main.js                 # Main entry point and command router
├── tasks.json              # JSON file storing tasks (created automatically)
├── services/
│   ├── add.js              # Add task functionality
│   ├── list.js             # List tasks functionality
│   ├── delete.js           # Delete task functionality
│   ├── update.js           # Update task functionality
│   └── commands.js         # Help commands display
└── README.md               # Project documentation
```

## Data Storage

Tasks are stored in a `tasks.json` file in the following format:

```json
{
  "tasks": [
    {
      "id": 2,
      "description": "Buy Milk",
      "status": "done",
      "createdAt": "29 March 2026 at 04:49:38 pm",
      "updatedAt": "29 March 2026 at 04:59:56 pm"
    }
  ]
}
```

## Requirements

- Node.js (version 14 or higher)
- ES6 modules support

## Development

The project uses ES6 modules. Make sure your `package.json` includes:

```json
{
  "type": "module"
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test your changes
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Roadmap

Future enhancements could include:
- Task priorities
- Due dates
- Task categories/tags
- Export to different formats
- Task search functionality
- Configuration file support