import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Car, Calendar, Clock, DollarSign, Star } from 'lucide-react'
import Link from 'next/link'

async function getCustomerRentals(customerId: string) {
  const supabase = await createClient()
  
  const { data: rentals } = await supabase
    .from('rental')
    .select(`
      *,
      rental_item(
        *,
        car:car_id(brand, model, plate_number, color)
      )
    `)
    .eq('customer_id', customerId)
    .order('pickup_date', { ascending: false })

  return rentals || []
}

export default async function RentalsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }

  const rentals = await getCustomerRentals(user.id)

  const statusColors: Record<string, string> = {
    Active: 'bg-accent/20 text-accent border-accent/30',
    Completed: 'bg-success/20 text-success border-success/30',
    Overdue: 'bg-destructive/20 text-destructive border-destructive/30',
    Cancelled: 'bg-muted text-muted-foreground border-border',
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Rentals</h1>
          <p className="text-muted-foreground mt-1">
            View your rental history and active rentals
          </p>
        </div>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
          <Link href="/cars">
            <Car className="h-4 w-4 mr-2" />
            Rent a Car
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-card/50 border-border/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Car className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Rentals</p>
                <p className="text-2xl font-bold">{rentals.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center">
                <Clock className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Rentals</p>
                <p className="text-2xl font-bold">
                  {rentals.filter(r => r.rental_status === 'Active').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Spent</p>
                <p className="text-2xl font-bold">
                  ${rentals.reduce((sum, r) => sum + (r.total_cost || 0), 0).toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rentals List */}
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle>Rental History</CardTitle>
          <CardDescription>All your past and current rentals</CardDescription>
        </CardHeader>
        <CardContent>
          {rentals.length === 0 ? (
            <div className="text-center py-12">
              <Car className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No rentals yet</h3>
              <p className="text-muted-foreground mb-6">
                Start your journey with Aeroglide today
              </p>
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <Link href="/cars">Browse Available Cars</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {rentals.map((rental: any) => (
                <div
                  key={rental.rental_id}
                  className="p-4 rounded-lg bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                        <Car className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {rental.rental_item?.map((item: any) => (
                            <span key={item.rental_item_id} className="font-semibold">
                              {item.car?.brand} {item.car?.model}
                            </span>
                          ))}
                          <Badge className={`${statusColors[rental.rental_status]} border`}>
                            {rental.rental_status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(rental.pickup_date).toLocaleDateString()} - {new Date(rental.expected_return_date).toLocaleDateString()}
                          </span>
                        </div>
                        {rental.actual_return_date && (
                          <p className="text-xs text-muted-foreground mt-1">
                            Returned: {new Date(rental.actual_return_date).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-accent">
                        ${rental.total_cost?.toFixed(2) || '0.00'}
                      </p>
                      {rental.late_fee > 0 && (
                        <p className="text-xs text-destructive">
                          +${rental.late_fee.toFixed(2)} late fee
                        </p>
                      )}
                      {rental.rental_status === 'Completed' && (
                        <Button variant="outline" size="sm" className="mt-2">
                          <Star className="h-3 w-3 mr-1" />
                          Leave Review
                        </Button>
                      )}
                    </div>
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
