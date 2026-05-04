import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  UserPlus,
  Mail,
  Phone,
  Building2,
  Calendar
} from 'lucide-react'
import Link from 'next/link'

import { EmployeeDialog } from '@/components/admin/employee-dialog'

async function getEmployees() {
  const supabase = await createClient()
  
  const { data: employees } = await supabase
    .from('employee')
    .select(`
      *,
      branch:branch_id(branch_name, city)
    `)
    .order('hire_date', { ascending: false })

  return employees || []
}

async function getBranches() {
  const supabase = await createClient()
  const { data: branches } = await supabase.from('branch').select('*')
  return branches || []
}

export default async function EmployeeManagementPage() {
  const employees = await getEmployees()
  const branches = await getBranches()

  const roleColors: Record<string, string> = {
    Admin: 'bg-accent text-accent-foreground',
    Manager: 'bg-primary text-primary-foreground',
    Clerk: 'bg-secondary text-secondary-foreground',
    Technician: 'bg-warning/20 text-warning',
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Employee Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage your team across all branches
          </p>
        </div>
        <EmployeeDialog branches={branches}>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
            <UserPlus className="h-4 w-4 mr-2" />
            Add Employee
          </Button>
        </EmployeeDialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {['Admin', 'Manager', 'Clerk', 'Technician'].map((role) => {
          const count = employees.filter(e => e.role === role).length
          return (
            <Card key={role} className="bg-card/50 border-border/50">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{role}s</p>
                    <p className="text-2xl font-bold">{count}</p>
                  </div>
                  <Badge className={roleColors[role]}>{role}</Badge>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Employee List */}
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle>All Employees</CardTitle>
          <CardDescription>
            {employees.length} team member{employees.length !== 1 ? 's' : ''} across all locations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {employees.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No employees registered yet
              </p>
            ) : (
              employees.map((employee: any) => (
                <div 
                  key={employee.employee_id} 
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center border border-border">
                      <span className="text-lg font-semibold text-accent">
                        {employee.first_name?.[0]}{employee.last_name?.[0]}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium">
                        {employee.first_name} {employee.last_name}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {employee.email}
                        </span>
                        {employee.phone_number && (
                          <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {employee.phone_number}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <Badge className={roleColors[employee.role]}>
                        {employee.role}
                      </Badge>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <Building2 className="h-3 w-3" />
                        {employee.branch?.branch_name || 'Unassigned'}
                      </div>
                    </div>
                    <div className="text-right text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        Hired {new Date(employee.hire_date).toLocaleDateString()}
                      </div>
                    </div>
                    <EmployeeDialog employee={employee} branches={branches}>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </EmployeeDialog>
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
