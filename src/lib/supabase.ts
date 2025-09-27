import { createClient } from '@supabase/supabase-js'

// These will be set via environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'your-supabase-url'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'your-supabase-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types (these would typically be generated from your Supabase schema)
export interface User {
  id: string
  email: string
  business_name?: string
  business_type?: string
  website?: string
  description?: string
  created_at: string
  updated_at: string
}

export interface BrandProfile {
  id: string
  user_id: string
  brand_name: string
  brand_colors?: any
  brand_voice?: any
  target_audience?: string
  brand_values?: string[]
  style_guidelines?: string
  created_at: string
  updated_at: string
}

export interface SocialAccount {
  id: string
  user_id: string
  platform: string
  account_id?: string
  account_name?: string
  access_token?: string
  refresh_token?: string
  expires_at?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Campaign {
  id: string
  user_id: string
  name: string
  description?: string
  status: string
  budget?: number
  start_date?: string
  end_date?: string
  platforms?: string[]
  created_at: string
  updated_at: string
}

export interface Post {
  id: string
  user_id: string
  campaign_id?: string
  content: string
  content_type: string
  platform: string
  status: string
  scheduled_at?: string
  published_at?: string
  platform_post_id?: string
  engagement_data?: any
  created_at: string
  updated_at: string
}

export interface Analytics {
  id: string
  user_id: string
  post_id: string
  platform: string
  metric_name: string
  metric_value: number
  date_recorded: string
  created_at: string
}

export interface UserPreferences {
  id: string
  user_id: string
  notification_email: boolean
  notification_push: boolean
  notification_sms: boolean
  posting_frequency: string
  preferred_time: string
  active_platforms: string[]
  monthly_budget?: number
  budget_alert_threshold: number
  created_at: string
  updated_at: string
}

// Helper functions for database operations
export const db = {
  // User operations
  async getUser(id: string): Promise<User | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  async createUser(user: Partial<User>): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .insert(user)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async updateUser(id: string, updates: Partial<User>): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Brand profile operations
  async getBrandProfile(userId: string): Promise<BrandProfile | null> {
    const { data, error } = await supabase
      .from('brand_profiles')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error && error.code !== 'PGRST116') throw error // PGRST116 = no rows returned
    return data
  },

  async createBrandProfile(profile: Partial<BrandProfile>): Promise<BrandProfile> {
    const { data, error } = await supabase
      .from('brand_profiles')
      .insert(profile)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async updateBrandProfile(id: string, updates: Partial<BrandProfile>): Promise<BrandProfile> {
    const { data, error } = await supabase
      .from('brand_profiles')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Campaign operations
  async getCampaigns(userId: string): Promise<Campaign[]> {
    const { data, error } = await supabase
      .from('campaigns')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
  },

  async createCampaign(campaign: Partial<Campaign>): Promise<Campaign> {
    const { data, error } = await supabase
      .from('campaigns')
      .insert(campaign)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async updateCampaign(id: string, updates: Partial<Campaign>): Promise<Campaign> {
    const { data, error } = await supabase
      .from('campaigns')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Post operations
  async getPosts(userId: string, limit = 50): Promise<Post[]> {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) throw error
    return data || []
  },

  async createPost(post: Partial<Post>): Promise<Post> {
    const { data, error } = await supabase
      .from('posts')
      .insert(post)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async updatePost(id: string, updates: Partial<Post>): Promise<Post> {
    const { data, error } = await supabase
      .from('posts')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Analytics operations
  async getAnalytics(userId: string, days = 30): Promise<Analytics[]> {
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    const { data, error } = await supabase
      .from('analytics')
      .select('*')
      .eq('user_id', userId)
      .gte('date_recorded', startDate.toISOString().split('T')[0])
      .order('date_recorded', { ascending: false })

    if (error) throw error
    return data || []
  },

  async createAnalytics(analytics: Partial<Analytics>): Promise<Analytics> {
    const { data, error } = await supabase
      .from('analytics')
      .insert(analytics)
      .select()
      .single()

    if (error) throw error
    return data
  },

  // User preferences operations
  async getUserPreferences(userId: string): Promise<UserPreferences | null> {
    const { data, error } = await supabase
      .from('user_preferences')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error && error.code !== 'PGRST116') throw error
    return data
  },

  async createUserPreferences(preferences: Partial<UserPreferences>): Promise<UserPreferences> {
    const { data, error } = await supabase
      .from('user_preferences')
      .insert(preferences)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async updateUserPreferences(id: string, updates: Partial<UserPreferences>): Promise<UserPreferences> {
    const { data, error } = await supabase
      .from('user_preferences')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },
}


