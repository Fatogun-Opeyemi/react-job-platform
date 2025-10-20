import { NavLink } from "react-router-dom"

const ErrorElement = () => {
  return (
    <>
        <section className="text-center min-h-screen bg-gray-800 text-white text-3xl mt-10 flex flex-col gap-8">
            <p>Page Not Found, kindly navigate back to home page</p>
            <NavLink to='/' className='bg-emerald-500 w-[18rem] p-2 rounded-lg mx-auto'>
                Back to home page
            </NavLink>
        </section>
    </>
  )
}

export default ErrorElement