'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import * as bcrypt from 'bcrypt'

export async function addEmployee(formData: FormData) {
  const supabase = await createClient()

  // Verify admin
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  const { data: currentUser } = await supabase
    .from('employee')
    .select('role')
    .eq('employee_id', user.id)
    .single()

  if (currentUser?.role !== 'Admin') throw new Error('Unauthorized')

  // Get data
  const email = formData.get('email') as string
  const firstName = formData.get('first_name') as string
  const lastName = formData.get('last_name') as string
  const phoneNumber = formData.get('phone_number') as string
  const role = formData.get('role') as string
  const branchId = formData.get('branch_id') as string
  const password = formData.get('password') as string

  // First create auth user
  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  })

  if (authError) {
    return { error: authError.message }
  }

  const newUserId = authData.user.id

  // Hash password for local DB storage (if needed by your existing schema)
  // The prompt mentions "Passwords hashed with bcrypt", but Supabase auth handles its own hashing.
  // We'll still hash it for the `employee.password_hash` column as requested by the schema.
  const password_hash = await bcrypt.hash(password, 10)

  // Insert into employee table
  const { error: dbError } = await supabase
    .from('employee')
    .insert({
      employee_id: newUserId,
      first_name: firstName,
      last_name: lastName,
      email,
      phone_number: phoneNumber,
      role,
      branch_id: branchId ? parseInt(branchId) : null,
      password_hash,
      hire_date: new Date().toISOString()
    })

  if (dbError) {
    // Attempt rollback
    await supabase.auth.admin.deleteUser(newUserId)
    return { error: dbError.message }
  }

  // Log action
  await supabase.from('activity_log').insert({
    employee_id: user.id,
    action_type: 'Insert',
    table_name: 'employee',
  })

  revalidatePath('/admin/employees')
  return { success: true }
}

export async function updateEmployee(employeeId: string, formData: FormData) {
  const supabase = await createClient()

  // Verify admin
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  const { data: currentUser } = await supabase
    .from('employee')
    .select('role')
    .eq('employee_id', user.id)
    .single()

  if (currentUser?.role !== 'Admin') throw new Error('Unauthorized')

  // Get data
  const firstName = formData.get('first_name') as string
  const lastName = formData.get('last_name') as string
  const phoneNumber = formData.get('phone_number') as string
  const role = formData.get('role') as string
  const branchId = formData.get('branch_id') as string

  const { error: dbError } = await supabase
    .from('employee')
    .update({
      first_name: firstName,
      last_name: lastName,
      phone_number: phoneNumber,
      role,
      branch_id: branchId ? parseInt(branchId) : null,
    })
    .eq('employee_id', employeeId)

  if (dbError) {
    return { error: dbError.message }
  }

  // Log action
  await supabase.from('activity_log').insert({
    employee_id: user.id,
    action_type: 'Update',
    table_name: 'employee',
  })

  revalidatePath('/admin/employees')
  return { success: true }
}
