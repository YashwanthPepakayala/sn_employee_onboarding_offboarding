import '@servicenow/sdk/global'
import { Table, StringColumn, DateColumn, ReferenceColumn, BooleanColumn, IntegerColumn } from '@servicenow/sdk/core'

export const x_1595389_employee_onboarding_request = Table({
    name: 'x_1595389_employee_onboarding_request',
    label: 'Employee Onboarding Request',
    schema: {
        employee_name: StringColumn({
            label: 'Employee Name',
            maxLength: 100,
            mandatory: true
        }),
        employee_id: StringColumn({
            label: 'Employee ID',
            maxLength: 20,
            mandatory: true
        }),
        email: StringColumn({
            label: 'Email Address',
            maxLength: 100,
            mandatory: true
        }),
        phone: StringColumn({
            label: 'Phone Number',
            maxLength: 20
        }),
        department: StringColumn({
            label: 'Department',
            maxLength: 50,
            mandatory: true,
            choices: {
                'engineering': { label: 'Engineering', sequence: 0 },
                'marketing': { label: 'Marketing', sequence: 1 },
                'sales': { label: 'Sales', sequence: 2 },
                'hr': { label: 'Human Resources', sequence: 3 },
                'finance': { label: 'Finance', sequence: 4 },
                'operations': { label: 'Operations', sequence: 5 },
                'legal': { label: 'Legal', sequence: 6 },
                'it': { label: 'Information Technology', sequence: 7 }
            },
            dropdown: 'dropdown_with_none'
        }),
        position: StringColumn({
            label: 'Position/Title',
            maxLength: 100,
            mandatory: true
        }),
        manager: ReferenceColumn({
            label: 'Manager',
            referenceTable: 'sys_user'
        }),
        start_date: DateColumn({
            label: 'Start Date',
            mandatory: true
        }),
        location: StringColumn({
            label: 'Work Location',
            maxLength: 100,
            mandatory: true
        }),
        employment_type: StringColumn({
            label: 'Employment Type',
            maxLength: 20,
            mandatory: true,
            choices: {
                'full_time': { label: 'Full Time', sequence: 0 },
                'part_time': { label: 'Part Time', sequence: 1 },
                'contractor': { label: 'Contractor', sequence: 2 },
                'intern': { label: 'Intern', sequence: 3 }
            },
            dropdown: 'dropdown_with_none'
        }),
        status: StringColumn({
            label: 'Onboarding Status',
            maxLength: 20,
            mandatory: true,
            choices: {
                'pending': { label: 'Pending', sequence: 0 },
                'in_progress': { label: 'In Progress', sequence: 1 },
                'devices_requested': { label: 'Devices Requested', sequence: 2 },
                'access_provisioned': { label: 'Access Provisioned', sequence: 3 },
                'policies_acknowledged': { label: 'Policies Acknowledged', sequence: 4 },
                'completed': { label: 'Completed', sequence: 5 },
                'cancelled': { label: 'Cancelled', sequence: 6 }
            },
            dropdown: 'dropdown_with_none',
            default: 'pending'
        }),
        priority: StringColumn({
            label: 'Priority',
            maxLength: 10,
            mandatory: true,
            choices: {
                'low': { label: 'Low', sequence: 0 },
                'medium': { label: 'Medium', sequence: 1 },
                'high': { label: 'High', sequence: 2 },
                'urgent': { label: 'Urgent', sequence: 3 }
            },
            dropdown: 'dropdown_with_none',
            default: 'medium'
        }),
        progress_percentage: IntegerColumn({
            label: 'Progress Percentage',
            default: '0',
            min: 0,
            max: 100
        }),
        notes: StringColumn({
            label: 'Additional Notes',
            maxLength: 1000
        }),
        hr_completed: BooleanColumn({
            label: 'HR Tasks Completed',
            default: 'false'
        }),
        it_completed: BooleanColumn({
            label: 'IT Tasks Completed', 
            default: 'false'
        }),
        manager_completed: BooleanColumn({
            label: 'Manager Tasks Completed',
            default: 'false'
        })
    },
    display: 'employee_name',
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete'],
    allow_web_service_access: true,
    audit: true,
    auto_number: {
        prefix: 'ONB',
        number: 1000,
        number_of_digits: 5
    }
})