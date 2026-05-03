import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CarsGrid } from '@/components/cars/cars-grid'
import { CarsFilters } from '@/components/cars/cars-filters'

interface CarsPageProps {
  searchParams: Promise<{
    category?: string
    branch?: string
    minPrice?: string
    maxPrice?: string
    search?: string
  }>
}

export default async function CarsPage({ searchParams }: CarsPageProps) {
  const params = await searchParams
  const supabase = await createClient()

  // Get current user
  const { data: { user } } = await supabase.auth.getUser()
  
  let userInfo = null
  if (user) {
    const { data: customer } = await supabase
      .from('customer')
      .select('*')
      .eq('customer_id', user.id)
      .single()
    
    if (customer) {
      userInfo = {
        email: user.email!,
        role: 'customer' as const,
        name: `${customer.first_name} ${customer.last_name}`
      }
    } else {
      const { data: employee } = await supabase
        .from('employee')
        .select('*')
        .eq('employee_id', user.id)
        .single()
      
      if (employee) {
        userInfo = {
          email: user.email!,
          role: employee.role,
          name: `${employee.first_name} ${employee.last_name}`
        }
      }
    }
  }

  // Build query
  let query = supabase
    .from('car')
    .select(`
      *,
      category:car_category(*),
      branch:branch(*)
    `)
    .eq('status', 'Available')

  // Apply filters
  if (params.category) {
    const { data: cat } = await supabase
      .from('car_category')
      .select('category_id')
      .ilike('category_name', params.category)
      .single()
    
    if (cat) {
      query = query.eq('category_id', cat.category_id)
    }
  }

  if (params.branch) {
    query = query.eq('branch_id', parseInt(params.branch))
  }

  if (params.minPrice) {
    query = query.gte('daily_rate', parseFloat(params.minPrice))
  }

  if (params.maxPrice) {
    query = query.lte('daily_rate', parseFloat(params.maxPrice))
  }

  if (params.search) {
    query = query.or(`brand.ilike.%${params.search}%,model.ilike.%${params.search}%`)
  }

  const { data: cars } = await query.order('daily_rate', { ascending: true })

  // Get categories and branches for filters
  const { data: categories } = await supabase.from('car_category').select('*')
  const { data: branches } = await supabase.from('branch').select('*')

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar user={userInfo} />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Our <span className="text-primary">Fleet</span>
            </h1>
            <p className="mt-2 text-muted-foreground">
              Browse our selection of premium vehicles available for rental
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <CarsFilters 
                categories={categories || []} 
                branches={branches || []}
                currentFilters={params}
              />
            </aside>

            {/* Cars grid */}
            <div className="flex-1">
              <CarsGrid cars={cars || []} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
