import React from 'react';
import AllTask from './components/AllTask';
import AddTask from './components/AddTask';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <AddTask />
      <AllTask />
    </div>
  );
};

export default App;
