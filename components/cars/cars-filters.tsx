'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { CarCategory, Branch } from '@/lib/types/database'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Badge } from '@/components/ui/badge'
import { Search, X, SlidersHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CarsFiltersProps {
  categories: CarCategory[]
  branches: Branch[]
  currentFilters: {
    category?: string
    branch?: string
    minPrice?: string
    maxPrice?: string
    search?: string
  }
}

export function CarsFilters({ categories, branches, currentFilters }: CarsFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [search, setSearch] = useState(currentFilters.search || '')
  const [minPrice, setMinPrice] = useState(currentFilters.minPrice || '')
  const [maxPrice, setMaxPrice] = useState(currentFilters.maxPrice || '')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const updateFilters = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString())
    
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
    })

    router.push(`/cars?${params.toString()}`)
  }

  const clearFilters = () => {
    router.push('/cars')
    setSearch('')
    setMinPrice('')
    setMaxPrice('')
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    updateFilters({ search: search || undefined })
  }

  const handlePriceFilter = () => {
    updateFilters({
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined
    })
  }

  const hasActiveFilters = currentFilters.category || currentFilters.branch || 
    currentFilters.minPrice || currentFilters.maxPrice || currentFilters.search

  const FiltersContent = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Search</h3>
        <form onSubmit={handleSearch} className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Brand or model..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-input/50"
          />
        </form>
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Category</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Badge
              key={category.category_id}
              variant={currentFilters.category?.toLowerCase() === category.category_name.toLowerCase() ? 'default' : 'outline'}
              className={cn(
                'cursor-pointer transition-colors',
                currentFilters.category?.toLowerCase() === category.category_name.toLowerCase()
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted'
              )}
              onClick={() => updateFilters({ 
                category: currentFilters.category?.toLowerCase() === category.category_name.toLowerCase() 
                  ? undefined 
                  : category.category_name.toLowerCase() 
              })}
            >
              {category.category_name}
            </Badge>
          ))}
        </div>
      </div>

      {/* Location */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Pickup Location</h3>
        <div className="space-y-2">
          {branches.map((branch) => (
            <button
              key={branch.branch_id}
              onClick={() => updateFilters({ 
                branch: currentFilters.branch === branch.branch_id.toString() 
                  ? undefined 
                  : branch.branch_id.toString() 
              })}
              className={cn(
                'w-full text-left px-3 py-2 rounded-md text-sm transition-colors',
                currentFilters.branch === branch.branch_id.toString()
                  ? 'bg-primary/10 text-primary border border-primary/30'
                  : 'hover:bg-muted border border-transparent'
              )}
            >
              {branch.branch_name}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Price Range (per day)</h3>
        <FieldGroup>
          <div className="grid grid-cols-2 gap-2">
            <Field>
              <FieldLabel className="text-xs">Min</FieldLabel>
              <Input
                type="number"
                placeholder="$0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="bg-input/50"
              />
            </Field>
            <Field>
              <FieldLabel className="text-xs">Max</FieldLabel>
              <Input
                type="number"
                placeholder="$500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="bg-input/50"
              />
            </Field>
          </div>
        </FieldGroup>
        <Button 
          variant="secondary" 
          size="sm" 
          className="w-full mt-2"
          onClick={handlePriceFilter}
        >
          Apply Price Filter
        </Button>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button 
          variant="ghost" 
          className="w-full text-destructive hover:text-destructive"
          onClick={clearFilters}
        >
          <X className="h-4 w-4 mr-2" />
          Clear All Filters
        </Button>
      )}
    </div>
  )

  return (
    <>
      {/* Mobile filter toggle */}
      <div className="lg:hidden mb-4">
        <Button 
          variant="outline" 
          className="w-full justify-between"
          onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
            {hasActiveFilters && (
              <Badge variant="secondary" className="ml-2">Active</Badge>
            )}
          </span>
        </Button>
        
        {mobileFiltersOpen && (
          <Card className="mt-4 bg-card/80 backdrop-blur-sm">
            <CardContent className="pt-6">
              <FiltersContent />
            </CardContent>
          </Card>
        )}
      </div>

      {/* Desktop sidebar */}
      <Card className="hidden lg:block sticky top-24 bg-card/80 backdrop-blur-sm border-border/50">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <FiltersContent />
        </CardContent>
      </Card>
    </>
  )
}
