import { Category, Playlist, Track, UserProfile } from '../types'

export const profile: UserProfile = {
  name: 'Avery Brooks',
  avatar:
    'https://images.unsplash.com/photo-1529665253569-6d01c0eaf7b6?auto=format&fit=crop&w=200&q=80',
}

export const categories: { id: Category; title: string; blurb: string }[] = [
  { id: 'Focus', title: 'Deep Focus', blurb: 'Instrumental beds to help you lock in.' },
  { id: 'Chill', title: 'Late Night', blurb: 'Warm downtempo cuts for unwinding.' },
  { id: 'Workout', title: 'Sweat Session', blurb: 'High-tempo energy with clean drops.' },
  { id: 'Indie', title: 'Indie Current', blurb: 'Fresh discoveries and left-field gems.' },
  { id: 'Hip-Hop', title: 'Bars & Beats', blurb: 'Modern rap with classic bounce.' },
  { id: 'Podcasts', title: 'Podcasts', blurb: 'Stories, interviews, and quick hits.' },
  { id: 'Tech', title: 'Tech Talks', blurb: 'Engineering chats and product breakdowns.' },
  { id: 'News', title: 'News Briefings', blurb: 'Morning briefings in under 10 minutes.' },
]

const baseCovers = {
  focus: 'https://dummyimage.com/640x640/111827/7dd3fc&text=Focus',
  chill: 'https://dummyimage.com/640x640/0f172a/f9a8d4&text=Chill',
  workout: 'https://dummyimage.com/640x640/1f2937/f59e0b&text=Energy',
  indie: 'https://dummyimage.com/640x640/111827/a5b4fc&text=Indie',
  hiphop: 'https://dummyimage.com/640x640/0b1120/67e8f9&text=Hip+Hop',
  podcast: 'https://dummyimage.com/640x640/0b1120/f8fafc&text=Podcast',
  tech: 'https://dummyimage.com/640x640/0f172a/a5f3fc&text=Tech',
  news: 'https://dummyimage.com/640x640/0f172a/f87171&text=News',
}

export const tracks: Track[] = [
  {
    id: 't1',
    title: 'Northern Lights',
    artist: 'Soft Static',
    category: 'Focus',
    coverUrl: baseCovers.focus,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: 348,
    type: 'music',
    description: 'Textural synth pads with gentle motion.',
  },
  {
    id: 't2',
    title: 'Night Swim',
    artist: 'Mesa Dawn',
    category: 'Chill',
    coverUrl: baseCovers.chill,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: 286,
    type: 'music',
    description: 'Lo-fi grooves and hushed vocals.',
  },
  {
    id: 't3',
    title: 'Run The Block',
    artist: 'Kairo',
    category: 'Hip-Hop',
    coverUrl: baseCovers.hiphop,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: 242,
    type: 'music',
    description: 'Punchy drums with a hook that sticks.',
  },
  {
    id: 't4',
    title: 'Voltage',
    artist: 'Pulse Theory',
    category: 'Workout',
    coverUrl: baseCovers.workout,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    duration: 274,
    type: 'music',
    description: 'High-energy bass swells for your next lift.',
  },
  {
    id: 't5',
    title: 'Indigo Bloom',
    artist: 'Glass Pines',
    category: 'Indie',
    coverUrl: baseCovers.indie,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    duration: 221,
    type: 'music',
    description: 'Guitar-driven indie with airy harmonies.',
  },
  {
    id: 'p1',
    title: 'Designing for Calm UIs',
    artist: 'Studio Sessions',
    category: 'Tech',
    coverUrl: baseCovers.tech,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    duration: 1580,
    type: 'podcast',
    description: 'Product designers talk about mindful interfaces.',
    showTitle: 'Studio Sessions',
  },
  {
    id: 'p2',
    title: 'Shipping Velocity at Scale',
    artist: 'Latency FM',
    category: 'Tech',
    coverUrl: baseCovers.tech,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    duration: 2040,
    type: 'podcast',
    description: 'How teams keep quality high as they grow.',
    showTitle: 'Latency FM',
  },
  {
    id: 'p3',
    title: 'Morning Brief: Markets',
    artist: 'Daily Dispatch',
    category: 'News',
    coverUrl: baseCovers.news,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    duration: 720,
    type: 'podcast',
    description: 'Seven-minute market recap for your commute.',
    showTitle: 'Daily Dispatch',
  },
  {
    id: 'p4',
    title: 'Story Time: The Crossing',
    artist: 'Anecdotes',
    category: 'Stories',
    coverUrl: baseCovers.podcast,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    duration: 1320,
    type: 'podcast',
    description: 'A calm narrative to wind down the day.',
    showTitle: 'Anecdotes',
  },
]

export const playlists: Playlist[] = [
  {
    id: 'pl1',
    name: 'Launch Mode',
    description: 'High-focus ambient for build sessions.',
    coverUrl: baseCovers.focus,
    trackIds: ['t1', 't4', 't5'],
  },
  {
    id: 'pl2',
    name: 'Cool Down',
    description: 'Gentle textures after long days.',
    coverUrl: baseCovers.chill,
    trackIds: ['t2', 'p4'],
  },
  {
    id: 'pl3',
    name: 'Tech Briefs',
    description: 'Smart podcasts for a quick commute.',
    coverUrl: baseCovers.tech,
    trackIds: ['p1', 'p2', 'p3'],
  },
]

export function findTrack(id: string): Track | undefined {
  return tracks.find((t) => t.id === id)
}
