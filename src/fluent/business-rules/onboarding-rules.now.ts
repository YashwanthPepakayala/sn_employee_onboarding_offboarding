import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { onboardingProgressCalculation, onboardingNotification } from '../../server/business-rules/onboarding-automation.js'

// Business rule for automatic progress calculation on onboarding requests
BusinessRule({
    $id: Now.ID['br_onboarding_progress'],
    name: 'Onboarding Progress Calculator',
    table: 'x_1595389_employee_employee_onboarding',
    action: ['insert', 'update'],
    when: 'before',
    script: onboardingProgressCalculation,
    order: 100,
    active: true,
    description: 'Automatically calculates and updates progress based on status changes'
})

// Business rule for notifications on onboarding status changes
BusinessRule({
    $id: Now.ID['br_onboarding_notification'],
    name: 'Onboarding Notifications',
    table: 'x_1595389_employee_employee_onboarding',
    action: ['update'],
    when: 'after',
    script: onboardingNotification,
    order: 200,
    active: true,
    description: 'Sends notifications when onboarding status changes'
})