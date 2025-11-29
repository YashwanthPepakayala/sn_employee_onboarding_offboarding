import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import employeeLifecyclePage from '../../client/index.html'

export const employee_lifecycle_dashboard = UiPage({
    $id: Now.ID['employee-lifecycle-dashboard'],
    name: 'employee_lifecycle_dashboard',
    endpoint: 'x_1595389_employee_lifecycle.do',
    description: 'Premium Employee Onboarding and Offboarding Management Dashboard with Futuristic Neon UI',
    category: 'general',
    html: employeeLifecyclePage,
    direct: true
})