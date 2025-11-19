'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'


export function SpecialtyDialog({ open, onOpenChange, specialty }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (specialty) {
      setName(specialty.name)
      setDescription(specialty.description)
    } else {
      setName('')
      setDescription('')
    }
  }, [specialty, open])

  const handleSubmit = async () => {
    setLoading(true)
    // Add submit logic here
    setTimeout(() => {
      setLoading(false)
      onOpenChange(false)
    }, 500)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-border">
        <DialogHeader>
          <DialogTitle>{specialty ? 'Edit Specialty' : 'Add Specialty'}</DialogTitle>
          <DialogDescription>
            {specialty ? 'Update the specialty details' : 'Create a new medical specialty'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Specialty Name
            </label>
            <Input
              id="name"
              placeholder="e.g., Cardiology"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-input border-border"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium">
              Description
            </label>
            <Textarea
              id="description"
              placeholder="Describe the specialty..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="bg-input border-border"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading} className="bg-primary hover:bg-primary/90">
            {loading ? 'Saving...' : 'Save'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
