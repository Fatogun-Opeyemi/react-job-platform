import { useFormik } from "formik";
import * as Yup from "yup";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const AddJob = ({ setJob }) => {
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            jobType: "Full-Time",
            jobName: "",
            jobDescription: "",
            jobSalary: "Under $50K",
            jobLocation: "",
            companyName: "",
            companyDescription: "",
            contactEmail: "",
            contactPhone: "",
        },

        validationSchema: Yup.object({
            jobType: Yup.string(),
            jobName: Yup.string().required("Required."),
            jobDescription: Yup.string().required("Required."),
            jobSalary: Yup.string().required("Required."),
            jobLocation: Yup.string().required("Required."),
            companyName: Yup.string().required("Required."),
            companyDescription: Yup.string().required("Required."),
            contactEmail: Yup.string().email("Invalid email").required("Required."),
            contactPhone: Yup.string().required("Required."),
        }),

        onSubmit: async (values, { resetForm }) => {
            const formattedJob = {
                id: crypto.randomUUID(), // Generates unique ID for local JSON server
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
                await setJob(formattedJob);

                await Swal.fire({
                    icon: "success",
                    title: "Job Added Successfully!",
                    confirmButtonText: "Okay",
                    showConfirmButton: true,
                    background: "#fff",
                    color: "#000",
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
                console.error("Error adding job:", error);
                Swal.fire({
                    icon: "error",
                    title: "Failed to Add Job",
                    text: "Something went wrong. Please try again later.",
                    confirmButtonColor: "#EF4444",
                });
            }
        },
    });

    return (
        <section className="bg-gray-800 min-h-screen flex justify-center items-center">
            <div className="container m-auto max-w-2xl py-20">
                <div className="bg-white px-8 py-10 rounded-3xl shadow-lg">
                    <h2 className="text-3xl text-center font-semibold mb-8 text-indigo-600">
                        Add Job
                    </h2>

                    <form onSubmit={formik.handleSubmit}>
                        {/* Job Type */}
                        <div className="mb-5">
                            <label htmlFor="jobType" className="block text-gray-800 font-bold mb-2">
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
                        <div className="mb-5">
                            <label htmlFor="jobName" className="block text-gray-800 font-bold mb-2">
                                Job Listing Name
                            </label>
                            <input
                                type="text"
                                id="jobName"
                                name="jobName"
                                className="border rounded w-full py-2 px-3 mb-1"
                                placeholder="e.g. Frontend Developer"
                                {...formik.getFieldProps("jobName")}
                            />
                            {formik.touched.jobName && formik.errors.jobName && (
                                <p className="text-red-500 text-sm">{formik.errors.jobName}</p>
                            )}
                        </div>

                        {/* Job Description */}
                        <div className="mb-5">
                            <label htmlFor="jobDescription" className="block text-gray-800 font-bold mb-2">
                                Job Description
                            </label>
                            <textarea
                                id="jobDescription"
                                name="jobDescription"
                                className="border rounded w-full py-2 px-3"
                                rows="4"
                                placeholder="Describe the job role, duties, and expectations"
                                {...formik.getFieldProps("jobDescription")}
                            ></textarea>
                            {formik.touched.jobDescription && formik.errors.jobDescription && (
                                <p className="text-red-500 text-sm">{formik.errors.jobDescription}</p>
                            )}
                        </div>

                        {/* Salary */}
                        <div className="mb-5">
                            <label htmlFor="jobSalary" className="block text-gray-800 font-bold mb-2">
                                Salary Range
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
                            {formik.touched.jobSalary && formik.errors.jobSalary && (
                                <p className="text-red-500 text-sm">{formik.errors.jobSalary}</p>
                            )}
                        </div>

                        {/* Location */}
                        <div className="mb-5">
                            <label htmlFor="jobLocation" className="block text-gray-800 font-bold mb-2">
                                Location
                            </label>
                            <input
                                type="text"
                                id="jobLocation"
                                name="jobLocation"
                                className="border rounded w-full py-2 px-3 mb-1"
                                placeholder="City, State or Remote"
                                {...formik.getFieldProps("jobLocation")}
                            />
                            {formik.touched.jobLocation && formik.errors.jobLocation && (
                                <p className="text-red-500 text-sm">{formik.errors.jobLocation}</p>
                            )}
                        </div>

                        {/* Company Info */}
                        <h3 className="text-2xl font-semibold mb-4 mt-8 text-indigo-700">Company Info</h3>

                        {/* Company Name */}
                        <div className="mb-5">
                            <label htmlFor="companyName" className="block text-gray-800 font-bold mb-2">
                                Company Name
                            </label>
                            <input
                                type="text"
                                id="companyName"
                                name="companyName"
                                className="border rounded w-full py-2 px-3"
                                placeholder="e.g. OpenAI"
                                {...formik.getFieldProps("companyName")}
                            />
                            {formik.touched.companyName && formik.errors.companyName && (
                                <p className="text-red-500 text-sm">{formik.errors.companyName}</p>
                            )}
                        </div>

                        {/* Company Description */}
                        <div className="mb-5">
                            <label htmlFor="companyDescription" className="block text-gray-800 font-bold mb-2">
                                Company Description
                            </label>
                            <textarea
                                id="companyDescription"
                                name="companyDescription"
                                className="border rounded w-full py-2 px-3"
                                rows="3"
                                placeholder="What does your company do?"
                                {...formik.getFieldProps("companyDescription")}
                            ></textarea>
                            {formik.touched.companyDescription && formik.errors.companyDescription && (
                                <p className="text-red-500 text-sm">{formik.errors.companyDescription}</p>
                            )}
                        </div>

                        {/* Contact Email */}
                        <div className="mb-5">
                            <label htmlFor="contactEmail" className="block text-gray-800 font-bold mb-2">
                                Contact Email
                            </label>
                            <input
                                type="email"
                                id="contactEmail"
                                name="contactEmail"
                                className="border rounded w-full py-2 px-3"
                                placeholder="Email for applicants"
                                {...formik.getFieldProps("contactEmail")}
                            />
                            {formik.touched.contactEmail && formik.errors.contactEmail && (
                                <p className="text-red-500 text-sm">{formik.errors.contactEmail}</p>
                            )}
                        </div>

                        {/* Contact Phone */}
                        <div className="mb-6">
                            <label htmlFor="contactPhone" className="block text-gray-800 font-bold mb-2">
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
                            {formik.touched.contactPhone && formik.errors.contactPhone && (
                                <p className="text-red-500 text-sm">{formik.errors.contactPhone}</p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            disabled={!formik.isValid || !formik.dirty || formik.isSubmitting}
                            type="submit"
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-full w-full disabled:cursor-not-allowed disabled:bg-gray-400"
                            title={
                                !formik.dirty || !formik.isValid
                                    ? "🚀 Please fill out all required fields correctly"
                                    : ""
                            }
                        >
                            {formik.isSubmitting ? "Adding Job..." : "Add Job"}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default AddJob;
