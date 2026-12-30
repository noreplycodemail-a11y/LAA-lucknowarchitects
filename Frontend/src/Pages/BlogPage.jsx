import PageBanner from '../Layout/PageBanner'
import ArticlesGrid from '../Components/Blog/ArticlesGrid'
import JoinCTASection from '../Components/Home/JoinCTASection'
import aboutBanner from '../assets/about/about-banner.png'

const BlogPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Ideas, Insights & Perspectives"
        title="Blog &"
        accent="Articles"
        breadcrumb="Blog & Articles"
        image={aboutBanner}
      />
      <ArticlesGrid />
      <JoinCTASection />
    </>
  )
}

export default BlogPage
