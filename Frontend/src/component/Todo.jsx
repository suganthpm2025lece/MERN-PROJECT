import { Card, CardContent, CardHeader, CardTitle,CardAction } from '@/components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
// import { Label } from '../components/ui/label';
import axios from 'axios';
import React, { useState } from 'react';

const Todo = () => {
    const [todos, setTodos] = useState([
        {
            id: 1,
            task: "Reading",
            completed: false
        },
        {
            id: 2,
            task: "Writing",
            completed: true
        }
    ]);

    const [task, setTask] = useState("");
    const [editing, setEditing] = useState(false);

    const handleChange = (e) => {
        setTask(e.target.value);
    };

    const handleDelete = (id) => {
        setTodos((currentTodos) =>
            currentTodos.filter((todo) => todo.id !== id)
        );
    };

    const handleEdit = (todo) => {
        setTask(todo.task);
        setEditing(todo.id);
    };

    const handleAddorEdit = (e) => {
        e.preventDefault();

        if (editing) {
            setTodos(todos.map((todo) =>
                todo.id === editing
                    ? { ...todo, task: task }
                    : todo
            ));

            setEditing(false);
        }
        else {
            setTodos([
                ...todos,
                {
                    id: Date.now(),
                    task: task,
                    completed: false
                }
            ]);
        }

        setTask("");
    };
    const handleComplete = (id) => {
        setTodos(todos.map((todo) =>
            todo.id === id? { ...todo, completed: !todo.completed }: todo
        ));
    };
    return (
        <div>
            <form onSubmit={handleAddorEdit}>
                <label htmlFor="todo-task">Task :</label>

                <Input
                    type="text"
                    id="todo-task"
                    placeholder="Enter the task"
                    name="task"
                    value={task}
                    onChange={handleChange}
                />

                <Button type="submit" variant="destructive">
                    {editing ? "Update" : "Add"}
                </Button>
            </form>

            {todos.map((todo) => (
                <Card key={todo.id}>
                    <CardHeader>
                        <CardTitle>
                            <span>{todo.task}</span>
                        </CardTitle>
                        <CardAction>
                          <Button onClick={() => handleComplete(todo.id)}> {todo.completed ? "Completed" : "In Progress"}
                            </Button>
                        </CardAction>
                    </CardHeader>

                    <CardContent>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleEdit(todo)}
                        >
                            ✏️Edit
                        </Button>

                        <Button
                            type="button"
                            variant="destructive"
                            onClick={() => handleDelete(todo.id)}
                        >
                            🗑️Delete
                        </Button>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

export default Todo;