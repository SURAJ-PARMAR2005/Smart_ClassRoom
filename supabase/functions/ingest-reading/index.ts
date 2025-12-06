
// Follow this setup guide to deploy: https://supabase.com/docs/guides/functions/deploy

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve(async (req) => {
    // Handle CORS preflight requests
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        // 1. Parse Input
        const { classroom_id, seat_id, occupied, noise_level, motion, secret_token } = await req.json()

        // 2. Validate Token (Simple security for now)
        // In production, use a more robust mechanic or row level security
        // For now we check a hardcoded token or environment variable
        const SYSTEM_SECRET = Deno.env.get('DEVICE_SECRET_TOKEN') || 'my-secret-token'
        if (secret_token !== SYSTEM_SECRET) {
            throw new Error('Unauthorized: Invalid secret token')
        }

        // 3. Initialize Supabase Client
        // We use the Service Role Key to bypass RLS policies if needed, 
        // or just the regular client if RLS is set up to allow auth users.
        // For IoT, usually Service Role is cleaner for writing.
        const supabaseClient = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
        )

        // 4. Insert Data
        const { error } = await supabaseClient
            .from('sensor_readings')
            .insert({
                classroom_id,
                seat_id,
                occupied,
                noise_level,
                motion,
                // created_at is auto-generated
            })

        if (error) throw error

        return new Response(JSON.stringify({ success: true }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 200,
        })

    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 400,
        })
    }
})
