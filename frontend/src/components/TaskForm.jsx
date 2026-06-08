import { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { useCreateTaskMutation } from '../store/apis/taskApi';

const TaskForm = () => {
    const navigate = useNavigate();
    const [createTask, { isLoading }] = useCreateTaskMutation();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'medium',
        status: 'pending',
        category: 'University',
        deadline: '',
    });

    const onChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title.trim() || !formData.description.trim()) {
            toast.error('Title and description are required');
            return;
        }

        const result = await createTask(formData);

        if (result.error) {
            toast.error(result.error.data?.message || 'Task creation failed');
        } else {
            toast.success('Task created successfully!');
            setFormData({
                title: '',
                description: '',
                priority: 'medium',
                status: 'pending',
                category: 'University',
                deadline: '',
            });
            navigate('/alltasks');
        }
    };

    return (
        <section className='form'>
            <form onSubmit={onSubmit}>
                <div className='form-group'>
                    <label>Task Title</label>
                    <input
                        type='text'
                        name='title'
                        value={formData.title}
                        onChange={onChange}
                        placeholder='Enter task title'
                        required
                    />
                </div>

                <div className='form-group'>
                    <label>Description</label>
                    <textarea
                        name='description'
                        value={formData.description}
                        onChange={onChange}
                        placeholder='Enter task description'
                        required
                    />
                </div>

                <div className='form-group'>
                    <label>Priority</label>
                    <select name='priority' value={formData.priority} onChange={onChange}>
                        <option value='low'>Low</option>
                        <option value='medium'>Medium</option>
                        <option value='high'>High</option>
                    </select>
                </div>

                <div className='form-group'>
                    <label>Status</label>
                    <select name='status' value={formData.status} onChange={onChange}>
                        <option value='pending'>Pending</option>
                        <option value='in-progress'>In Progress</option>
                        <option value='completed'>Completed</option>
                    </select>
                </div>

                <div className='form-group'>
                    <label>Category</label>
                    <input
                        type='text'
                        name='category'
                        value={formData.category}
                        onChange={onChange}
                    />
                </div>

                <div className='form-group'>
                    <label>Deadline</label>
                    <input
                        type='date'
                        name='deadline'
                        value={formData.deadline}
                        onChange={onChange}
                    />
                </div>

                <button className='btn btn-block' type='submit' disabled={isLoading}>
                    {isLoading ? 'Adding...' : 'Add Task'}
                </button>
            </form>
        </section>
    );
};

export default TaskForm;