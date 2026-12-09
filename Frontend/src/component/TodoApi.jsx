
import { Card, CardContent, CardHeader, CardTitle, CardAction } from '@/components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import axios from 'axios';
import React, { useState, useEffect } from 'react';

const TodoApi = () => {
    const [todos, setTodos] = useState([]);
    const [task, setTask] = useState("");
    const [editing, setEditing] = useState(false);

    const API = `http://localhost:3000/todo/`;

    useEffect(() => {
        fetchApi();
    }, []);

    const fetchApi = async () => {
        try {
            const res = await axios.get(API, { withCredentials: true });
            setTodos(res.data);
        }
        catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        setTask(e.target.value);
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API}${id}`, {
                withCredentials: true
            });
            fetchApi();
        }
        catch (err) {
            console.log(err);
        }
    };

    const handleEdit = (todo) => {
        setTask(todo.task);
        setEditing(todo._id);
    };

    const handleAddorEdit = async (e) => {
        e.preventDefault();

        try {
            if (!task.trim()) {
                alert("Please enter a task");
                return;
            }

            if (editing) {
                await axios.put(
                    `${API}${editing}`,
                    { task },
                    { withCredentials: true }
                );
            }
            else {
                await axios.post(
                    API,
                    { task },
                    { withCredentials: true }
                );
            }

            fetchApi();
            setEditing(false);
            setTask("");

        }
        catch (err) {
            console.log("Error:", err.response?.data || err.message);
            alert(err.response?.data?.message || "Task not added");
        }
    };

    const handleComplete = async (todo) => {
        try {
            await axios.put(
                `${API}${todo._id}`,
                { completed: !todo.completed },
                { withCredentials: true }
            );

            fetchApi();
        }
        catch (err) {
            console.log(err);
        }
    };

    return (
        <div>
            <form onSubmit={(e) => handleAddorEdit(e)}>
                <label htmlFor="todo-task">Task :</label>

                <Input
                    type="text"
                    id="todo-task"
                    placeholder="Enter the task"
                    name="task"
                    value={task}
                    onChange={(e) => handleChange(e)}
                />

                <Button type="submit" variant="destructive">
                    {editing ? "Update" : "Add"}
                </Button>
            </form>

            {todos.map((todo) => (
                <Card key={todo._id}>
                    <CardHeader>
                        <CardTitle>
                            <span>{todo.task}</span>
                        </CardTitle>

                        <CardAction>
                            <Button onClick={() => handleComplete(todo)}>
                                {todo.completed ? "Completed" : "In Progress"}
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
                            onClick={() => handleDelete(todo._id)}
                        >
                            🗑️Delete
                        </Button>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

export default TodoApi;
