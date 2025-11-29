import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, DateColumn } from '@servicenow/sdk/core'

export const x_1595389_employee_access_request = Table({
    name: 'x_1595389_employee_access_request',
    label: 'Access Request',
    schema: {
        onboarding_request: ReferenceColumn({
            label: 'Onboarding Request',
            referenceTable: 'x_1595389_employee_onboarding_request',
            mandatory: true
        }),
        access_type: StringColumn({
            label: 'Access Type',
            maxLength: 30,
            mandatory: true,
            choices: {
                'email_account': { label: 'Email Account', sequence: 0 },
                'active_directory': { label: 'Active Directory', sequence: 1 },
                'vpn_access': { label: 'VPN Access', sequence: 2 },
                'building_access': { label: 'Building Access Card', sequence: 3 },
                'parking': { label: 'Parking Access', sequence: 4 },
                'system_access': { label: 'System Access', sequence: 5 },
                'application_access': { label: 'Application Access', sequence: 6 },
                'database_access': { label: 'Database Access', sequence: 7 },
                'network_drives': { label: 'Network Drives', sequence: 8 },
                'security_groups': { label: 'Security Groups', sequence: 9 }
            },
            dropdown: 'dropdown_with_none'
        }),
        system_name: StringColumn({
            label: 'System/Application Name',
            maxLength: 100
        }),
        access_level: StringColumn({
            label: 'Access Level',
            maxLength: 20,
            mandatory: true,
            choices: {
                'read_only': { label: 'Read Only', sequence: 0 },
                'read_write': { label: 'Read/Write', sequence: 1 },
                'admin': { label: 'Administrator', sequence: 2 },
                'full_control': { label: 'Full Control', sequence: 3 }
            },
            dropdown: 'dropdown_with_none'
        }),
        justification: StringColumn({
            label: 'Business Justification',
            maxLength: 500,
            mandatory: true
        }),
        status: StringColumn({
            label: 'Request Status',
            maxLength: 20,
            mandatory: true,
            choices: {
                'pending': { label: 'Pending Approval', sequence: 0 },
                'approved': { label: 'Approved', sequence: 1 },
                'provisioned': { label: 'Access Provisioned', sequence: 2 },
                'verified': { label: 'Access Verified', sequence: 3 },
                'rejected': { label: 'Rejected', sequence: 4 },
                'revoked': { label: 'Access Revoked', sequence: 5 }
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
        requested_by: ReferenceColumn({
            label: 'Requested By',
            referenceTable: 'sys_user'
        }),
        approved_by: ReferenceColumn({
            label: 'Approved By',
            referenceTable: 'sys_user'
        }),
        provisioned_by: ReferenceColumn({
            label: 'Provisioned By',
            referenceTable: 'sys_user'
        }),
        provisioning_date: DateColumn({
            label: 'Date Provisioned'
        }),
        expiry_date: DateColumn({
            label: 'Access Expiry Date'
        }),
        notes: StringColumn({
            label: 'Notes',
            maxLength: 500
        })
    },
    display: 'access_type',
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete'],
    allow_web_service_access: true,
    audit: true
})