import { FaMapMarkerAlt } from "react-icons/fa";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";

//usestate
//usestate logic
//button
//button logic
//

const JobsMappedComponent = ({ limit = 0 }) => {

    const [jobData, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showFullDescription, setShowFullDescription] = useState(false)

    let description = jobData.description || ''

    // if (!showFullDescription) {
    //     description = description.substring(0, 95) + ' ...'
    // }

    useEffect(() => {
        const fetchJobs = async () => {
            let url = `https://jobs-api-with-express-js.onrender.com/api/posts`;

            try {
                const response = await axios.get(url)
                const jobs = limit > 0 ? response.data.slice(0, 3) : response.data
                setJobs(jobs)
                // console.log(jobData);

            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false)

            }
        }

        fetchJobs()
    }, []);


    return (
        <>
            {jobData.map((job) => (
                <div className="bg-slate-200 rounded-xl shadow-md relative" key={job._id} >
                    <div key={job._id} className="p-4">
                        <div className="mb-6">
                            <div className="text-gray-600 my-2"> {job.type} </div>
                            <h3 className="text-xl font-bold">{job.title} </h3>
                        </div>

                        <div className="mb-5 break-words">
                            {job.description}
                        </div>
                        <div className="mb-5 break-words">
                            {job.company.contactEmail}
                        </div>

                        {/* <button className="bg-slate-600 hover:bg-slate-700 text-slate-200 p-2 rounded-lg mb-4  cursor-pointer" onClick={() => { setShowFullDescription((showFullDescription) => !showFullDescription) }} > {!showFullDescription ? 'More' : 'Less'} </button> */}

                        <h3 className="text-orange-700 mb-2">{job.salary} / Year</h3>

                        <hr className="text-gray-800 min-w-full p-4" />

                        <div className="flex flex-col lg:flex-row justify-between mb-4">
                            <div className="text-orange-700 mb-3 ">
                                <FaMapMarkerAlt className='inline' />
                                {job.location}
                            </div>
                            <NavLink
                                to={`/jobs/${job._id}`}
                                className="h-[36px] bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-center text-sm"
                            >
                                Read More
                            </NavLink>
                        </div>
                    </div>

                </div>
            ))}
        </>

    )
}

export default JobsMappedComponent