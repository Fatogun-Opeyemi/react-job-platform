import Hero from "../components/Hero"
import HomeCards from "../components/HomeCards"
import BrowseJobs from "../components/BrowseJobs"
import ViewAllJobs from "../components/ViewAllJobs"

const HomePage = () => {
  return (
    <>
        <Hero title='React Dev' subtitle='skillset and expertise' />
        <HomeCards />
        <BrowseJobs isHome={true} />
        <ViewAllJobs/>
    </>
  )
}

export default HomePage