import logo from '../assets/image.png'
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    return (
        <>
            <nav className="bg-gray-800 border-b-1 border-b-slate-700 border-indigo-500 ">
                <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
                    <div className="flex h-20 items-center justify-between">
                        <div className="flex flex-1 items-center justify-center md:items-stretch md:justify-start">
                            <NavLink className="flex flex-shrink-0 items-center mr-4" to="/index">
                                <img className="h-10 w-10 outline-transparent" src={logo} alt="React Jobs" />
                                <span className="hidden md:block text-white text-2xl font-bold ml-2">
                                    React Jobs
                                </span>
                            </NavLink>
                            <div className="md:ml-auto">
                                <div className="flex space-x-2">
                                    <NavLink to="/" className={({ isActive }) => `text-white hover:text-white  transition duration-300 rounded-md px-3 py-2 ${isActive ? 'bg-black animate-pulse' : 'bg-slate-800 hover:bg-gray-700'}`}>
                                        Home
                                    </NavLink>
                                    <NavLink to="/jobs" className={({ isActive }) => `text-white hover:text-white  transition duration-300 rounded-md px-3 py-2 ${isActive ? 'bg-black animate-pulse' : 'bg-gray-800 hover:bg-gray-700'}`}>
                                        Jobs
                                    </NavLink>
                                    <NavLink to="/add-job" className={({ isActive }) => `text-white hover:text-white  transition duration-300 rounded-md px-3 py-2 ${isActive ? 'bg-black animate-pulse' : 'bg-gray-800 hover:bg-gray-700'}`}>
                                        Add Job
                                    </NavLink>
                                    {/* <NavLink to="/pia" className={({ isActive })=>`text-white hover:text-white  transition duration-300 rounded-md px-3 py-2 ${isActive ? 'bg-black animate-pulse' : 'bg-gray-800 hover:bg-gray-700' }`}>
                                        API
                                    </NavLink> */}
                                    {/* <NavLink to="/query" className={({ isActive })=>`text-white hover:text-white  transition duration-300 rounded-md px-3 py-2 ${isActive ? 'bg-black animate-pulse' : 'bg-gray-800 hover:bg-gray-700' }`}>
                                        Query
                                    </NavLink> */}

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
