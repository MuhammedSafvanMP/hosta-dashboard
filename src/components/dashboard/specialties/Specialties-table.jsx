'use client'

import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Edit2, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'

const mockSpecialties = [
  { id: 1, name: 'Cardiology', description: 'Heart and cardiovascular diseases', doctorCount: 3 },
  { id: 2, name: 'Neurology', description: 'Brain and nervous system disorders', doctorCount: 2 },
  { id: 3, name: 'Pediatrics', description: 'Medical care for children', doctorCount: 4 },
  { id: 4, name: 'Dermatology', description: 'Skin diseases and treatment', doctorCount: 2 },
  { id: 5, name: 'Orthopedics', description: 'Bone and joint disorders', doctorCount: 3 },
  { id: 6, name: 'Oncology', description: 'Cancer treatment and research', doctorCount: 2 },
  { id: 7, name: 'Psychiatry', description: 'Mental health disorders', doctorCount: 2 },
  { id: 8, name: 'Gastroenterology', description: 'Digestive system diseases', doctorCount: 1 },
]

const ITEMS_PER_PAGE = 5


export function SpecialtiesTable({ search, onEdit }) {
  const [currentPage, setCurrentPage] = useState(1)
  const [deleteId, setDeleteId] = useState(null)

  const filteredSpecialties = useMemo(() => {
    return mockSpecialties.filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])

  const totalPages = Math.ceil(filteredSpecialties.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedSpecialties = filteredSpecialties.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>All Specialties</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium">Name</th>
                <th className="text-left py-3 px-4 font-medium">Description</th>
                <th className="text-center py-3 px-4 font-medium">Doctors</th>
                <th className="text-right py-3 px-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedSpecialties.map((specialty) => (
                <tr
                  key={specialty.id}
                  className="border-b border-border hover:bg-muted/50 transition-colors"
                >
                  <td className="py-3 px-4 font-medium">{specialty.name}</td>
                  <td className="py-3 px-4 text-muted-foreground text-sm">{specialty.description}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-medium">
                      {specialty.doctorCount}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(specialty)}
                        className="hover:bg-primary/10 text-primary"
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteId(deleteId === specialty.id ? null : specialty.id)}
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

        {paginatedSpecialties.length === 0 && (
          <div className="py-8 text-center text-muted-foreground">
            No specialties found
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-4">
            <p className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages} ({filteredSpecialties.length} total)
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
