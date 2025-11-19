'use client'

import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Edit2, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'

const mockDoctors = [
  {
    id: 1,
    name: 'Dr. James Smith',
    email: 'james.smith@hospital.com',
    specialty: 'Cardiology',
    phone: '+1 (555) 123-4567',
    licenseNumber: 'LIC001',
    experience: 12,
  },
  {
    id: 2,
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@hospital.com',
    specialty: 'Neurology',
    phone: '+1 (555) 234-5678',
    licenseNumber: 'LIC002',
    experience: 8,
  },
  {
    id: 3,
    name: 'Dr. Michael Brown',
    email: 'michael.brown@hospital.com',
    specialty: 'Pediatrics',
    phone: '+1 (555) 345-6789',
    licenseNumber: 'LIC003',
    experience: 15,
  },
  {
    id: 4,
    name: 'Dr. Emily Davis',
    email: 'emily.davis@hospital.com',
    specialty: 'Dermatology',
    phone: '+1 (555) 456-7890',
    licenseNumber: 'LIC004',
    experience: 10,
  },
  {
    id: 5,
    name: 'Dr. Robert Wilson',
    email: 'robert.wilson@hospital.com',
    specialty: 'Orthopedics',
    phone: '+1 (555) 567-8901',
    licenseNumber: 'LIC005',
    experience: 18,
  },
  {
    id: 6,
    name: 'Dr. Jennifer Taylor',
    email: 'jennifer.taylor@hospital.com',
    specialty: 'Oncology',
    phone: '+1 (555) 678-9012',
    licenseNumber: 'LIC006',
    experience: 14,
  },
  {
    id: 7,
    name: 'Dr. Christopher Lee',
    email: 'christopher.lee@hospital.com',
    specialty: 'Psychiatry',
    phone: '+1 (555) 789-0123',
    licenseNumber: 'LIC007',
    experience: 11,
  },
  {
    id: 8,
    name: 'Dr. Amanda Martinez',
    email: 'amanda.martinez@hospital.com',
    specialty: 'Cardiology',
    phone: '+1 (555) 890-1234',
    licenseNumber: 'LIC008',
    experience: 9,
  },
]

const ITEMS_PER_PAGE = 5


export function DoctorsTable({ search, specialty, onEdit }) {
  const [currentPage, setCurrentPage] = useState(1)

  const filteredDoctors = useMemo(() => {
    return mockDoctors.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(search.toLowerCase()) ||
        doctor.email.toLowerCase().includes(search.toLowerCase())
      const matchesSpecialty = specialty === 'All Specialties' || doctor.specialty === specialty
      return matchesSearch && matchesSpecialty
    })
  }, [search, specialty])

  const totalPages = Math.ceil(filteredDoctors.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedDoctors = filteredDoctors.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>All Doctors</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium">Name</th>
                <th className="text-left py-3 px-4 font-medium">Email</th>
                <th className="text-left py-3 px-4 font-medium">Specialty</th>
                <th className="text-left py-3 px-4 font-medium">Experience</th>
                <th className="text-right py-3 px-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedDoctors.map((doctor) => (
                <tr
                  key={doctor.id}
                  className="border-b border-border hover:bg-muted/50 transition-colors"
                >
                  <td className="py-3 px-4 font-medium">{doctor.name}</td>
                  <td className="py-3 px-4 text-muted-foreground text-sm">{doctor.email}</td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                      {doctor.specialty}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm">{doctor.experience} years</td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(doctor)}
                        className="hover:bg-primary/10 text-primary"
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="hover:bg-destructive/10 text-destructive"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {paginatedDoctors.length === 0 && (
          <div className="py-8 text-center text-muted-foreground">
            No doctors found matching your criteria
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-4">
            <p className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages} ({filteredDoctors.length} total)
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft size={16} />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className={currentPage === page ? 'bg-primary' : ''}
                >
                  {page}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
