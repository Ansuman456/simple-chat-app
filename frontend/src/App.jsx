import React from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import Login from './components/Login';
import ChatRoom from './components/ChatRoom';
import ErrorPage from './Components/ErrorPage';
import './App.css';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/chat",
    element: <ChatRoom />,
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;