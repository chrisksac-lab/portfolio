import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Overview from './pages/Overview';
import About from './pages/About';
import Connect from './pages/Connect';
import './App.css';
import ExperiencePage from './pages/Experience';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Overview />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'connect',
        element: <Connect />,
      },
      {
        path: 'experience',
        element: <ExperiencePage />,
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
