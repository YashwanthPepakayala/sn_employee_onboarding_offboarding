import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

// HR Manager role for managing employee lifecycle
Role({
    $id: Now.ID['role_hr_manager'],
    name: 'x_1595389_employee.hr_manager',
    description: 'HR Manager with full access to employee onboarding and offboarding processes'
})

// HR Specialist role for day-to-day operations
Role({
    $id: Now.ID['role_hr_specialist'],
    name: 'x_1595389_employee.hr_specialist',
    description: 'HR Specialist with access to manage employee requests and workflows'
})

// IT Administrator role for device and access management
Role({
    $id: Now.ID['role_it_admin'],
    name: 'x_1595389_employee.it_admin',
    description: 'IT Administrator with access to device provisioning and access management'
})

// Manager role for approving employee requests
Role({
    $id: Now.ID['role_manager'],
    name: 'x_1595389_employee.manager',
    description: 'Manager with approval rights for employee onboarding and offboarding'
})

// Employee role for basic access to their own requests
Role({
    $id: Now.ID['role_employee'],
    name: 'x_1595389_employee.employee',
    description: 'Employee with access to view their own lifecycle requests'
})