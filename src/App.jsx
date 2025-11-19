'use client'

import { useState } from 'react'


import { useNavigate } from 'react-router-dom'
import { SignUp } from './components/auth/Sign-up'
import { SignIn } from './components/auth/Sign-in'
import DashboardLayout from './dashboard/layout'
import AppRoutes from './appRoutes/Routes'

export default function App() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [mounted, setMounted] = useState(false)
  const router = useNavigate()


  return (
    // <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10 flex items-center justify-center p-4">
    //   <div className="w-full max-w-md">
    //     {/* {isSignUp ? (
    //       <SignUp onSwitchToSignIn={() => setIsSignUp(false)} />
    //     ) : (
    //       <SignIn onSwitchToSignUp={() => setIsSignUp(true)} />
    //     )} */}
    //   </div>
    // </main>
        < AppRoutes />
  )
}
