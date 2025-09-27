import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// GET /api/preferences - Get user's preferences
export async function GET(request: NextRequest) {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: preferences, error: preferencesError } = await supabase
      .from('user_preferences')
      .select('*')
      .eq('user_id', user.id)
      .single()

    // If no preferences exist, return defaults
    if (preferencesError && preferencesError.code === 'PGRST116') {
      const defaults = {
        user_id: user.id,
        notification_email: true,
        notification_push: false,
        notification_sms: false,
        posting_frequency: 'daily',
        preferred_time: '09:00',
        active_platforms: ['instagram', 'facebook'],
        budget_alert_threshold: 80
      }
      return NextResponse.json({ preferences: defaults })
    }

    if (preferencesError) {
      return NextResponse.json({ error: 'Failed to fetch preferences' }, { status: 500 })
    }

    return NextResponse.json({ preferences })
  } catch (error) {
    console.error('Error fetching preferences:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST /api/preferences - Create or update user preferences
export async function POST(request: NextRequest) {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const {
      notification_email,
      notification_push,
      notification_sms,
      posting_frequency,
      preferred_time,
      active_platforms,
      monthly_budget,
      budget_alert_threshold
    } = body

    const preferencesData = {
      user_id: user.id,
      notification_email,
      notification_push,
      notification_sms,
      posting_frequency,
      preferred_time,
      active_platforms,
      monthly_budget: monthly_budget ? parseFloat(monthly_budget) : null,
      budget_alert_threshold,
      updated_at: new Date().toISOString()
    }

    // Check if preferences already exist
    const { data: existingPrefs } = await supabase
      .from('user_preferences')
      .select('id')
      .eq('user_id', user.id)
      .single()

    let result
    if (existingPrefs) {
      // Update existing preferences
      result = await supabase
        .from('user_preferences')
        .update(preferencesData)
        .eq('id', existingPrefs.id)
        .select()
        .single()
    } else {
      // Create new preferences
      result = await supabase
        .from('user_preferences')
        .insert(preferencesData)
        .select()
        .single()
    }

    const { data: preferences, error: updateError } = result

    if (updateError) {
      return NextResponse.json({ error: 'Failed to save preferences' }, { status: 500 })
    }

    return NextResponse.json({ preferences })
  } catch (error) {
    console.error('Error saving preferences:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}


