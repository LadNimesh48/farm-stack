import React, { createContext, useContext, useState, useEffect } from 'react';
import axiosClient from "../utils/axiosClient";

export const TaskContext = createContext();

export const useTaskContext = () => useContext(TaskContext);

const TaskContextProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);

  const fetchAllTask = async () => {
    try {
      const response = await axiosClient.get("/getAllTask");
      setTasks(response.data);
    } catch (error) {
      console.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllTask();
  }, []);

  if (loading) {
    return (
      <div className="w-full min-h-screen flex justify-center items-center">
        <span>loading...</span>
      </div>
    );
  }

  return (
    <TaskContext.Provider value={{ tasks, fetchAllTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export default TaskContextProvider;
