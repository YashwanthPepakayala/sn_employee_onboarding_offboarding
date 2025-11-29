import '@servicenow/sdk/global'
import { Table, StringColumn, ReferenceColumn, DateColumn } from '@servicenow/sdk/core'

export const x_1595389_employee_device_request = Table({
    name: 'x_1595389_employee_device_request',
    label: 'Device Request',
    schema: {
        onboarding_request: ReferenceColumn({
            label: 'Onboarding Request',
            referenceTable: 'x_1595389_employee_onboarding_request',
            mandatory: true
        }),
        device_type: StringColumn({
            label: 'Device Type',
            maxLength: 30,
            mandatory: true,
            choices: {
                'laptop': { label: 'Laptop', sequence: 0 },
                'desktop': { label: 'Desktop', sequence: 1 },
                'monitor': { label: 'Monitor', sequence: 2 },
                'mobile_phone': { label: 'Mobile Phone', sequence: 3 },
                'tablet': { label: 'Tablet', sequence: 4 },
                'keyboard': { label: 'Keyboard', sequence: 5 },
                'mouse': { label: 'Mouse', sequence: 6 },
                'headset': { label: 'Headset', sequence: 7 },
                'docking_station': { label: 'Docking Station', sequence: 8 },
                'webcam': { label: 'Webcam', sequence: 9 }
            },
            dropdown: 'dropdown_with_none'
        }),
        device_model: StringColumn({
            label: 'Device Model/Specification',
            maxLength: 100
        }),
        quantity: StringColumn({
            label: 'Quantity',
            maxLength: 2,
            default: '1'
        }),
        justification: StringColumn({
            label: 'Business Justification',
            maxLength: 500
        }),
        status: StringColumn({
            label: 'Request Status',
            maxLength: 20,
            mandatory: true,
            choices: {
                'pending': { label: 'Pending Approval', sequence: 0 },
                'approved': { label: 'Approved', sequence: 1 },
                'ordered': { label: 'Ordered', sequence: 2 },
                'delivered': { label: 'Delivered', sequence: 3 },
                'assigned': { label: 'Assigned to Employee', sequence: 4 },
                'rejected': { label: 'Rejected', sequence: 5 }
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
        assigned_asset_tag: StringColumn({
            label: 'Assigned Asset Tag',
            maxLength: 50
        }),
        delivery_date: DateColumn({
            label: 'Expected Delivery Date'
        }),
        notes: StringColumn({
            label: 'Notes',
            maxLength: 500
        })
    },
    display: 'device_type',
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete'],
    allow_web_service_access: true,
    audit: true
})