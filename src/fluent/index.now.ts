import '@servicenow/sdk/global'

// Import all tables
import './tables/employee-onboarding.now'
import './tables/employee-offboarding.now'
import './tables/device-request.now'
import './tables/access-request.now'
import './tables/policy-acknowledgment.now'

// Import business rules
import './business-rules/onboarding-rules.now'
import './business-rules/offboarding-rules.now'

// Import roles
import './roles/employee-roles.now'

// Import UI pages
import './ui-pages/employee-lifecycle-dashboard.now'

// Import sample data
import './records/sample-data.now'