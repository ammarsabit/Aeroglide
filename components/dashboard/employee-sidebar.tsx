'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Employee, Branch } from '@/lib/types/database'
import { AeroglideLogo } from '@/components/aeroglide-logo'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { LogOut, Menu, X, Home } from 'lucide-react'
import { useState } from 'react'
import * as Icons from 'lucide-react'
import { LucideIcon } from 'lucide-react'

interface NavItem {
  href: string
  label: string
  icon: string
}

interface EmployeeSidebarProps {
  employee: Employee & { branch?: Branch }
  navItems: NavItem[]
  basePath: string
}

export function EmployeeSidebar({ employee, navItems, basePath }: EmployeeSidebarProps) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'Admin':
        return 'bg-aero-red/20 text-aero-red border-aero-red/30'
      case 'Manager':
        return 'bg-aero-amber/20 text-aero-amber border-aero-amber/30'
      case 'Clerk':
        return 'bg-primary/20 text-primary border-primary/30'
      case 'Technician':
        return 'bg-aero-green/20 text-aero-green border-aero-green/30'
      default:
        return ''
    }
  }

  const NavContent = () => (
    <>
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <Link href="/">
          <AeroglideLogo size="md" />
        </Link>
      </div>

      {/* User info */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
            {employee.first_name[0]}{employee.last_name[0]}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate">
              {employee.first_name} {employee.last_name}
            </p>
            <Badge variant="outline" className={cn('text-xs', getRoleBadgeColor(employee.role))}>
              {employee.role}
            </Badge>
          </div>
        </div>
        {employee.branch && (
          <p className="text-xs text-sidebar-foreground/60 mt-2 truncate">
            {employee.branch.branch_name}
          </p>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || 
            (item.href !== basePath && pathname.startsWith(item.href))
          const Icon = Icons[item.icon as keyof typeof Icons] as LucideIcon || Icons.HelpCircle
          
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent'
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Bottom actions */}
      <div className="p-4 border-t border-sidebar-border space-y-2">
        <Button variant="ghost" className="w-full justify-start gap-3" asChild>
          <Link href="/">
            <Home className="h-5 w-5" />
            Back to Home
          </Link>
        </Button>
        <form action="/auth/signout" method="post">
          <Button 
            variant="ghost" 
            type="submit"
            className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            <LogOut className="h-5 w-5" />
            Sign Out
          </Button>
        </form>
      </div>
    </>
  )

  return (
    <>
      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-sidebar border-b border-sidebar-border p-4 flex items-center justify-between">
        <Link href="/">
          <AeroglideLogo size="sm" />
        </Link>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className={cn('text-xs', getRoleBadgeColor(employee.role))}>
            {employee.role}
          </Badge>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-md hover:bg-sidebar-accent"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-background/80 backdrop-blur-sm" onClick={() => setMobileOpen(false)}>
          <div 
            className="absolute left-0 top-0 bottom-0 w-64 bg-sidebar flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <NavContent />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:flex-col bg-sidebar border-r border-sidebar-border">
        <NavContent />
      </aside>

      {/* Mobile spacer */}
      <div className="lg:hidden h-16" />
    </>
  )
}
