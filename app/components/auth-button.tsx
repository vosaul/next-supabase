'use client'

import { createClient } from '../utils/supabase/client'
import { useEffect, useState } from 'react'

export default function AuthButton() {
  const supabase = createClient()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Check current session
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }

    checkUser()
  }, [supabase])

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: { redirectTo: `/` }
      //options: { redirectTo: `${window.location.origin}` }
    })
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  return user ? (
    <button onClick={handleLogout}>Logout ({user.email})</button>
  ) : (
    <button onClick={handleLogin}>Login with GitHub</button>
  )
}
