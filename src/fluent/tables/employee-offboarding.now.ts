import '@servicenow/sdk/global'
import { Table, StringColumn, DateColumn, ReferenceColumn, BooleanColumn, IntegerColumn } from '@servicenow/sdk/core'

export const x_1595389_employee_offboarding_request = Table({
    name: 'x_1595389_employee_offboarding_request',
    label: 'Employee Offboarding Request',
    schema: {
        employee: ReferenceColumn({
            label: 'Employee',
            referenceTable: 'sys_user',
            mandatory: true
        }),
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
        department: StringColumn({
            label: 'Department',
            maxLength: 50,
            mandatory: true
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
        last_working_day: DateColumn({
            label: 'Last Working Day',
            mandatory: true
        }),
        termination_reason: StringColumn({
            label: 'Termination Reason',
            maxLength: 30,
            mandatory: true,
            choices: {
                'resignation': { label: 'Resignation', sequence: 0 },
                'retirement': { label: 'Retirement', sequence: 1 },
                'end_of_contract': { label: 'End of Contract', sequence: 2 },
                'termination': { label: 'Termination', sequence: 3 },
                'layoff': { label: 'Layoff', sequence: 4 },
                'other': { label: 'Other', sequence: 5 }
            },
            dropdown: 'dropdown_with_none'
        }),
        status: StringColumn({
            label: 'Offboarding Status',
            maxLength: 20,
            mandatory: true,
            choices: {
                'pending': { label: 'Pending', sequence: 0 },
                'in_progress': { label: 'In Progress', sequence: 1 },
                'assets_collected': { label: 'Assets Collected', sequence: 2 },
                'access_revoked': { label: 'Access Revoked', sequence: 3 },
                'documentation_complete': { label: 'Documentation Complete', sequence: 4 },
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
        exit_interview_completed: BooleanColumn({
            label: 'Exit Interview Completed',
            default: 'false'
        }),
        knowledge_transfer_completed: BooleanColumn({
            label: 'Knowledge Transfer Completed',
            default: 'false'
        }),
        final_payroll_processed: BooleanColumn({
            label: 'Final Payroll Processed',
            default: 'false'
        }),
        benefits_terminated: BooleanColumn({
            label: 'Benefits Terminated',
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
        prefix: 'OFF',
        number: 1000,
        number_of_digits: 5
    }
})