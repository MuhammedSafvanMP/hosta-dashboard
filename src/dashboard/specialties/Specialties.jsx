'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Search } from 'lucide-react'
import { SpecialtyDialog } from '@/components/dashboard/specialties/Specialties-dialog'
import { SpecialtiesTable } from '@/components/dashboard/specialties/Specialties-table'

export default function SpecialtiesPage() {
  const [search, setSearch] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedSpecialty, setSelectedSpecialty] = useState(null)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Specialties</h1>
          <p className="text-muted-foreground mt-2">Manage medical specialties</p>
        </div>
        <Button
          onClick={() => {
            setSelectedSpecialty(null)
            setIsDialogOpen(true)
          }}
          className="bg-primary hover:bg-primary/90"
        >
          <Plus size={20} className="mr-2" />
          Add Specialty
        </Button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search specialties..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-input border-border"
          />
        </div>
      </div>

      {/* Table */}
      <SpecialtiesTable
        search={search}
        onEdit={(specialty) => {
          setSelectedSpecialty(specialty)
          setIsDialogOpen(true)
        }}
      />

      {/* Dialog */}
      <SpecialtyDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        specialty={selectedSpecialty}
      />
    </div>
  )
}
