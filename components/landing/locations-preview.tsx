'use client'

import { Branch } from '@/lib/types/database'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { MapPin, Phone, Clock, ArrowRight } from 'lucide-react'

interface LocationsPreviewProps {
  branches: Branch[]
}

export function LocationsPreview({ branches }: LocationsPreviewProps) {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Our <span className="text-primary">Locations</span>
            </h2>
            <p className="mt-2 text-muted-foreground">
              Convenient pickup and drop-off points across the city
            </p>
          </div>
          <Button variant="ghost" className="gap-2 self-start sm:self-auto" asChild>
            <Link href="/locations">
              All Locations
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {branches.map((branch) => (
            <Card 
              key={branch.branch_id}
              className="bg-card/50 border-border/50 hover:border-primary/30 transition-all duration-300 overflow-hidden"
            >
              <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row">
                  {/* Map placeholder */}
                  <div className="sm:w-1/3 aspect-video sm:aspect-auto bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                    <MapPin className="h-12 w-12 text-primary/40" />
                  </div>
                  
                  {/* Info */}
                  <div className="flex-1 p-5">
                    <h3 className="font-semibold text-lg mb-3">{branch.branch_name}</h3>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <span>{branch.address}</span>
                      </div>
                      
                      {branch.phone_number && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Phone className="h-4 w-4 flex-shrink-0" />
                          <span>{branch.phone_number}</span>
                        </div>
                      )}
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4 flex-shrink-0" />
                        <span>Open 24 Hours</span>
                      </div>
                    </div>

                    <Button variant="outline" size="sm" className="mt-4" asChild>
                      <Link href={`/locations/${branch.branch_id}`}>
                        View Details
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
