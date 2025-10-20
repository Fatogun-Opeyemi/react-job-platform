// import { Fragment } from "react";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { Route, createBrowserRouter, RouterProvider, createRoutesFromElements } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import HomePage from "./screens/HomePage";
import BrowseJobs from "./components/BrowseJobs";
import SingleJobComponent, { jobLoader } from "./components/SingleJobComponent";
import ErrorElement from "./screens/ErrorElement";
import AddJob from "./components/Add-Job";
import JobDetails, { JobDetailsLoader } from "./screens/JobDetails";
import EditJobPage from "./screens/EditJobPage";

//add job
const addJob = async (values) => {
  try {
    const response = await fetch("https://jobs-api-with-express-js.onrender.com/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!response.ok) throw new Error("Failed to add job");

    const data = await response.json();
    console.log("✅ Job added:", data);
    return data;
  } catch (error) {
    console.error("❌ Error adding job:", error);
    throw error;
  }
};

//delete job
// delete job
const deleteJob = async (jobId) => {
  try {
    const response = await fetch(`https://jobs-api-with-express-js.onrender.com/api/posts/${jobId}`, {
      method: "DELETE",
    });

    if (!response.ok) throw new Error("Failed to delete job");

    console.log("✅ Job deleted successfully");
    // Only parse JSON if there’s something to parse
    try {
      return await response.json();
    } catch {
      return null;
    }
  } catch (error) {
    console.error("❌ Error deleting job:", error);
    throw error;
  }
};


// edit job
const updateJob = async (job) => {
  try {
    const response = await fetch(`https://jobs-api-with-express-js.onrender.com/api/posts/${job.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(job),
    });

    if (!response.ok) throw new Error("Failed to update job");

    const data = await response.json();
    console.log("✅ Job updated:", data);
    return data;
  } catch (error) {
    console.error("❌ Error updating job:", error);
    throw error;
  }
};



const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />}>
      <Route index element={<HomePage />} />
      <Route path="/jobs" element={<BrowseJobs />} />
      <Route path="/LoaderJobs" loader={jobLoader} element={<SingleJobComponent />} />
      <Route path="*" element={<ErrorElement />} />
      <Route path="/add-job" element={<AddJob setJob={addJob} />} />
      <Route path="/jobs/:id" loader={JobDetailsLoader} element={<JobDetails deleteJob={deleteJob} />} />
      <Route path="/edit-job/:id" loader={JobDetailsLoader} element={<EditJobPage onUpdateJobs={updateJob} />} />
    </Route>)
)

//an index cannot have children routes e.g path='/about
const queryClient = new QueryClient();

const App = () => {

  return (
    <QueryClientProvider client={queryClient} >
      <div className='bg-gray-800 border-b-slate-200 border-b-1'>
        <RouterProvider router={router} />
      </div>
    </QueryClientProvider>

  )
}

export default App