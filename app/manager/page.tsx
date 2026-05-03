import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { 
  DollarSign,
  Car, 
  Users,
  TrendingUp,
  Calendar,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'

export default async function ManagerDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: employee } = await supabase
    .from('employee')
    .select('*, branch:branch(*)')
    .eq('employee_id', user.id)
    .single()

  const branchId = employee?.branch_id

  // Fetch branch employees
  const { data: teamMembers } = await supabase
    .from('employee')
    .select('*')
    .eq('branch_id', branchId)

  // Fetch branch cars
  const { data: branchCars } = await supabase
    .from('car')
    .select('*')
    .eq('branch_id', branchId)

  // Fetch recent rentals for this branch
  const { data: recentRentals } = await supabase
    .from('rental')
    .select(`
      *,
      customer:customer(first_name, last_name),
      employee:employee(first_name, last_name)
    `)
    .order('pickup_date', { ascending: false })
    .limit(20)

  // Fetch payments
  const { data: payments } = await supabase
    .from('payment')
    .select('*, rental:rental(*)')
    .eq('payment_status', 'Paid')
    .order('payment_date', { ascending: false })
    .limit(30)

  // Calculate stats
  const availableCars = branchCars?.filter(c => c.status === 'Available').length || 0
  const rentedCars = branchCars?.filter(c => c.status === 'Rented').length || 0
  const maintenanceCars = branchCars?.filter(c => c.status === 'Maintenance').length || 0
  const totalRevenue = payments?.reduce((sum, p) => sum + (p.amount || 0), 0) || 0
  const activeRentals = recentRentals?.filter(r => r.rental_status === 'Active').length || 0

  const stats = [
    {
      label: 'Monthly Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      change: '+12%',
      trending: 'up',
      icon: DollarSign,
      color: 'text-aero-green',
      bgColor: 'bg-aero-green/10'
    },
    {
      label: 'Fleet Utilization',
      value: `${branchCars?.length ? Math.round((rentedCars / branchCars.length) * 100) : 0}%`,
      change: '+5%',
      trending: 'up',
      icon: Car,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Active Rentals',
      value: activeRentals,
      change: '-2',
      trending: 'down',
      icon: Calendar,
      color: 'text-aero-amber',
      bgColor: 'bg-aero-amber/10'
    },
    {
      label: 'Team Members',
      value: teamMembers?.length || 0,
      icon: Users,
      color: 'text-foreground',
      bgColor: 'bg-muted'
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Manager <span className="text-primary">Dashboard</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            {employee?.branch?.branch_name} Overview
          </p>
        </div>
        <Button asChild>
          <Link href="/manager/reports">
            Generate Report
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-card/50 border-border/50">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                </div>
                {stat.change && (
                  <div className={`flex items-center gap-1 text-sm ${
                    stat.trending === 'up' ? 'text-aero-green' : 'text-aero-red'
                  }`}>
                    {stat.trending === 'up' ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" />
                    )}
                    {stat.change}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Fleet Status */}
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">Fleet Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-aero-green/5 border border-aero-green/20">
              <div className="w-16 h-16 rounded-full bg-aero-green/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-aero-green">{availableCars}</span>
              </div>
              <div>
                <p className="font-medium">Available</p>
                <p className="text-sm text-muted-foreground">Ready for rental</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg bg-primary/5 border border-primary/20">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">{rentedCars}</span>
              </div>
              <div>
                <p className="font-medium">Rented</p>
                <p className="text-sm text-muted-foreground">Currently out</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg bg-aero-amber/5 border border-aero-amber/20">
              <div className="w-16 h-16 rounded-full bg-aero-amber/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-aero-amber">{maintenanceCars}</span>
              </div>
              <div>
                <p className="font-medium">In Maintenance</p>
                <p className="text-sm text-muted-foreground">Being serviced</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team Overview */}
        <Card className="bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Team Members</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/manager/team">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {teamMembers && teamMembers.length > 0 ? (
              <div className="space-y-3">
                {teamMembers.slice(0, 5).map((member) => (
                  <div 
                    key={member.employee_id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
                      {member.first_name[0]}{member.last_name[0]}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{member.first_name} {member.last_name}</p>
                      <p className="text-sm text-muted-foreground">{member.email}</p>
                    </div>
                    <Badge 
                      variant="outline"
                      className={
                        member.role === 'Clerk' ? 'bg-primary/10 text-primary border-primary/30' :
                        member.role === 'Technician' ? 'bg-aero-green/10 text-aero-green border-aero-green/30' :
                        'bg-aero-amber/10 text-aero-amber border-aero-amber/30'
                      }
                    >
                      {member.role}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No team members found
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Payments */}
        <Card className="bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent Payments</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/manager/revenue">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {payments && payments.length > 0 ? (
              <div className="space-y-3">
                {payments.slice(0, 5).map((payment) => (
                  <div 
                    key={payment.payment_id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div>
                      <p className="font-medium">Rental #{payment.rental_id}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(payment.payment_date).toLocaleDateString()} · {payment.payment_method}
                      </p>
                    </div>
                    <span className="text-lg font-semibold text-aero-green">
                      +${payment.amount}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No recent payments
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
              <Link href="/manager/fleet">
                <Car className="h-6 w-6" />
                <span>Manage Fleet</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
              <Link href="/manager/team">
                <Users className="h-6 w-6" />
                <span>View Team</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
              <Link href="/manager/analytics">
                <TrendingUp className="h-6 w-6" />
                <span>Analytics</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
              <Link href="/manager/reports">
                <DollarSign className="h-6 w-6" />
                <span>Revenue Report</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
