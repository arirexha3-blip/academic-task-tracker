import { useState } from 'react';
import { useDeleteTaskMutation, useUpdateTaskMutation } from '../store/apis/taskApi';
import { toast } from 'react-toastify';
import { MdOutlineEdit, MdOutlineSave, MdOutlineDelete } from "react-icons/md";

const TaskItem = ({ task }) => {
    const [updateTask] = useUpdateTaskMutation();
    const [deleteTask] = useDeleteTaskMutation();

    const [isEditing, setIsEditing] = useState(false);

    const [editedTask, setEditedTask] = useState({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'pending',
        priority: task.priority || 'medium',
        category: task.category || 'General',
    });

    const onChange = (e) => {
        setEditedTask({
            ...editedTask,
            [e.target.name]: e.target.value,
        });
    };

    const handleDelete = async () => {
        const result = await deleteTask(task._id);

        if (result.error) {
            toast.error(result.error.data?.message || 'Task deletion failed');
        } else {
            toast.success('Task deleted successfully');
        }
    };

    const handleUpdate = async () => {
        if (!editedTask.title.trim() || !editedTask.description.trim()) {
            toast.error('Title and description are required');
            return;
        }

        const result = await updateTask({
            id: task._id,
            ...editedTask,
        });

        if (result.error) {
            toast.error(result.error.data?.message || 'Failed to update task');
        } else {
            toast.success('Task updated successfully');
            setIsEditing(false);
        }
    };

    return (
        <div className='task'>
            {isEditing ? (
                <button onClick={handleUpdate} className='edit'>
                    <MdOutlineSave />
                </button>
            ) : (
                <button onClick={() => setIsEditing(true)} className='edit'>
                    <MdOutlineEdit />
                </button>
            )}

            <button onClick={handleDelete} className='close'>
                <MdOutlineDelete />
            </button>

            <div>{new Date(task.createdAt).toLocaleString('sq-AL')}</div>

            {isEditing ? (
                <>
                    <input
                        name='title'
                        value={editedTask.title}
                        onChange={onChange}
                        className='edit-input'
                    />

                    <textarea
                        name='description'
                        value={editedTask.description}
                        onChange={onChange}
                    />

                    <select name='status' value={editedTask.status} onChange={onChange}>
                        <option value='pending'>Pending</option>
                        <option value='in-progress'>In Progress</option>
                        <option value='completed'>Completed</option>
                    </select>

                    <select name='priority' value={editedTask.priority} onChange={onChange}>
                        <option value='low'>Low</option>
                        <option value='medium'>Medium</option>
                        <option value='high'>High</option>
                    </select>

                    <input
                        name='category'
                        value={editedTask.category}
                        onChange={onChange}
                    />
                </>
            ) : (
                <>
                    <h2>{task.title}</h2>
                    <p>{task.description}</p>
                    <p><strong>Status:</strong> {task.status}</p>
                    <p><strong>Priority:</strong> {task.priority}</p>
                    <p><strong>Category:</strong> {task.category}</p>
                    {task.deadline && (
                        <p>
                            <strong>Deadline:</strong>{' '}
                            {new Date(task.deadline).toLocaleDateString('sq-AL')}
                        </p>
                    )}
                </>
            )}
        </div>
    );
};

export default TaskItem;