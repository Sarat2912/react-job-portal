import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider} from 'react-router-dom'
import Hero from "./components/Hero"
import HomeCards from "./components/HomeCards"
import JobListings from "./components/JobListings"
import Navbar from "./components/Navbar"
import ViewAllJobs from "./components/ViewAllJobs"
import HomePage from './pages/HomePage'
import MainLayout from './layouts/MainLayout'
import JobsPage from './pages/JobsPage'
import NotFoundPage from './pages/NotFoundPage'
import JobPage, { jobLoader } from './pages/JobPage'
import AddJobPage from './pages/AddJobPage'
import EditJobPage from './pages/EditJobPage'


const App = () => {

  // Function to delete job
  const deleteJob = async (id) => {
    try {
        const response = await fetch(`/api/jobs/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error('Failed to delete job');
        }
        console.log(`Job with id ${id} deleted`);
    } catch (err) {
        console.error('Error deleting job:', err);
    }
  };

  // Function to add a new job
  const addJob = async (newJob) => {
    try {
        const response = await fetch('/api/jobs', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newJob)
        });
        if (!response.ok) {
            throw new Error('Failed to add job');
        }
        const data = await response.json();
        console.log('Job added:', data);
    } catch (err) {
        console.error('Error adding job:', err);
    }
  };
  // Function to update an existing job
  const updateJob = async (id, updatedJob) => {
    try {
        const response = await fetch(`/api/jobs/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedJob)
        });
        if (!response.ok) {
            throw new Error('Failed to update job');
        }
        const data = await response.json();
        console.log('Job updated:', data);
    } catch (err) {
        console.error('Error updating job:', err);
    }
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<MainLayout />}>
        <Route index element={
          <HomePage />
        } />
        <Route path='/jobs' element={
          <JobsPage />
        } />
        <Route path='/edit-job/:id' element={
          <EditJobPage updateJob={updateJob} />
        } loader={jobLoader} />
        <Route path='/jobs/:id' element={
          <JobPage deleteJob={deleteJob} />
        } loader={jobLoader} />
        <Route path='/add-job' element={
          <AddJobPage addJobSubmit={addJob} />
        } />
        <Route path='*' element={<NotFoundPage />} />
      </Route>
    )
  )
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App