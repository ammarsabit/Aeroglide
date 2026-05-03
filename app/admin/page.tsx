import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  Car, 
  DollarSign, 
  TrendingUp,
  Building2,
  AlertTriangle,
  CheckCircle,
  Clock,
  Wrench,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import Link from 'next/link'

async function getAdminStats() {
  const supabase = await createClient()
  
  // Get counts from all tables
  const [
    { count: totalCustomers },
    { count: totalEmployees },
    { count: totalCars },
    { count: availableCars },
    { count: rentedCars },
    { count: maintenanceCars },
    { count: activeRentals },
    { count: pendingReservations },
    { count: totalBranches },
    { data: recentPayments },
    { data: recentRentals },
    { data: overdueRentals },
  ] = await Promise.all([
    supabase.from('customer').select('*', { count: 'exact', head: true }),
    supabase.from('employee').select('*', { count: 'exact', head: true }),
    supabase.from('car').select('*', { count: 'exact', head: true }),
    supabase.from('car').select('*', { count: 'exact', head: true }).eq('status', 'Available'),
    supabase.from('car').select('*', { count: 'exact', head: true }).eq('status', 'Rented'),
    supabase.from('car').select('*', { count: 'exact', head: true }).eq('status', 'Maintenance'),
    supabase.from('rental').select('*', { count: 'exact', head: true }).eq('rental_status', 'Active'),
    supabase.from('reservation').select('*', { count: 'exact', head: true }).eq('reservation_status', 'Pending'),
    supabase.from('branch').select('*', { count: 'exact', head: true }),
    supabase.from('payment').select('amount').eq('payment_status', 'Paid').limit(100),
    supabase.from('rental').select(`
      *,
      customer:customer_id(first_name, last_name),
      employee:employee_id(first_name, last_name)
    `).order('pickup_date', { ascending: false }).limit(5),
    supabase.from('rental').select('*', { count: 'exact', head: true }).eq('rental_status', 'Overdue'),
  ])

  const totalRevenue = recentPayments?.reduce((sum, p) => sum + (p.amount || 0), 0) || 0

  return {
    totalCustomers: totalCustomers || 0,
    totalEmployees: totalEmployees || 0,
    totalCars: totalCars || 0,
    availableCars: availableCars || 0,
    rentedCars: rentedCars || 0,
    maintenanceCars: maintenanceCars || 0,
    activeRentals: activeRentals || 0,
    pendingReservations: pendingReservations || 0,
    totalBranches: totalBranches || 0,
    totalRevenue,
    recentRentals: recentRentals || [],
    overdueRentals: overdueRentals || 0,
  }
}

export default async function AdminDashboard() {
  const stats = await getAdminStats()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Complete system overview and management
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" asChild>
            <Link href="/admin/reports">View Reports</Link>
          </Button>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
            <Link href="/admin/employees">Manage Team</Link>
          </Button>
        </div>
      </div>

      {/* System Health Alerts */}
      {(stats.overdueRentals > 0 || stats.maintenanceCars > 2) && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-destructive flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              System Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            {stats.overdueRentals > 0 && (
              <Badge variant="destructive" className="text-sm px-3 py-1">
                {stats.overdueRentals} Overdue Rental{stats.overdueRentals > 1 ? 's' : ''}
              </Badge>
            )}
            {stats.maintenanceCars > 2 && (
              <Badge variant="outline" className="text-sm px-3 py-1 border-warning text-warning">
                {stats.maintenanceCars} Cars in Maintenance
              </Badge>
            )}
          </CardContent>
        </Card>
      )}

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Revenue
            </CardTitle>
            <DollarSign className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</div>
            <div className="flex items-center text-xs text-success mt-1">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              +12.5% from last month
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Rentals
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeRentals}</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              <Clock className="h-3 w-3 mr-1" />
              {stats.pendingReservations} pending reservations
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Customers
            </CardTitle>
            <Users className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCustomers}</div>
            <div className="flex items-center text-xs text-success mt-1">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              +8 this week
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Fleet Utilization
            </CardTitle>
            <Car className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.totalCars > 0 
                ? Math.round((stats.rentedCars / stats.totalCars) * 100) 
                : 0}%
            </div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              {stats.rentedCars} of {stats.totalCars} vehicles rented
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Secondary Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-card/50 border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Fleet Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-success" />
                Available
              </span>
              <span className="font-semibold">{stats.availableCars}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm">
                <Car className="h-4 w-4 text-accent" />
                Rented
              </span>
              <span className="font-semibold">{stats.rentedCars}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm">
                <Wrench className="h-4 w-4 text-warning" />
                Maintenance
              </span>
              <span className="font-semibold">{stats.maintenanceCars}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Organization</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm">
                <Building2 className="h-4 w-4 text-accent" />
                Branches
              </span>
              <span className="font-semibold">{stats.totalBranches}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4 text-accent" />
                Employees
              </span>
              <span className="font-semibold">{stats.totalEmployees}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm">
                <Car className="h-4 w-4 text-accent" />
                Total Fleet
              </span>
              <span className="font-semibold">{stats.totalCars}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" size="sm" className="w-full justify-start" asChild>
              <Link href="/admin/employees">
                <Users className="h-4 w-4 mr-2" />
                Add Employee
              </Link>
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start" asChild>
              <Link href="/admin/fleet">
                <Car className="h-4 w-4 mr-2" />
                Add Vehicle
              </Link>
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start" asChild>
              <Link href="/admin/branches">
                <Building2 className="h-4 w-4 mr-2" />
                Add Branch
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Rentals */}
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Rentals</CardTitle>
              <CardDescription>Latest rental activity across all branches</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/rentals">View All</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stats.recentRentals.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No rental activity yet
              </p>
            ) : (
              stats.recentRentals.map((rental: any) => (
                <div 
                  key={rental.rental_id} 
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Car className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium">
                        {rental.customer?.first_name} {rental.customer?.last_name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Processed by {rental.employee?.first_name} {rental.employee?.last_name}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant={
                        rental.rental_status === 'Active' ? 'default' :
                        rental.rental_status === 'Completed' ? 'secondary' :
                        rental.rental_status === 'Overdue' ? 'destructive' : 'outline'
                      }
                    >
                      {rental.rental_status}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                      ${rental.total_cost?.toFixed(2) || '0.00'}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
