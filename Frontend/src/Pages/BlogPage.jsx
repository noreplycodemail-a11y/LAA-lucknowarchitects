import { useState } from 'react'
import PageBanner from '../Layout/PageBanner'
import ArticlesGrid from '../Components/Blog/ArticlesGrid'
import JoinCTASection from '../Components/Home/JoinCTASection'
import aboutBanner from '../assets/about/about-banner.png'

const BlogPage = () => {
  const [activeArticle, setActiveArticle] = useState(null)

  return (
    <>
      <PageBanner
        eyebrow="Ideas, Insights & Perspectives"
        title="Blog &"
        accent="Articles"
        breadcrumb="Blog & Articles"
        image={aboutBanner}
      />
      <ArticlesGrid
        activeArticle={activeArticle}
        setActiveArticle={setActiveArticle}
      />
      <JoinCTASection />
    </>
  )
}

export default BlogPage
