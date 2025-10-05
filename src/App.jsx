import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import Dashboard from "./Pages/Dashboard/Dashboard.JSX";
import AddJob from "./Pages/AddJob/AddJob";
import JobDetails from "./Pages/JobDetails/JobDetails";
import JobProvider from "./context/JobContext";
import { ToastContainer } from "react-toastify";
import NotFound from "./Pages/NotFound/NotFound";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "/add",
        element: <AddJob />,
      },
      {
        path: "/job/:id",
        element: <JobDetails />,
      },
    ],
  },
  { path: "*", element: <NotFound/>},
]);

function App() {
  return (
    <>
      <JobProvider>
        <ToastContainer position="top-right" theme="dark" />
        <RouterProvider router={routes} />
      </JobProvider>
    </>
  );
}

export default App;
