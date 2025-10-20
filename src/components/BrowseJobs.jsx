import PropTypes from 'prop-types';
// import jobsDB from './jobs.json'
import JobsMappedComponent from './JobsMappedComponent';

const BrowseJobs = ({ isHome = false }) => {
    // let limitDisplayedJobs = isHome ? jobsDB.jobs.slice(0,3) : jobsDB.jobs
    const limit = isHome ? 3 : 0

    return (
        <>
            <section className="bg-gray-800 text-black px-4 py-10">
                <div className="container-xl lg:container m-auto">
                    <h2 className="text-3xl font-bold text-white mb-6 text-center">
                        {isHome ? 'Recent Jobs' : 'Browse Jobs'}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <JobsMappedComponent limit={limit} />
                    </div>
                </div>
            </section>
        </>
    )
}

BrowseJobs.propTypes = {
    isHome: PropTypes.bool
}
export default BrowseJobs