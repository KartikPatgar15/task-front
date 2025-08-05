import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../css/Home.css';

export default function Edit() {
  const { id } = useParams();               // Get task ID from route
  const navigate = useNavigate();           // Hook for navigation
  const [name, setName] = useState('');     // Local state for input

  // Fetch existing task data
  useEffect(() => {
    axios.get(`http://localhost:5000/api/tasks/${id}`)
      .then((res) => {
        setName(res.data.title);            // Set task title in state
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

  // Update the task
  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:5000/api/tasks/${id}`, { title: name });
      navigate('/');                        // Go back to Home after update
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className='main'>
      <div className='tasks'>
        <h2 className='task_manager'>Edit the task</h2>
        <input
          type="text"
          placeholder="Edit task title"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className='btn' onClick={handleUpdate}>Update</button>
      </div>
    </div>
  );
}
