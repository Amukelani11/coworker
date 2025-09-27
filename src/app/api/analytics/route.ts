import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// GET /api/analytics - Get user's analytics
export async function GET(request: NextRequest) {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const days = parseInt(searchParams.get('days') || '30')
    const platform = searchParams.get('platform')

    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    let query = supabase
      .from('analytics')
      .select(`
        *,
        posts (
          platform,
          content_type
        )
      `)
      .eq('user_id', user.id)
      .gte('date_recorded', startDate.toISOString().split('T')[0])
      .order('date_recorded', { ascending: false })

    if (platform) {
      query = query.eq('posts.platform', platform)
    }

    const { data: analytics, error: analyticsError } = await query

    if (analyticsError) {
      return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 })
    }

    // Aggregate metrics
    const aggregatedMetrics = {
      totalImpressions: 0,
      totalReach: 0,
      totalLikes: 0,
      totalComments: 0,
      totalShares: 0,
      totalClicks: 0,
      engagementRate: 0
    }

    analytics?.forEach((record: any) => {
      switch (record.metric_name) {
        case 'impressions':
          aggregatedMetrics.totalImpressions += record.metric_value
          break
        case 'reach':
          aggregatedMetrics.totalReach += record.metric_value
          break
        case 'likes':
          aggregatedMetrics.totalLikes += record.metric_value
          break
        case 'comments':
          aggregatedMetrics.totalComments += record.metric_value
          break
        case 'shares':
          aggregatedMetrics.totalShares += record.metric_value
          break
        case 'clicks':
          aggregatedMetrics.totalClicks += record.metric_value
          break
      }
    })

    // Calculate engagement rate
    if (aggregatedMetrics.totalReach > 0) {
      const totalEngagements = aggregatedMetrics.totalLikes + aggregatedMetrics.totalComments + aggregatedMetrics.totalShares
      aggregatedMetrics.engagementRate = (totalEngagements / aggregatedMetrics.totalReach) * 100
    }

    return NextResponse.json({
      analytics: analytics || [],
      metrics: aggregatedMetrics
    })
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST /api/analytics - Record analytics data
export async function POST(request: NextRequest) {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { post_id, platform, metrics } = body

    // Validate required fields
    if (!post_id || !platform || !metrics) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const analyticsRecords = []
    const dateRecorded = new Date().toISOString().split('T')[0]

    // Create records for each metric
    for (const [metricName, metricValue] of Object.entries(metrics)) {
      if (typeof metricValue === 'number') {
        analyticsRecords.push({
          user_id: user.id,
          post_id,
          platform,
          metric_name: metricName,
          metric_value: metricValue,
          date_recorded: dateRecorded
        })
      }
    }

    if (analyticsRecords.length === 0) {
      return NextResponse.json({ error: 'No valid metrics provided' }, { status: 400 })
    }

    const { data: records, error: insertError } = await supabase
      .from('analytics')
      .insert(analyticsRecords)
      .select()

    if (insertError) {
      return NextResponse.json({ error: 'Failed to record analytics' }, { status: 500 })
    }

    return NextResponse.json({ records })
  } catch (error) {
    console.error('Error recording analytics:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}


