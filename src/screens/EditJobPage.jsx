import { useLoaderData, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import Swal from "sweetalert2";

const EditJobPage = ({ onUpdateJobs }) => {
    const job = useLoaderData();
    const navigate = useNavigate();

    if (!job) {
        return (
            <section className="text-center text-red-600 py-10">
                <p>Job not found or failed to load.</p>
            </section>
        );
    }

    const formik = useFormik({
        initialValues: {
            jobType: job.type || "",
            jobName: job.title || "",
            jobDescription: job.description || "",
            jobSalary: job.salary || "",
            jobLocation: job.location || "",
            companyName: job.company?.name || "",
            companyDescription: job.company?.description || "",
            contactEmail: job.company?.contactEmail || "",
            contactPhone: job.company?.contactPhone || "",
        },

        validationSchema: Yup.object({
            jobType: Yup.string().required("Required."),
            jobName: Yup.string().required("Required."),
            jobDescription: Yup.string().required("Required."),
            jobSalary: Yup.string().required("Required."),
            jobLocation: Yup.string().required("Required."),
            companyName: Yup.string().required("Required."),
            companyDescription: Yup.string().required("Required."),
            contactEmail: Yup.string()
                .email("Invalid email address.")
                .required("Required."),
            contactPhone: Yup.string().required("Required."),
        }),

        onSubmit: async (values, { resetForm }) => {
            const updatedJob = {
                id: job._id,
                title: values.jobName,
                description: values.jobDescription,
                salary: values.jobSalary,
                location: values.jobLocation,
                type: values.jobType,
                company: {
                    name: values.companyName,
                    description: values.companyDescription,
                    contactEmail: values.contactEmail,
                    contactPhone: values.contactPhone,
                },
            };

            try {
                await onUpdateJobs(updatedJob);

                await Swal.fire({
                    icon: "success",
                    title: "Job Updated Successfully!",
                    confirmButtonText: "Okay",
                    confirmButtonColor: "#6366F1",
                    showClass: {
                        popup: "animate__animated animate__fadeInUp animate__faster",
                    },
                    hideClass: {
                        popup: "animate__animated animate__fadeOutDown animate__faster",
                    },
                });

                resetForm();
                navigate("/jobs");
            } catch (error) {
                console.error("Error updating job:", error);
                Swal.fire({
                    icon: "error",
                    title: "Failed to update job",
                    text: "Something went wrong. Please try again later.",
                    confirmButtonColor: "#EF4444",
                });
            }
        },
    });

    return (
        <section className="bg-slate-750 ">
            <div className="container m-auto max-w-2xl py-24">
                <div className="bg-slate-200 px-6 py-8 mb-4 shadow-md rounded-4xl outline-transparent m-4 md:m-0 ">
                    <form onSubmit={formik.handleSubmit} className="">
                        <h2 className="text-3xl text-center font-semibold mb-6">Add Job</h2>

                        {/* Job Type */}
                        <div className="mb-4">
                            <label htmlFor="jobType" className="block  text-black font-bold mb-2">
                                Job Type
                            </label>
                            <select
                                id="jobType"
                                name="jobType"
                                className="border rounded w-full py-2 px-3"
                                {...formik.getFieldProps("jobType")}
                            >
                                <option value="Full-Time">Full-Time</option>
                                <option value="Part-Time">Part-Time</option>
                                <option value="Remote">Remote</option>
                                <option value="Internship">Internship</option>
                            </select>
                        </div>

                        {/* Job Name */}
                        <div className="mb-4">
                            <label htmlFor="jobName" className="block text-black font-bold mb-2">
                                Job Listing Name
                            </label>
                            <input
                                type="text"
                                id="jobName"
                                name="jobName"
                                className="border rounded w-full py-2 px-3 mb-2"
                                placeholder="eg. Beautiful Apartment In Miami"
                                {...formik.getFieldProps("jobName")}
                            />
                            {formik.touched.jobName && formik.errors.jobName ? (
                                <p className="text-red-500 text-sm">{formik.errors.jobName}</p>
                            ) : null}
                        </div>

                        {/* Job Description */}
                        <div className="mb-4">
                            <label htmlFor="jobDescription" className="block  text-black-700 font-bold mb-2">
                                Description
                            </label>
                            <textarea
                                id="jobDescription"
                                name="jobDescription"
                                className="border rounded w-full py-2 px-3"
                                rows="4"
                                placeholder="Add any job duties, expectations, requirements, etc"
                                {...formik.getFieldProps("jobDescription")}
                            ></textarea>
                            {formik.touched.jobDescription && formik.errors.jobDescription ? (
                                <p className="text-red-500 text-sm">{formik.errors.jobDescription}</p>
                            ) : null}
                        </div>

                        {/* Job Salary */}
                        <div className="mb-4">
                            <label htmlFor="jobSalary" className="block  text-black-700 font-bold mb-2">
                                Salary
                            </label>
                            <select
                                id="jobSalary"
                                name="jobSalary"
                                className="border rounded w-full py-2 px-3"
                                {...formik.getFieldProps("jobSalary")}
                            >
                                <option value="Under $50K">Under $50K</option>
                                <option value="$50K - 60K">$50K - $60K</option>
                                <option value="$60K - 70K">$60K - $70K</option>
                                <option value="$70K - 80K">$70K - $80K</option>
                                <option value="$80K - 90K">$80K - $90K</option>
                                <option value="$90K - 100K">$90K - $100K</option>
                                <option value="$100K - 125K">$100K - $125K</option>
                                <option value="$125K - 150K">$125K - $150K</option>
                                <option value="$150K - 175K">$150K - $175K</option>
                                <option value="$175K - 200K">$175K - $200K</option>
                                <option value="Over $200K">Over $200K</option>
                            </select>
                            {formik.touched.jobSalary && formik.errors.jobSalary ? (
                                <p className="text-red-500 text-sm">{formik.errors.jobSalary}</p>
                            ) : null}
                        </div>

                        {/* Job Location */}
                        <div className="mb-4">
                            <label htmlFor="jobLocation" className="block  text-black-700 font-bold mb-2">
                                Location
                            </label>
                            <input
                                type="text"
                                id="jobLocation"
                                name="jobLocation"
                                className="border rounded w-full py-2 px-3 mb-2"
                                placeholder="Company Location"
                                {...formik.getFieldProps("jobLocation")}
                            />
                            {formik.touched.jobLocation && formik.errors.jobLocation ? (
                                <p className="text-red-500 text-sm">{formik.errors.jobLocation}</p>
                            ) : null}
                        </div>

                        {/* Company Info */}
                        <h3 className="text-2xl mb-5">Company Info</h3>

                        {/* Company Name */}
                        <div className="mb-4">
                            <label htmlFor="companyName" className="block  text-black-700 font-bold mb-2">
                                Company Name
                            </label>
                            <input
                                type="text"
                                id="companyName"
                                name="companyName"
                                className="border rounded w-full py-2 px-3"
                                placeholder="Company Name"
                                {...formik.getFieldProps("companyName")}
                            />
                            {formik.touched.companyName && formik.errors.companyName ? (
                                <p className="text-red-500 text-sm">{formik.errors.companyName}</p>
                            ) : null}
                        </div>

                        {/* Company Description */}
                        <div className="mb-4">
                            <label htmlFor="companyDescription" className="block  text-black-700 font-bold mb-2">
                                Company Description
                            </label>
                            <textarea
                                id="companyDescription"
                                name="companyDescription"
                                className="border rounded w-full py-2 px-3"
                                rows="4"
                                placeholder="What does your company do?"
                                {...formik.getFieldProps("companyDescription")}
                            ></textarea>
                            {formik.touched.companyDescription && formik.errors.companyDescription ? (
                                <p className="text-red-500 text-sm">{formik.errors.companyDescription}</p>
                            ) : null}
                        </div>

                        {/* Contact Email */}
                        <div className="mb-4">
                            <label htmlFor="contactEmail" className="block  text-black-700 font-bold mb-2">
                                Contact Email
                            </label>
                            <input
                                type="email"
                                id="contactEmail"
                                name="contactEmail"
                                className="border rounded w-full py-2 px-3"
                                placeholder="Email address for applicants"
                                {...formik.getFieldProps("contactEmail")}
                            />
                            {formik.touched.contactEmail && formik.errors.contactEmail ? (
                                <p className="text-red-500 text-sm">{formik.errors.contactEmail}</p>
                            ) : null}
                        </div>

                        {/* Contact Phone */}
                        <div className="mb-4">
                            <label htmlFor="contactPhone" className="block  text-black-700 font-bold mb-2">
                                Contact Phone
                            </label>
                            <input
                                type="tel"
                                id="contactPhone"
                                name="contactPhone"
                                className="border rounded w-full py-2 px-3"
                                placeholder="Optional phone for applicants"
                                {...formik.getFieldProps("contactPhone")}
                            />
                            {formik.touched.contactPhone && formik.errors.contactPhone ? (
                                <p className="text-red-500 text-sm">{formik.errors.contactPhone}</p>
                            ) : null}
                        </div>

                        {/* Submit Button */}
                        <div>
                            <button
                                disabled={!formik.isValid || !formik.dirty || formik.isSubmitting}
                                className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline disabled:cursor-not-allowed disabled:bg-gray-400"
                                type="submit"
                                title={!formik.dirty || !formik.isValid ? '🚀 Please fill out all required fields correctly' : ''}
                            >
                                {formik.isSubmitting ? "Adding Job..." : "Add Job"}
                            </button>

                        </div>

                    </form>
                </div>
            </div>
        </section>
    )
}

export default EditJobPage