import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { EVENT_ALBUMS, getEventAlbumBySlug } from '../data/eventAlbumsData'
import EventAlbumDetail from '../Components/Events/EventAlbumDetail'
import JoinCTASection from '../Components/Home/JoinCTASection'

const EventDetailPage = () => {
  const { slug } = useParams()
  const album = getEventAlbumBySlug(slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!album) {
    return (
      <section className="bg-[#FAF7F2] px-5 py-24 text-center lg:px-10">
        <p className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
          Event Not Found
        </p>
        <h1 className="mt-3 text-[clamp(2rem,3.4vw,3rem)] font-bold text-[#141416]">
          Album unavailable
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[15px] text-[#57544E]">
          We could not find the requested event album. Browse all LAA event albums below.
        </p>
        <Link
          to="/events"
          className="mt-7 inline-flex h-[48px] items-center gap-2.5 bg-[#1D1D1E] px-7 text-[12.5px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#111112]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Events
        </Link>
      </section>
    )
  }

  const currentIdx = EVENT_ALBUMS.findIndex((item) => item.slug === album.slug)
  const prevAlbum = currentIdx > 0 ? EVENT_ALBUMS[currentIdx - 1] : null
  const nextAlbum =
    currentIdx >= 0 && currentIdx < EVENT_ALBUMS.length - 1
      ? EVENT_ALBUMS[currentIdx + 1]
      : null

  // Pick 6 similar albums (same category first, excluding current & prev/next when possible)
  const rotated = [
    ...EVENT_ALBUMS.slice(currentIdx + 1),
    ...EVENT_ALBUMS.slice(0, Math.max(0, currentIdx)),
  ]
  const sameCategory = rotated.filter((item) => item.category === album.category)
  const otherCategory = rotated.filter((item) => item.category !== album.category)
  const excludeNeighbors = new Set([prevAlbum?.slug, nextAlbum?.slug].filter(Boolean))
  const similarPool = [
    ...sameCategory.filter((item) => !excludeNeighbors.has(item.slug)),
    ...otherCategory.filter((item) => !excludeNeighbors.has(item.slug)),
    ...sameCategory.filter((item) => excludeNeighbors.has(item.slug)),
    ...otherCategory.filter((item) => excludeNeighbors.has(item.slug)),
  ]
  const similarAlbums = similarPool.slice(0, 6)

  return (
    <>
      <EventAlbumDetail
        album={album}
        prevAlbum={prevAlbum}
        nextAlbum={nextAlbum}
        similarAlbums={similarAlbums}
      />
      <JoinCTASection />
    </>
  )
}

export default EventDetailPage
