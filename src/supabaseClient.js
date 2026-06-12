import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://jcldrarkvfjmsdqceixl.supabase.co'
const SUPABASE_KEY = 'sb_publishable_sDYLusi6z0Xbp1yco9cvJQ_EHhk_51G'

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)