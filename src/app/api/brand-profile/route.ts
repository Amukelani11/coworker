import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// GET /api/brand-profile - Get user's brand profile
export async function GET(request: NextRequest) {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: profile, error: profileError } = await supabase
      .from('brand_profiles')
      .select('*')
      .eq('user_id', user.id)
      .single()

    // If no profile exists, return null (this is expected for new users)
    if (profileError && profileError.code === 'PGRST116') {
      return NextResponse.json({ profile: null })
    }

    if (profileError) {
      return NextResponse.json({ error: 'Failed to fetch brand profile' }, { status: 500 })
    }

    return NextResponse.json({ profile })
  } catch (error) {
    console.error('Error fetching brand profile:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST /api/brand-profile - Create or update brand profile
export async function POST(request: NextRequest) {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const {
      brand_name,
      brand_colors,
      brand_voice,
      target_audience,
      brand_values,
      style_guidelines
    } = body

    // First, check if user already has a brand profile
    const { data: existingProfile } = await supabase
      .from('brand_profiles')
      .select('id')
      .eq('user_id', user.id)
      .single()

    const profileData = {
      user_id: user.id,
      brand_name,
      brand_colors,
      brand_voice,
      target_audience,
      brand_values,
      style_guidelines,
      updated_at: new Date().toISOString()
    }

    let result
    if (existingProfile) {
      // Update existing profile
      result = await supabase
        .from('brand_profiles')
        .update(profileData)
        .eq('id', existingProfile.id)
        .select()
        .single()
    } else {
      // Create new profile
      result = await supabase
        .from('brand_profiles')
        .insert(profileData)
        .select()
        .single()
    }

    const { data: profile, error: profileError } = result

    if (profileError) {
      return NextResponse.json({ error: 'Failed to save brand profile' }, { status: 500 })
    }

    return NextResponse.json({ profile })
  } catch (error) {
    console.error('Error saving brand profile:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}


