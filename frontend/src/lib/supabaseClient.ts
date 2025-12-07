/**
 * Supabase client configuration
 * 
 * This will be fully implemented in Phase 2 with authentication methods.
 * For now, it's a basic setup.
 */
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

/**
 * Authentication helpers (stubs for Phase 2)
 */
export const auth = {
    async signIn(email: string, _password: string) {
        // TODO: Implement in Phase 2
        console.log('Sign in:', email)
        return { user: null, error: null }
    },

    async signUp(email: string, _password: string) {
        // TODO: Implement in Phase 2
        console.log('Sign up:', email)
        return { user: null, error: null }
    },

    async signOut() {
        // TODO: Implement in Phase 2
        console.log('Sign out')
        return { error: null }
    },

    async getCurrentUser() {
        // TODO: Implement in Phase 2
        return null
    }
}
