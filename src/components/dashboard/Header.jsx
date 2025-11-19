'use client'

import { useState, useEffect } from 'react'
import { Menu, Bell, X, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'



export function Header({ onMenuClick }) {
  const [showNotifications, setShowNotifications] = useState(false)
  const [currentDateTime, setCurrentDateTime] = useState('')

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date()
      const formatted = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
      setCurrentDateTime(formatted)
    }

    updateDateTime()
    const interval = setInterval(updateDateTime, 60000)
    return () => clearInterval(interval)
  }, [])

  const notifications = [
    { id: 1, title: 'New Appointment', message: 'Dr. John Smith scheduled a new appointment', time: '5m ago', type: 'appointment' },
    { id: 2, title: 'Doctor Available', message: 'Dr. Sarah Johnson is now available', time: '15m ago', type: 'doctor' },
    { id: 3, title: 'Patient Check-in', message: 'Patient Mr. Ahmed has checked in', time: '1h ago', type: 'patient' },
  ]

  return (
    <header className="border-b border-border bg-card sticky top-0 z-40">
      <div className="flex items-center justify-between p-4 md:p-6">
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 hover:bg-muted rounded-lg"
          >
            <Menu size={24} />
          </button>

          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-primary">Hospital</h1>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock size={12} />
              {currentDateTime}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 relative">
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 hover:bg-muted rounded-lg relative transition-colors"
            >
              <Bell size={20} />
              {notifications.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-96 bg-card border border-border rounded-lg shadow-lg z-50">
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <h3 className="font-semibold">Notifications</h3>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="p-1 hover:bg-muted rounded"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className="p-4 border-b border-border hover:bg-muted transition-colors cursor-pointer"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{notif.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">{notif.message}</p>
                        </div>
                        <span className="text-xs text-muted-foreground ml-2">{notif.time}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 border-t border-border">
                  <Link href="/dashboard/notifications">
                    <Button variant="outline" className="w-full" onClick={() => setShowNotifications(false)}>
                      View All Notifications
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
            H
          </div>
        </div>
      </div>
    </header>
  )
}
