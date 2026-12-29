function TodoList({ tasks, toggleTask, deleteTask, editTask }) {
    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <h3>No tasks yet!</h3>
                <p>Add your first task and start being productive.</p>
            </div>
        );
    }

    return (
        <div className="todo-list">
            {tasks.map((task) => (
                <div className="todo-item" key={task.id}>

                    <div className="task-info">
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(task.id)}
                        />

                        <span className={task.completed ? "completed-task" : ""}>
                            {task.title}
                        </span>
                    </div>

                    <div className="task-actions">
                        <button onClick={() => editTask(task.id)}>
                            Edit
                        </button>

                        <button onClick={() => deleteTask(task.id)}>
                            Delete
                        </button>
                    </div>

                </div>
            ))}
        </div>
    );
}

export default TodoList;