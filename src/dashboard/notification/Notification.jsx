'use client'

import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Trash2, CheckCircle2, Circle, Calendar, Search } from 'lucide-react'

const mockNotifications = [
  {
    id: 1,
    type: 'appointment',
    title: 'New Appointment Scheduled',
    message: 'Dr. Smith has a new appointment scheduled for tomorrow at 10:00 AM',
    timestamp: '2024-01-15T10:30:00',
    read: false,
    dateFilter: 'today',
  },
  {
    id: 2,
    type: 'system',
    title: 'System Maintenance',
    message: 'Scheduled system maintenance will occur on Friday, 9:00 PM - 11:00 PM',
    timestamp: '2024-01-14T14:22:00',
    read: false,
    dateFilter: 'yesterday',
  },
  {
    id: 3,
    type: 'doctor',
    title: 'Doctor Request',
    message: 'Dr. Johnson has requested time off for the next 5 days',
    timestamp: '2024-01-14T09:15:00',
    read: true,
    dateFilter: 'yesterday',
  },
  {
    id: 4,
    type: 'appointment',
    title: 'Appointment Cancelled',
    message: 'Patient John Doe cancelled their appointment scheduled for 2:00 PM',
    timestamp: '2024-01-13T16:45:00',
    read: true,
    dateFilter: 'week',
  },
  {
    id: 5,
    type: 'patient',
    title: 'New Patient Registration',
    message: 'New patient Sarah Wilson has registered in the system',
    timestamp: '2024-01-13T11:20:00',
    read: false,
    dateFilter: 'week',
  },
  {
    id: 6,
    type: 'system',
    title: 'Backup Completed',
    message: 'Daily backup was completed successfully at 3:00 AM',
    timestamp: '2024-01-12T03:00:00',
    read: true,
    dateFilter: 'week',
  },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterDate, setFilterDate] = useState('all')
  const [search, setSearch] = useState('')

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notif) => {
      const statusMatch =
        filterStatus === 'all' ||
        (filterStatus === 'read' && notif.read) ||
        (filterStatus === 'unread' && !notif.read)

      const dateMatch = filterDate === 'all' || notif.dateFilter === filterDate

      const searchMatch =
        notif.title.toLowerCase().includes(search.toLowerCase()) ||
        notif.message.toLowerCase().includes(search.toLowerCase())

      return statusMatch && dateMatch && searchMatch
    })
  }, [notifications, filterStatus, filterDate, search])

  const unreadCount = notifications.filter((n) => !n.read).length

  const toggleRead = (id) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: !notif.read } : notif))
    )
  }

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }

  const markAllRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'appointment':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200'
      case 'doctor':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-200'
      case 'patient':
        return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200'
      case 'system':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200'
    }
  }

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 1) {
      const minutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
      return `${minutes}m ago`
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Notifications</h1>
          <p className="text-muted-foreground mt-2">
            You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button onClick={markAllRead} className="bg-primary hover:bg-primary/90">
            Mark All Read
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search notifications..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-input border-border"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value)}>
            <SelectTrigger className="w-40 bg-input border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="read">Read</SelectItem>
              <SelectItem value="unread">Unread</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterDate} onValueChange={setFilterDate}>
            <SelectTrigger className="w-40 bg-input border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Dates</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="yesterday">Yesterday</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Notifications List */}
      <Card className="border-border">
        <CardContent className="p-0">
          {filteredNotifications.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground">
              No notifications found
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredNotifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-4 hover:bg-muted/50 transition-colors ${
                    !notif.read ? 'bg-primary/5' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Status Icon */}
                    <button
                      onClick={() => toggleRead(notif.id)}
                      className="mt-1 flex-shrink-0 text-primary hover:text-primary/80"
                    >
                      {notif.read ? (
                        <CheckCircle2 size={20} />
                      ) : (
                        <Circle size={20} className="fill-current" />
                      )}
                    </button>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold">{notif.title}</h3>
                            <span
                              className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getTypeColor(
                                notif.type
                              )}`}
                            >
                              {notif.type}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{notif.message}</p>
                          <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                            <Calendar size={14} />
                            {formatTime(notif.timestamp)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Delete Button */}
                    <button
                      onClick={() => deleteNotification(notif.id)}
                      className="flex-shrink-0 p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
