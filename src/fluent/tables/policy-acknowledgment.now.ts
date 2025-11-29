import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, BooleanColumn, DateColumn } from '@servicenow/sdk/core'

export const x_1595389_employee_policy_acknowledgment = Table({
    name: 'x_1595389_employee_policy_acknowledgment',
    label: 'Policy Acknowledgment',
    schema: {
        onboarding_request: ReferenceColumn({
            label: 'Onboarding Request',
            referenceTable: 'x_1595389_employee_onboarding_request',
            mandatory: true
        }),
        policy_name: StringColumn({
            label: 'Policy Name',
            maxLength: 100,
            mandatory: true,
            choices: {
                'employee_handbook': { label: 'Employee Handbook', sequence: 0 },
                'code_of_conduct': { label: 'Code of Conduct', sequence: 1 },
                'information_security': { label: 'Information Security Policy', sequence: 2 },
                'data_privacy': { label: 'Data Privacy Policy', sequence: 3 },
                'acceptable_use': { label: 'Acceptable Use Policy', sequence: 4 },
                'social_media': { label: 'Social Media Policy', sequence: 5 },
                'harassment': { label: 'Anti-Harassment Policy', sequence: 6 },
                'safety': { label: 'Health & Safety Policy', sequence: 7 },
                'remote_work': { label: 'Remote Work Policy', sequence: 8 },
                'expense': { label: 'Expense Policy', sequence: 9 }
            },
            dropdown: 'dropdown_with_none'
        }),
        policy_version: StringColumn({
            label: 'Policy Version',
            maxLength: 10,
            default: '1.0'
        }),
        description: StringColumn({
            label: 'Policy Description',
            maxLength: 500
        }),
        acknowledgment_required: BooleanColumn({
            label: 'Acknowledgment Required',
            default: 'true'
        }),
        acknowledged: BooleanColumn({
            label: 'Acknowledged',
            default: 'false'
        }),
        acknowledged_by: ReferenceColumn({
            label: 'Acknowledged By',
            referenceTable: 'sys_user'
        }),
        acknowledgment_date: DateColumn({
            label: 'Date Acknowledged'
        }),
        ip_address: StringColumn({
            label: 'IP Address',
            maxLength: 45
        }),
        digital_signature: StringColumn({
            label: 'Digital Signature',
            maxLength: 200
        }),
        status: StringColumn({
            label: 'Status',
            maxLength: 15,
            mandatory: true,
            choices: {
                'pending': { label: 'Pending', sequence: 0 },
                'acknowledged': { label: 'Acknowledged', sequence: 1 },
                'expired': { label: 'Expired', sequence: 2 },
                'waived': { label: 'Waived', sequence: 3 }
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
                'critical': { label: 'Critical', sequence: 3 }
            },
            dropdown: 'dropdown_with_none',
            default: 'medium'
        }),
        notes: StringColumn({
            label: 'Notes',
            maxLength: 500
        })
    },
    display: 'policy_name',
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete'],
    allow_web_service_access: true,
    audit: true
})