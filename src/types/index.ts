export interface User {
  id: string
  email: string
  name?: string
  membership_tier?: 'basic' | 'standard' | 'premium'
  created_at: string
}

export interface MembershipTier {
  id: string
  name: 'basic' | 'standard' | 'premium'
  price: number
  features: string[]
  stripe_price_id: string
}

export interface EbookDownload {
  id: string
  email: string
  name: string
  downloaded_at: string
}
