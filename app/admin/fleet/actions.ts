'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addVehicle(formData: FormData) {
  const supabase = await createClient()

  // Verify admin or manager
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  const { data: currentUser } = await supabase
    .from('employee')
    .select('role')
    .eq('employee_id', user.id)
    .single()

  if (!currentUser || (currentUser.role !== 'Admin' && currentUser.role !== 'Manager')) {
    throw new Error('Unauthorized')
  }

  // Get data
  const plate_number = formData.get('plate_number') as string
  const brand = formData.get('brand') as string
  const model = formData.get('model') as string
  const manufacturing_year = formData.get('manufacturing_year') as string
  const color = formData.get('color') as string
  const mileage = formData.get('mileage') as string
  const daily_rate = formData.get('daily_rate') as string
  const category_id = formData.get('category_id') as string
  const branch_id = formData.get('branch_id') as string
  const status = formData.get('status') as string

  // Insert into car table
  const { error: dbError } = await supabase
    .from('car')
    .insert({
      plate_number,
      brand,
      model,
      manufacturing_year: parseInt(manufacturing_year),
      color,
      mileage: parseInt(mileage) || 0,
      daily_rate: parseFloat(daily_rate),
      category_id: parseInt(category_id),
      branch_id: branch_id ? parseInt(branch_id) : null,
      status: status || 'Available'
    })

  if (dbError) {
    return { error: dbError.message }
  }

  // Log action
  await supabase.from('activity_log').insert({
    employee_id: user.id,
    action_type: 'Insert',
    table_name: 'car',
  })

  revalidatePath('/admin/fleet')
  return { success: true }
}

export async function updateVehicle(carId: number, formData: FormData) {
  const supabase = await createClient()

  // Verify admin or manager
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  const { data: currentUser } = await supabase
    .from('employee')
    .select('role')
    .eq('employee_id', user.id)
    .single()

  if (!currentUser || (currentUser.role !== 'Admin' && currentUser.role !== 'Manager')) {
    throw new Error('Unauthorized')
  }

  // Get data
  const plate_number = formData.get('plate_number') as string
  const brand = formData.get('brand') as string
  const model = formData.get('model') as string
  const manufacturing_year = formData.get('manufacturing_year') as string
  const color = formData.get('color') as string
  const mileage = formData.get('mileage') as string
  const daily_rate = formData.get('daily_rate') as string
  const category_id = formData.get('category_id') as string
  const branch_id = formData.get('branch_id') as string
  const status = formData.get('status') as string

  const { error: dbError } = await supabase
    .from('car')
    .update({
      plate_number,
      brand,
      model,
      manufacturing_year: parseInt(manufacturing_year),
      color,
      mileage: parseInt(mileage) || 0,
      daily_rate: parseFloat(daily_rate),
      category_id: parseInt(category_id),
      branch_id: branch_id ? parseInt(branch_id) : null,
      status
    })
    .eq('car_id', carId)

  if (dbError) {
    return { error: dbError.message }
  }

  // Log action
  await supabase.from('activity_log').insert({
    employee_id: user.id,
    action_type: 'Update',
    table_name: 'car',
  })

  revalidatePath('/admin/fleet')
  return { success: true }
}
