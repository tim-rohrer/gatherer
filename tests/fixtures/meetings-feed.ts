import meetingsData from './meetings-data.json'

export type Meeting = {
  id: number
  name: string
  slug: string
  notes?: string
  updated: string
  location_id: number
  url: string
  day: number
  time: string
  end_time: string
  time_formatted: string
  author?: string
  types?: string[]
  location: string
  location_url: string
  formatted_address: string
  approximate: string
  latitude: number
  longitude: number
  region_id: number
  region: string
  sub_region: string
  regions: string[]
  data_source_name: string
  source_formatted_address: string
  source_region: string
  source_sub_region: string
  source_slug: string
  group_id: number
  group: string
  website?: string
  attendance_option: string
  import_hash?: string
}

export const mockMeetingsFeed = meetingsData as readonly Meeting[]

export const mockMeeting = mockMeetingsFeed[0]
