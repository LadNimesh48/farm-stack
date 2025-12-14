import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import Task from './Task';

const AllTask = () => {
  const { tasks } = useTaskContext();

  if (!tasks || tasks.length === 0) {
    return <p className="text-center mt-8">No tasks available</p>;
  }

  return (
    <>
        <h1 className='text-3xl font-black'>Total : ({tasks.length })</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        {tasks.map((task, index) => (
            <Task key={task._id || index} data={task} />
        ))}
        </div>
    </>
  );
};

export default AllTask;
