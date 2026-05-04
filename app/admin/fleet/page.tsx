import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Car,
  Plus,
  Fuel,
  Gauge,
  Calendar,
  MapPin,
  CheckCircle,
  Clock,
  Wrench
} from 'lucide-react'

import { VehicleDialog } from '@/components/admin/vehicle-dialog'

async function getFleetData() {
  const supabase = await createClient()
  
  const [
    { data: cars },
    { data: categories },
    { data: branches }
  ] = await Promise.all([
    supabase.from('car').select(`
      *,
      category:category_id(category_name),
      branch:branch_id(branch_name, city)
    `).order('car_id'),
    supabase.from('car_category').select('*'),
    supabase.from('branch').select('*'),
  ])

  return { cars: cars || [], categories: categories || [], branches: branches || [] }
}

export default async function FleetManagementPage() {
  const { cars, categories, branches } = await getFleetData()

  const statusColors: Record<string, string> = {
    Available: 'bg-success/20 text-success border-success/30',
    Rented: 'bg-accent/20 text-accent border-accent/30',
    Maintenance: 'bg-warning/20 text-warning border-warning/30',
  }

  const statusIcons: Record<string, any> = {
    Available: CheckCircle,
    Rented: Clock,
    Maintenance: Wrench,
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Fleet Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage your vehicle inventory across all branches
          </p>
        </div>
        <VehicleDialog categories={categories} branches={branches}>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Plus className="h-4 w-4 mr-2" />
            Add Vehicle
          </Button>
        </VehicleDialog>
      </div>

      {/* Stats by Category */}
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((category) => {
          const count = cars.filter(c => c.category_id === category.category_id).length
          return (
            <Card key={category.category_id} className="bg-card/50 border-border/50">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">{category.category_name}</p>
                <p className="text-2xl font-bold mt-1">{count}</p>
                <p className="text-xs text-muted-foreground mt-1">{category.daily_rate_range}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Status Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        {['Available', 'Rented', 'Maintenance'].map((status) => {
          const count = cars.filter(c => c.status === status).length
          const Icon = statusIcons[status]
          return (
            <Card key={status} className="bg-card/50 border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${statusColors[status]}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{status}</p>
                      <p className="text-2xl font-bold">{count}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {cars.length > 0 ? Math.round((count / cars.length) * 100) : 0}%
                  </p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Fleet List */}
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle>All Vehicles</CardTitle>
          <CardDescription>
            {cars.length} vehicle{cars.length !== 1 ? 's' : ''} in your fleet
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {cars.map((car: any) => {
              const StatusIcon = statusIcons[car.status]
              return (
                <Card key={car.car_id} className="bg-muted/30 border-border/50 hover:bg-muted/50 transition-colors">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">
                          {car.brand} {car.model}
                        </h3>
                        <p className="text-sm text-muted-foreground">{car.plate_number}</p>
                      </div>
                      <Badge className={`${statusColors[car.status]} border`}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {car.status}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {car.manufacturing_year}
                        </span>
                        <span className="flex items-center gap-1">
                          <Gauge className="h-3 w-3" />
                          {car.mileage?.toLocaleString()} mi
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {car.branch?.branch_name}
                        </span>
                        <span className="font-semibold text-accent">
                          ${car.daily_rate}/day
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <Badge variant="outline" className="text-xs">
                          {car.category?.category_name}
                        </Badge>
                        <span className="text-xs text-muted-foreground capitalize">
                          {car.color}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <VehicleDialog vehicle={car} categories={categories} branches={branches}>
                        <Button variant="outline" size="sm" className="flex-1">
                          Edit
                        </Button>
                      </VehicleDialog>
                      <Button variant="outline" size="sm" className="flex-1">
                        History
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
