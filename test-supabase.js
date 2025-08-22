import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://skbijmyejojsycfwbzsv.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrbWlqbXllam9qc3ljZndienN2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU1NTA5MTIsImV4cCI6MjA3MTEyNjkxMn0.yxSE9x_7DFWflh02K5vxBhtdvxcz6h0Nd_IixCBkL1k'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  console.log('🔌 Testing Supabase connection...')
  
  try {
    // Test basic connection
    const { data, error } = await supabase.from('workspace_types').select('count').limit(1)
    
    if (error) {
      console.log('❌ Connection failed:', error.message)
      return
    }
    
    console.log('✅ Connection successful!')
    
    // Check what tables exist by trying to query them
    const tables = [
      'tenants',
      'bookings', 
      'workspace_types',
      'content_items',
      'site_settings',
      'media_files',
      'duration_discounts'
    ]
    
    console.log('\n📊 Checking existing tables:')
    
    for (const table of tables) {
      try {
        const { data, error } = await supabase.from(table).select('count').limit(1)
        if (error) {
          console.log(`❌ ${table}: ${error.message}`)
        } else {
          console.log(`✅ ${table}: exists`)
        }
      } catch (err) {
        console.log(`❌ ${table}: ${err.message}`)
      }
    }
    
    // Check if tenants table exists and has data
    console.log('\n🏢 Checking tenants table:')
    try {
      const { data: tenants, error } = await supabase.from('tenants').select('*')
      if (error) {
        console.log('❌ Tenants table error:', error.message)
      } else if (tenants && tenants.length > 0) {
        console.log('✅ Tenants table exists with data:', tenants.length, 'tenants')
        console.log('Sample tenant:', tenants[0])
      } else {
        console.log('⚠️  Tenants table exists but is empty')
      }
    } catch (err) {
      console.log('❌ Tenants table error:', err.message)
    }
    
  } catch (err) {
    console.log('❌ Unexpected error:', err.message)
  }
}

testConnection()
