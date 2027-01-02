const IMAGE_MODULES = import.meta.glob('../assets/event-albums/**/*.webp', {
  eager: true,
  import: 'default',
})

const VIDEO_MODULES = import.meta.glob('../assets/event-albums/**/*.mp4', {
  eager: true,
  import: 'default',
})

const PRESS_SLUGS = new Set([
  'aaj-5-1-2026-p12',
  'dainik-bhaskar-4-1-2026-p11',
  'dainik-bhaskar-5-1-2026-p11',
  'jan-madhyam-4-1-2026-p8',
  'janandesh-times-5-1-2026-p3',
  'lucknow-news-4-1-2026-p3',
  'nbt-5-1-2026-p6',
  'newspaper-cutting',
  'voice-of-lucknow-5-1-2026-p14',
])

const ALBUM_LIST = [
  { slug: 'aaj-5-1-2026-p12', title: 'Aaj 5 1 2026 P12' },
  { slug: 'attending-varanasi-architects-association', title: 'Attending Varanasi Architects Association' },
  { slug: 'avadhnama-4-1-2026-p12', title: 'Avadhnama 4 1 2026 P12' },
  { slug: 'bbd-student-tour-frog-temple', title: 'BBD student tour frog temple' },
  { slug: 'cricket-match-ekana', title: 'Cricket match Ekana' },
  { slug: 'dainik-bhaskar-4-1-2026-p11', title: 'Dainik Bhaskar 4 1 2026 P11' },
  { slug: 'dainik-bhaskar-5-1-2026-p11', title: 'Dainik Bhaskar 5 1 2026 P11' },
  { slug: 'holi-2023-with-women-cricket-match', title: 'Holi 2023 with women cricket match' },
  { slug: 'holi-celebrations-with-womens-cricket-match-17march-2024', title: 'Holi celebrations with women’s cricket match 17march 2024' },
  { slug: 'hosting-guest-for-iia-cricket-tournament', title: 'Hosting guest for IIA cricket tournament' },
  { slug: 'itpi-mega-event', title: 'ITPI Mega Event' },
  { slug: 'jan-madhyam-4-1-2026-p8', title: 'Jan Madhyam 4 1 2026 P8' },
  { slug: 'janandesh-times-5-1-2026-p3', title: 'Janandesh Times 5 1 2026 P3' },
  { slug: 'kartar', title: 'KARTAR' },
  { slug: 'knowledge-session-with-ar-sanjay-singh-arcop', title: 'Knowledge session with Ar Sanjay Singh Arcop' },
  { slug: 'laf-2-0-jan-2025', title: 'LAF 2.0 Jan 2025' },
  { slug: 'laf-2022-nov-4-5-6', title: 'LAF 2022 Nov 4 5 6' },
  { slug: 'laf-promotion-at-agra-jaypee-palace', title: 'LAF promotion at Agra Jaypee Palace' },
  { slug: 'lucknow-news-4-1-2026-p3', title: 'Lucknow News 4 1 2026 P3' },
  { slug: 'nbt-5-1-2026-p6', title: 'NBT 5 1 2026 P6' },
  { slug: 'new-folder', title: 'New folder' },
  { slug: 'newspaper-cutting', title: 'Newspaper Cutting' },
  { slug: 'participated-in-idea-2023-kanpur-architects-association', title: 'Participated in Idea 2023 Kanpur architects Association' },
  { slug: 'screening-of-world-cup-final-at-centrum-nov-2023', title: 'Screening of World Cup final at centrum Nov 2023' },
  { slug: 'smart-design-conclave-sep-2024', title: 'Smart design conclave sep 2024' },
  { slug: 'student-interaction-programs-at-foap-may2024', title: 'Student interaction programs at FoAp may2024' },
  { slug: 'voice-of-lucknow-5-1-2026-p14', title: 'Voice of Lucknow 5 1 2026 P14' },
]

function collectSortedMedia(modules, slug) {
  const prefix = `../assets/event-albums/${slug}/`
  return Object.keys(modules)
    .filter((key) => key.startsWith(prefix))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((key) => modules[key])
}

export const EVENT_ALBUMS = ALBUM_LIST.map((item) => {
  const images = collectSortedMedia(IMAGE_MODULES, item.slug)
  const videos = collectSortedMedia(VIDEO_MODULES, item.slug)
  return {
    slug: item.slug,
    title: item.title,
    category: PRESS_SLUGS.has(item.slug) ? 'Press Coverage' : 'Event Album',
    cover: images[0] || null,
    images,
    videos,
  }
})

export function getEventAlbumBySlug(slug) {
  return EVENT_ALBUMS.find((album) => album.slug === slug) || null
}
