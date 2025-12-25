export type MediaType = 'music' | 'podcast'

export type Category =
  | 'Focus'
  | 'Chill'
  | 'Workout'
  | 'Indie'
  | 'Hip-Hop'
  | 'Podcasts'
  | 'News'
  | 'Tech'
  | 'Stories'

export interface Track {
  id: string
  title: string
  artist: string
  category: Category
  coverUrl: string
  audioUrl: string
  duration: number
  type: MediaType
  description?: string
  showTitle?: string
}

export interface Playlist {
  id: string
  name: string
  description: string
  coverUrl: string
  trackIds: string[]
}

export interface UserProfile {
  name: string
  avatar: string
}

export interface PlaybackState {
  currentTrack?: Track
  queue: Track[]
  isPlaying: boolean
  progress: number
  duration: number
  volume: number
  resumeTimes: Record<string, number>
  liked: Set<string>
}
