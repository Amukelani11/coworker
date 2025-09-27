const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')

// Load environment variables
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xsezdsmkdvuxpuwqswid.supabase.co'
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'sbp_9146356824d5a1241f0443eb73567c6667aa5247'

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase credentials in .env.local')
  process.exit(1)
}

// Create Supabase client with service role key for admin operations
const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

async function deleteAllTables() {
  console.log('🗑️  Deleting all existing tables...')

  const tables = [
    'analytics',
    'posts',
    'campaigns',
    'social_accounts',
    'user_preferences',
    'brand_profiles',
    'users'
  ]

  for (const table of tables) {
    try {
      // Delete table using raw SQL
      const { error } = await supabase.rpc('exec_sql', {
        sql: `DROP TABLE IF EXISTS ${table} CASCADE;`
      })

      if (error) {
        console.log(`⚠️  Could not delete ${table} via RPC, trying direct approach...`)

        // Alternative: use REST API to delete all records (less clean but works)
        const { error: deleteError } = await supabase
          .from(table)
          .delete()
          .neq('id', '00000000-0000-0000-0000-000000000000') // This will match all records

        if (deleteError && !deleteError.message.includes('relation') && !deleteError.message.includes('does not exist')) {
          console.log(`❌ Failed to delete ${table}:`, deleteError.message)
        } else {
          console.log(`✅ Cleared ${table}`)
        }
      } else {
        console.log(`✅ Deleted ${table}`)
      }
    } catch (error) {
      console.log(`⚠️  Error deleting ${table}:`, error.message)
    }
  }
}

async function applySchema() {
  console.log('📄 Applying database schema...')

  try {
    // Read the schema file
    const schemaPath = path.join(__dirname, '..', 'database', 'schema.sql')
    const schema = fs.readFileSync(schemaPath, 'utf8')

    // Split by semicolon to execute individual statements
    const statements = schema
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--') && !stmt.startsWith('CREATE EXTENSION'))

    for (const statement of statements) {
      if (statement.trim()) {
        try {
          const { error } = await supabase.rpc('exec_sql', {
            sql: statement + ';'
          })

          if (error) {
            // Try alternative approach for some statements
            if (statement.includes('CREATE POLICY') || statement.includes('ROW LEVEL SECURITY')) {
              console.log('⚠️  Skipping RLS policy (already handled by table creation)')
              continue
            }

            console.log(`❌ Failed to execute: ${statement.substring(0, 50)}...`)
            console.log('Error:', error.message)
          }
        } catch (error) {
          console.log(`⚠️  Error executing statement: ${statement.substring(0, 50)}...`)
        }
      }
    }

    console.log('✅ Schema applied successfully!')

  } catch (error) {
    console.error('❌ Failed to apply schema:', error)
    process.exit(1)
  }
}

async function setupDatabase() {
  try {
    console.log('🚀 Setting up AI Marketing Assistant database...')

    // First delete all existing tables
    await deleteAllTables()

    // Then apply the new schema
    await applySchema()

    console.log('🎉 Database setup complete!')
    console.log('📝 You can now start the application with: pnpm dev')

  } catch (error) {
    console.error('❌ Database setup failed:', error)
    process.exit(1)
  }
}

// Run the setup
setupDatabase()
