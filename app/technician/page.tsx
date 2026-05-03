import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { 
  Wrench,
  Car, 
  AlertTriangle,
  CheckCircle,
  Clock,
  ArrowRight
} from 'lucide-react'

export default async function TechnicianDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: employee } = await supabase
    .from('employee')
    .select('*, branch:branch(*)')
    .eq('employee_id', user.id)
    .single()

  // Fetch pending maintenance
  const { data: pendingMaintenance } = await supabase
    .from('maintenance')
    .select(`
      *,
      car:car(brand, model, plate_number, branch_id)
    `)
    .eq('completed', false)
    .order('maintenance_date', { ascending: true })

  // Fetch completed maintenance
  const { data: completedMaintenance } = await supabase
    .from('maintenance')
    .select('*')
    .eq('completed', true)
    .order('maintenance_date', { ascending: false })
    .limit(10)

  // Fetch damage reports
  const { data: damageReports } = await supabase
    .from('damage_report')
    .select(`
      *,
      car:car(brand, model, plate_number)
    `)
    .order('report_date', { ascending: false })
    .limit(10)

  // Fetch cars in maintenance status
  const { data: carsInMaintenance } = await supabase
    .from('car')
    .select('*')
    .eq('status', 'Maintenance')

  const stats = [
    {
      label: 'Pending Jobs',
      value: pendingMaintenance?.length || 0,
      icon: Wrench,
      color: 'text-aero-amber',
      bgColor: 'bg-aero-amber/10'
    },
    {
      label: 'Cars in Service',
      value: carsInMaintenance?.length || 0,
      icon: Car,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Damage Reports',
      value: damageReports?.length || 0,
      icon: AlertTriangle,
      color: 'text-aero-red',
      bgColor: 'bg-aero-red/10'
    },
    {
      label: 'Completed This Month',
      value: completedMaintenance?.length || 0,
      icon: CheckCircle,
      color: 'text-aero-green',
      bgColor: 'bg-aero-green/10'
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Technician <span className="text-primary">Dashboard</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          {employee?.branch?.branch_name} - Service & Maintenance
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-card/50 border-border/50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pending Maintenance Jobs */}
      <Card className="bg-card/50 border-border/50">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Pending Maintenance Jobs</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/technician/maintenance">View All</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {pendingMaintenance && pendingMaintenance.length > 0 ? (
            <div className="space-y-3">
              {pendingMaintenance.slice(0, 5).map((job) => (
                <div 
                  key={job.maintenance_id}
                  className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted/70 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-aero-amber/10 flex items-center justify-center">
                    <Wrench className="h-6 w-6 text-aero-amber" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">
                      {job.car?.brand} {job.car?.model}
                    </p>
                    <p className="text-sm text-muted-foreground truncate">
                      {job.car?.plate_number} - {job.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>
                        {job.maintenance_date 
                          ? new Date(job.maintenance_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                          : 'Scheduled'
                        }
                      </span>
                    </div>
                    {job.cost && (
                      <p className="text-sm font-medium text-primary">${job.cost}</p>
                    )}
                  </div>
                  <Button size="sm">
                    Start Job
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CheckCircle className="h-12 w-12 mx-auto text-aero-green/40 mb-3" />
              <p className="text-muted-foreground">No pending maintenance jobs</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Damage Reports */}
        <Card className="bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent Damage Reports</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/technician/damage-reports">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {damageReports && damageReports.length > 0 ? (
              <div className="space-y-3">
                {damageReports.slice(0, 4).map((report) => (
                  <div 
                    key={report.damage_id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                  >
                    <div className="w-8 h-8 rounded bg-aero-red/10 flex items-center justify-center">
                      <AlertTriangle className="h-4 w-4 text-aero-red" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">
                        {report.car?.brand} {report.car?.model}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {report.description}
                      </p>
                    </div>
                    {report.repair_cost && (
                      <Badge variant="outline">${report.repair_cost}</Badge>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-muted-foreground">
                No damage reports
              </div>
            )}
          </CardContent>
        </Card>

        {/* Cars in Maintenance */}
        <Card className="bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Cars in Service</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/technician/vehicles">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {carsInMaintenance && carsInMaintenance.length > 0 ? (
              <div className="space-y-3">
                {carsInMaintenance.slice(0, 4).map((car) => (
                  <div 
                    key={car.car_id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                  >
                    <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                      <Car className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">
                        {car.brand} {car.model}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {car.plate_number} · {car.mileage.toLocaleString()} mi
                      </p>
                    </div>
                    <Badge variant="outline" className="bg-aero-amber/10 text-aero-amber border-aero-amber/30">
                      In Service
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-muted-foreground">
                No cars currently in service
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
              <Link href="/technician/maintenance/new">
                <Wrench className="h-6 w-6" />
                <span>Log Maintenance</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
              <Link href="/technician/damage-reports/new">
                <AlertTriangle className="h-6 w-6" />
                <span>Report Damage</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
              <Link href="/technician/inspections/new">
                <CheckCircle className="h-6 w-6" />
                <span>Vehicle Inspection</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
              <Link href="/technician/vehicles">
                <Car className="h-6 w-6" />
                <span>View Vehicles</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
