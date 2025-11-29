import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { offboardingProgressCalculation, offboardingAssetTracking, offboardingAccessRevocation } from '../../server/business-rules/offboarding-automation.js'

// Business rule for automatic progress calculation on offboarding requests
BusinessRule({
    $id: Now.ID['br_offboarding_progress'],
    name: 'Offboarding Progress Calculator',
    table: 'x_1595389_employee_employee_offboarding',
    action: ['insert', 'update'],
    when: 'before',
    script: offboardingProgressCalculation,
    order: 100,
    active: true,
    description: 'Automatically calculates and updates progress based on status and tasks'
})

// Business rule for asset collection tracking
BusinessRule({
    $id: Now.ID['br_offboarding_assets'],
    name: 'Offboarding Asset Tracking',
    table: 'x_1595389_employee_employee_offboarding',
    action: ['update'],
    when: 'after',
    script: offboardingAssetTracking,
    order: 200,
    active: true,
    description: 'Manages asset collection process during offboarding'
})

// Business rule for access revocation
BusinessRule({
    $id: Now.ID['br_offboarding_access'],
    name: 'Offboarding Access Revocation',
    table: 'x_1595389_employee_employee_offboarding',
    action: ['update'],
    when: 'after',
    script: offboardingAccessRevocation,
    order: 300,
    active: true,
    description: 'Manages access revocation during offboarding'
})