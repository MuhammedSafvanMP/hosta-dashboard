'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Save, X, Check, Eye, EyeOff } from 'lucide-react'

export default function SettingsPage() {
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const [activeTab, setActiveTab] = useState('general')

  const [settings, setSettings] = useState({
    hospitalName: 'City Medical Hospital',
    email: 'admin@cityhospital.com',
  })

  const [editSettings, setEditSettings] = useState(settings)

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  })
  const [passwordMessage, setPasswordMessage] = useState('')

  const handleEdit = () => {
    setIsEditing(true)
    setEditSettings(settings)
  }

  const handleSave = async () => {
    if (!editSettings.hospitalName || !editSettings.email) {
      alert('Please fill in all fields')
      return
    }

    setLoading(true)
    setTimeout(() => {
      setSettings(editSettings)
      setIsEditing(false)
      setSaveMessage('Settings updated successfully')
      setLoading(false)
      setTimeout(() => setSaveMessage(''), 3000)
    }, 500)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditSettings(settings)
    setSaveMessage('')
  }

  const handlePasswordChange = async () => {
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      alert('Please fill in all password fields')
      return
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match')
      return
    }

    if (passwordData.newPassword.length < 8) {
      alert('New password must be at least 8 characters')
      return
    }

    setLoading(true)
    setTimeout(() => {
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      })
      setPasswordMessage('Password updated successfully')
      setLoading(false)
      setTimeout(() => setPasswordMessage(''), 3000)
    }, 500)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-2">Manage your account settings</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border">
        <button
          onClick={() => setActiveTab('general')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors ${
            activeTab === 'general'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          General Settings
        </button>
        <button
          onClick={() => setActiveTab('password')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors ${
            activeTab === 'password'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          Change Password
        </button>
      </div>

      {/* General Settings Tab */}
      {activeTab === 'general' && (
        <>
          {saveMessage && (
            <div className="p-4 rounded-lg bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200 flex items-center gap-2">
              <Check size={20} />
              {saveMessage}
            </div>
          )}

          <Card className="border-border max-w-2xl">
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>Update your hospital account information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Hospital Name</label>
                {isEditing ? (
                  <Input
                    value={editSettings.hospitalName}
                    onChange={(e) =>
                      setEditSettings({ ...editSettings, hospitalName: e.target.value })
                    }
                    className="bg-input border-border"
                  />
                ) : (
                  <div className="p-3 rounded-lg bg-muted text-foreground">{settings.hospitalName}</div>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                {isEditing ? (
                  <Input
                    type="email"
                    value={editSettings.email}
                    onChange={(e) =>
                      setEditSettings({ ...editSettings, email: e.target.value })
                    }
                    className="bg-input border-border"
                  />
                ) : (
                  <div className="p-3 rounded-lg bg-muted text-foreground">{settings.email}</div>
                )}
              </div>

              {isEditing ? (
                <div className="flex gap-3 pt-4">
                  <Button variant="outline" onClick={handleCancel} disabled={loading}>
                    <X size={18} className="mr-2" />
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSave}
                    disabled={loading}
                    className="bg-primary hover:bg-primary/90"
                  >
                    <Save size={18} className="mr-2" />
                    {loading ? 'Saving...' : 'Save Settings'}
                  </Button>
                </div>
              ) : (
                <Button onClick={handleEdit} className="bg-primary hover:bg-primary/90">
                  Edit Settings
                </Button>
              )}
            </CardContent>
          </Card>

          <Card className="border-border max-w-2xl">
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
              <CardDescription>Your account details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Account Type</p>
                <p className="text-foreground">Hospital Administrator</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Account Created</p>
                <p className="text-foreground">January 1, 2024</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Last Login</p>
                <p className="text-foreground">Today at 10:30 AM</p>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Password Change Tab */}
      {activeTab === 'password' && (
        <>
          {passwordMessage && (
            <div className="p-4 rounded-lg bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200 flex items-center gap-2">
              <Check size={20} />
              {passwordMessage}
            </div>
          )}

          <Card className="border-border max-w-2xl">
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>Update your account password</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Current Password */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Current Password</label>
                <div className="relative">
                  <Input
                    type={showPasswords.current ? 'text' : 'password'}
                    placeholder="Enter current password"
                    value={passwordData.currentPassword}
                    onChange={(e) =>
                      setPasswordData({ ...passwordData, currentPassword: e.target.value })
                    }
                    className="bg-input border-border pr-10"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowPasswords({ ...showPasswords, current: !showPasswords.current })
                    }
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPasswords.current ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div className="space-y-2">
                <label className="text-sm font-medium">New Password</label>
                <div className="relative">
                  <Input
                    type={showPasswords.new ? 'text' : 'password'}
                    placeholder="Enter new password (min 8 characters)"
                    value={passwordData.newPassword}
                    onChange={(e) =>
                      setPasswordData({ ...passwordData, newPassword: e.target.value })
                    }
                    className="bg-input border-border pr-10"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowPasswords({ ...showPasswords, new: !showPasswords.new })
                    }
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPasswords.new ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Confirm New Password</label>
                <div className="relative">
                  <Input
                    type={showPasswords.confirm ? 'text' : 'password'}
                    placeholder="Confirm new password"
                    value={passwordData.confirmPassword}
                    onChange={(e) =>
                      setPasswordData({ ...passwordData, confirmPassword: e.target.value })
                    }
                    className="bg-input border-border pr-10"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })
                    }
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPasswords.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={() => setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })}>
                  Clear
                </Button>
                <Button
                  onClick={handlePasswordChange}
                  disabled={loading}
                  className="bg-primary hover:bg-primary/90"
                >
                  <Save size={18} className="mr-2" />
                  {loading ? 'Updating...' : 'Update Password'}
                </Button>
              </div>

              <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800">
                <p className="text-sm text-blue-900 dark:text-blue-100">
                  Password must be at least 8 characters long and should include a mix of uppercase, lowercase, numbers, and symbols for better security.
                </p>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
