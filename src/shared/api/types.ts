export interface Apartment {
  uuid: string
  section: number
  flat: number
  square: number
  price: number
  discount: number
  image: string
}

export interface Project {
  id: number
  title: string
  is_summable: boolean
  image: string
}

export interface Flat {
  id: number
  title: string
  position: number
  area_m2: number
  bedrooms_count: null | number
  final_price: number
  status: string
  plan_type: string
  floor_id: number
  floor_number: number
  building_id: number
  building_title: string
  image: null | string
}

export interface Floor {
  id: number
  title: string
  number: number
  is_locked: false
  is_include_to_filter: boolean
  building_id: number
  image: string
}

export interface Building {
  id: number
  title: string
  is_locked: boolean
  image: string | null
  area_max: number | null
  area_min: number | null
  count_flats_free: number
  count_flats_reserved: number
  count_flats_sold: number
}
