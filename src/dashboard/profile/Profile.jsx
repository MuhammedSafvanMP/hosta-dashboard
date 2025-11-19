'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { MapPin, Phone, Mail, Clock, Edit2, Save, X } from 'lucide-react'

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)

  const [hospitalData, setHospitalData] = useState({
    name: 'City Medical Hospital',
    logo: 'H',
    email: 'admin@cityhospital.com',
    phone: '+1 (555) 123-4567',
    emergencyNumber: '+1 (555) 911-0000',
    address: '123 Medical Street, Healthcare City, HC 12345',
    latitude: '40.7128',
    longitude: '-74.0060',
    about: 'City Medical Hospital is a leading healthcare institution committed to providing exceptional patient care and medical excellence.',
    workingHours: 'Monday - Friday: 8:00 AM - 6:00 PM\nSaturday: 9:00 AM - 4:00 PM\nSunday: Closed',
  })

  const [editData, setEditData] = useState(hospitalData)

  const handleEdit = () => {
    setIsEditing(true)
    setEditData(hospitalData)
  }

  const handleSave = async () => {
    setLoading(true)
    setTimeout(() => {
      setHospitalData(editData)
      setIsEditing(false)
      setLoading(false)
    }, 500)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditData(hospitalData)
  }

  const handleInputChange = (field, value) => {
    setEditData({ ...editData, [field]: value })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Hospital Profile</h1>
          <p className="text-muted-foreground mt-2">Manage your hospital information and settings</p>
        </div>
        {!isEditing && (
          <Button onClick={handleEdit} className="bg-primary hover:bg-primary/90">
            <Edit2 size={20} className="mr-2" />
            Edit Profile
          </Button>
        )}
      </div>

      {/* Logo and Basic Info */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Hospital Information</CardTitle>
          <CardDescription>Basic details about your hospital</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground text-4xl font-bold">{hospitalData.logo}</span>
            </div>
            <div>
              {isEditing ? (
                <div className="space-y-2">
                  <label className="text-sm font-medium">Hospital Name</label>
                  <Input
                    value={editData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="bg-input border-border"
                  />
                </div>
              ) : (
                <div>
                  <p className="text-2xl font-bold">{hospitalData.name}</p>
                  <p className="text-muted-foreground text-sm">Primary hospital location</p>
                </div>
              )}
            </div>
          </div>

          {/* Contact Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium">
                <Mail size={16} /> Email
              </label>
              {isEditing ? (
                <Input
                  type="email"
                  value={editData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="bg-input border-border"
                />
              ) : (
                <p className="text-foreground">{hospitalData.email}</p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium">
                <Phone size={16} /> Phone
              </label>
              {isEditing ? (
                <Input
                  value={editData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="bg-input border-border"
                />
              ) : (
                <p className="text-foreground">{hospitalData.phone}</p>
              )}
            </div>

            {/* Emergency Number */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium">
                <Phone size={16} /> Emergency Number
              </label>
              {isEditing ? (
                <Input
                  value={editData.emergencyNumber}
                  onChange={(e) => handleInputChange('emergencyNumber', e.target.value)}
                  className="bg-input border-border"
                />
              ) : (
                <p className="text-foreground">{hospitalData.emergencyNumber}</p>
              )}
            </div>

            {/* Address */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium">
                <MapPin size={16} /> Address
              </label>
              {isEditing ? (
                <Textarea
                  value={editData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  rows={2}
                  className="bg-input border-border"
                />
              ) : (
                <p className="text-foreground text-sm">{hospitalData.address}</p>
              )}
            </div>
          </div>

          {/* Coordinates */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
            <div className="space-y-2">
              <label className="text-sm font-medium">Latitude</label>
              {isEditing ? (
                <Input
                  value={editData.latitude}
                  onChange={(e) => handleInputChange('latitude', e.target.value)}
                  className="bg-input border-border text-sm"
                />
              ) : (
                <p className="text-foreground text-sm">{hospitalData.latitude}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Longitude</label>
              {isEditing ? (
                <Input
                  value={editData.longitude}
                  onChange={(e) => handleInputChange('longitude', e.target.value)}
                  className="bg-input border-border text-sm"
                />
              ) : (
                <p className="text-foreground text-sm">{hospitalData.longitude}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* About Section */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>About Hospital</CardTitle>
          <CardDescription>Hospital description and information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isEditing ? (
            <Textarea
              value={editData.about}
              onChange={(e) => handleInputChange('about', e.target.value)}
              rows={5}
              className="bg-input border-border"
            />
          ) : (
            <p className="text-foreground leading-relaxed">{hospitalData.about}</p>
          )}
        </CardContent>
      </Card>

      {/* Working Hours */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock size={20} /> Working Hours
          </CardTitle>
          <CardDescription>Operating hours and schedule</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isEditing ? (
            <Textarea
              value={editData.workingHours}
              onChange={(e) => handleInputChange('workingHours', e.target.value)}
              rows={4}
              className="bg-input border-border"
              placeholder="Monday - Friday: 8:00 AM - 6:00 PM"
            />
          ) : (
            <div className="space-y-2">
              {hospitalData.workingHours.split('\n').map((line, idx) => (
                <p key={idx} className="text-foreground">
                  {line}
                </p>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      {isEditing && (
        <div className="flex gap-3 justify-end">
          <Button variant="outline" onClick={handleCancel} disabled={loading}>
            <X size={18} className="mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={loading} className="bg-primary hover:bg-primary/90">
            <Save size={18} className="mr-2" />
            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      )}
    </div>
  )
}
