import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Sample Onboarding Requests
Record({
    $id: Now.ID['sample_onboarding_1'],
    table: 'x_1595389_employee_employee_onboarding',
    data: {
        employee_name: 'Sarah Johnson',
        employee_email: 'sarah.johnson@company.com',
        department: 'Engineering',
        position: 'Senior Software Engineer',
        start_date: '2024-02-15',
        manager: 'Michael Chen',
        priority: 'high',
        status: 'approved',
        progress: '75',
        onboarding_type: 'full',
        comments: 'New hire for the AI platform team'
    }
})

Record({
    $id: Now.ID['sample_onboarding_2'],
    table: 'x_1595389_employee_employee_onboarding',
    data: {
        employee_name: 'James Rodriguez',
        employee_email: 'james.rodriguez@company.com',
        department: 'Marketing',
        position: 'Marketing Manager',
        start_date: '2024-02-20',
        manager: 'Lisa Wang',
        priority: 'medium',
        status: 'pending',
        progress: '0',
        onboarding_type: 'standard',
        comments: 'Experienced hire from competitor'
    }
})

// Sample Offboarding Requests
Record({
    $id: Now.ID['sample_offboarding_1'],
    table: 'x_1595389_employee_employee_offboarding',
    data: {
        employee_name: 'David Wilson',
        employee_email: 'david.wilson@company.com',
        department: 'Sales',
        position: 'Sales Representative',
        end_date: '2024-02-10',
        reason: 'resignation',
        manager: 'Jennifer Lee',
        priority: 'medium',
        status: 'completed',
        progress: '100',
        asset_collection_required: true,
        access_revocation_required: true,
        comments: 'Moving to competitor - ensure thorough offboarding'
    }
})