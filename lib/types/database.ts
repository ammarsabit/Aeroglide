export interface Branch {
  branch_id: number
  branch_name: string
  city: string | null
  address: string | null
  phone_number: string | null
}

export interface CarCategory {
  category_id: number
  category_name: string
  description: string | null
  daily_rate_range: string | null
}

export interface Customer {
  customer_id: string
  first_name: string
  last_name: string
  phone_number: string | null
  email: string
  driver_license_number: string
  address: string | null
  registration_date: string
}

export interface Employee {
  employee_id: string
  first_name: string
  last_name: string
  role: 'Admin' | 'Clerk' | 'Technician' | 'Manager'
  phone_number: string | null
  email: string
  branch_id: number | null
  hire_date: string
  branch?: Branch
}

export interface Car {
  car_id: number
  plate_number: string
  brand: string | null
  model: string | null
  manufacturing_year: number | null
  color: string | null
  mileage: number
  status: 'Available' | 'Rented' | 'Maintenance'
  daily_rate: number
  category_id: number | null
  branch_id: number | null
  category?: CarCategory
  branch?: Branch
}

export interface Reservation {
  reservation_id: number
  customer_id: string
  car_id: number
  reservation_date: string
  pickup_date: string
  return_date: string
  reservation_status: 'Pending' | 'Confirmed' | 'Cancelled'
  customer?: Customer
  car?: Car
}

export interface ReservationItem {
  reservation_item_id: number
  reservation_id: number
  car_id: number
  reserved_days: number
}

export interface Rental {
  rental_id: number
  customer_id: string
  employee_id: string | null
  pickup_date: string
  expected_return_date: string
  actual_return_date: string | null
  late_days: number
  late_fee: number
  rental_status: 'Active' | 'Completed' | 'Overdue' | 'Cancelled'
  total_cost: number | null
  customer?: Customer
  employee?: Employee
}

export interface RentalItem {
  rental_item_id: number
  rental_id: number
  car_id: number
  daily_rate: number
  rental_days: number
  subtotal: number
  car?: Car
}

export interface Payment {
  payment_id: number
  rental_id: number
  payment_date: string
  amount: number
  payment_method: 'Cash' | 'Card' | 'Online'
  payment_status: 'Paid' | 'Unpaid' | 'Refunded'
  rental?: Rental
}

export interface Maintenance {
  maintenance_id: number
  car_id: number
  maintenance_date: string | null
  description: string | null
  cost: number | null
  technician_name: string | null
  completed: boolean
  car?: Car
}

export interface Inspection {
  inspection_id: number
  rental_id: number
  inspection_date: string | null
  fuel_level: string | null
  damage_notes: string | null
  inspector_name: string | null
  rental?: Rental
}

export interface DamageReport {
  damage_id: number
  car_id: number
  rental_id: number
  description: string | null
  repair_cost: number | null
  report_date: string
  car?: Car
  rental?: Rental
}

export interface Review {
  review_id: number
  customer_id: string
  rental_id: number
  rating: number
  comment: string | null
  review_date: string
  customer?: Customer
}

export interface ActivityLog {
  log_id: number
  employee_id: string
  action_type: 'Insert' | 'Update' | 'Delete'
  table_name: string
  action_date: string
  employee?: Employee
}

// User type for auth context
export type UserRole = 'customer' | 'Admin' | 'Clerk' | 'Technician' | 'Manager'

export interface AuthUser {
  id: string
  email: string
  role: UserRole
  profile: Customer | Employee | null
}
