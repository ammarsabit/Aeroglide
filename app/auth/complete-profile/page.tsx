'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { AeroglideLogo } from '@/components/aeroglide-logo'
import { toast } from 'sonner'
import { Loader2, ArrowLeft, UserCircle } from 'lucide-react'
import type { User } from '@supabase/supabase-js'

export default function CompleteProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    driverLicense: '',
  })

  useEffect(() => {
    const checkUser = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push('/auth/login')
        return
      }

      // Check if user already has a profile
      const { data: customer } = await supabase
        .from('customer')
        .select('*')
        .eq('customer_id', user.id)
        .single()

      if (customer) {
        router.push('/portal')
        return
      }

      const { data: employee } = await supabase
        .from('employee')
        .select('*')
        .eq('employee_id', user.id)
        .single()

      if (employee) {
        switch (employee.role) {
          case 'Admin':
            router.push('/admin')
            break
          case 'Clerk':
            router.push('/clerk')
            break
          case 'Technician':
            router.push('/technician')
            break
          case 'Manager':
            router.push('/manager')
            break
          default:
            router.push('/')
        }
        return
      }

      // Pre-fill from user metadata if available
      const metadata = user.user_metadata || {}
      setFormData({
        firstName: metadata.first_name || '',
        lastName: metadata.last_name || '',
        phone: metadata.phone || '',
        driverLicense: metadata.driver_license || '',
      })

      setUser(user)
      setLoading(false)
    }

    checkUser()
  }, [router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!user) return

    setSubmitting(true)
    const supabase = createClient()

    // Create customer profile
    const { error } = await supabase
      .from('customer')
      .insert({
        customer_id: user.id,
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: user.email!,
        phone_number: formData.phone,
        driver_license_number: formData.driverLicense,
      })

    if (error) {
      if (error.code === '23505') {
        // Duplicate key - profile might already exist or driver license is taken
        if (error.message.includes('driver_license')) {
          toast.error('This driver license number is already registered')
        } else {
          toast.error('Profile already exists')
          router.push('/portal')
        }
      } else {
        toast.error(error.message)
      }
      setSubmitting(false)
      return
    }

    toast.success('Profile completed successfully!')
    router.push('/portal')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-gradient-to-br from-background via-background to-primary/5">
      {/* Background pattern */}
      <div 
        className="fixed inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(0,200,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative w-full max-w-md">
        {/* Back link */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <Card className="bg-card/80 backdrop-blur-sm border-border/50">
          <CardHeader className="text-center pb-2">
            <div className="flex justify-center mb-4">
              <AeroglideLogo size="lg" />
            </div>
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <UserCircle className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Complete Your Profile</CardTitle>
            <CardDescription>
              Just a few more details to get you started with Aeroglide
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            {user && (
              <div className="mb-6 p-3 rounded-lg bg-muted/50 text-sm">
                <span className="text-muted-foreground">Signed in as: </span>
                <span className="font-medium">{user.email}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <FieldGroup>
                <div className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="firstName">First Name</FieldLabel>
                    <Input
                      id="firstName"
                      name="firstName"
                      type="text"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      disabled={submitting}
                      className="bg-input/50"
                    />
                  </Field>
                  
                  <Field>
                    <FieldLabel htmlFor="lastName">Last Name</FieldLabel>
                    <Input
                      id="lastName"
                      name="lastName"
                      type="text"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      disabled={submitting}
                      className="bg-input/50"
                    />
                  </Field>
                </div>

                <Field>
                  <FieldLabel htmlFor="phone">Phone Number</FieldLabel>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    disabled={submitting}
                    className="bg-input/50"
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="driverLicense">Driver License Number</FieldLabel>
                  <Input
                    id="driverLicense"
                    name="driverLicense"
                    type="text"
                    placeholder="DL12345678"
                    value={formData.driverLicense}
                    onChange={handleChange}
                    required
                    disabled={submitting}
                    className="bg-input/50"
                  />
                </Field>
              </FieldGroup>

              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Completing profile...
                  </>
                ) : (
                  'Complete Profile'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
