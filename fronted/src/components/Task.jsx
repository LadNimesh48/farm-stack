import React, { useState } from 'react';
import { toast } from 'react-toastify';
import axiosClient from '../utils/axiosClient';
import { useTaskContext } from '../context/TaskContext';
import Swal from 'sweetalert2';

const Task = ({ data }) => {

    const {fetchAllTask} = useTaskContext()
    const [isUpdateLoading, setIsUpdateLoading]  = useState(false)
    const [isDeleteLoading, setIsDeleteLoading]  = useState(false)

    // Update Task
    const updateTask = async () => {
        const result = await Swal.fire({
            title: 'Mark as complete?',
            text: 'Do you want to mark this task as completed?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes, update',
            cancelButtonText: 'Cancel',
            confirmButtonColor: '#2563eb', // blue-600
            cancelButtonColor: '#6b7280', // gray-500
        });

        if (!result.isConfirmed) return;

        try {
            setIsUpdateLoading(true)
            const response = await axiosClient.patch("/update/" + data._id)
            // const result = response.data
            toast.success(response.data.msg)
            await fetchAllTask()
        } catch (error) {
            toast.error(error?.response?.data?.detail ||  error?.response?.data || error?.message)
        } finally {
            setIsUpdateLoading(false)
        }
    }

    // Delate Task 
    const deleteTask = async () => {

        const result = await Swal.fire({
            title: 'Are you sure?',
            text: 'This task will be permanently deleted!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete',
            cancelButtonText: 'Cancel',
            confirmButtonColor: '#dc2626', // red-600
            cancelButtonColor: '#6b7280', // gray-500
        });

        if (!result.isConfirmed) return;

        try {
            setIsDeleteLoading(true)
            const response = await axiosClient.delete("/delete/" + data._id)
            //const result = response.data
            toast.success(response.data.msg)
            await fetchAllTask()
        } catch (error) {
            toast.error(error?.response?.data?.detail ||  error?.response?.data || error?.message)
        } finally {
            setIsDeleteLoading(false)
        }
    }


  return (
    <div className="w-full p-4">
      <div className="py5 px-4 border rounded shadow">
        <p className={`text-3xl font-bold ${data.is_complete ? 'line-through text-gray-400' : ''}`}>{data.title}</p>
        <p className="text-xl mb-4">{data.desc}</p>

        <div className="flex gap-2">
          {!data.is_complete && (
            <button disabled={isUpdateLoading}  onClick={updateTask} className="px-4 py-2 bg-blue-600 disabled:bg-blue-900  disabled:cursor-no-drop cursor-pointer text-white rounded hover:bg-blue-700">Update</button>
          )}
          <button disabled={isDeleteLoading} onClick={deleteTask} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:bg-red-900 disabled:cursor-no-drop cursor-pointer">Delete</button>
        </div>
      </div>
    </div>
  );
};

export default Task;
