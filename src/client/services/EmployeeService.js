class EmployeeService {
    constructor() {
        this.baseUrl = '/api/now/table';
        this.scope = 'x_1595389_employee';
    }

    // Generic API method
    async apiCall(endpoint, method = 'GET', data = null) {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
                'X-UserToken': window.g_ck || ''
            }
        };

        if (data) {
            options.body = JSON.stringify(data);
        }

        try {
            const response = await fetch(endpoint, options);
            const result = await response.json();
            return result;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // Dashboard Statistics
    async getDashboardStats() {
        const stats = {
            totalOnboarding: await this.getRecordCount(`${this.scope}_employee_onboarding`),
            totalOffboarding: await this.getRecordCount(`${this.scope}_employee_offboarding`),
            pendingRequests: await this.getRecordCount(`${this.scope}_employee_onboarding`, 'status=pending'),
            completedToday: await this.getRecordCount(`${this.scope}_employee_onboarding`, 'sys_created_onONToday@javascript:gs.beginningOfToday()@javascript:gs.endOfToday()')
        };
        return stats;
    }

    async getRecordCount(table, query = '') {
        try {
            const endpoint = `${this.baseUrl}/${table}?sysparm_query=${query}&sysparm_limit=1`;
            const response = await this.apiCall(endpoint);
            return parseInt(response.result?.length || 0);
        } catch {
            return 0; // Return 0 if error occurs
        }
    }

    // Recent Activity
    async getRecentActivity() {
        const activities = [];
        
        try {
            // Get recent onboarding requests
            const onboarding = await this.apiCall(
                `${this.baseUrl}/${this.scope}_employee_onboarding?sysparm_limit=10&sysparm_query=ORDERBYDESCsys_updated_on`
            );
            
            onboarding.result?.forEach(record => {
                activities.push({
                    id: record.sys_id,
                    type: 'onboarding',
                    employee: record.employee_name,
                    action: `Onboarding request ${record.status}`,
                    time: this.formatTimeAgo(record.sys_updated_on),
                    status: record.status
                });
            });

            // Get recent offboarding requests  
            const offboarding = await this.apiCall(
                `${this.baseUrl}/${this.scope}_employee_offboarding?sysparm_limit=10&sysparm_query=ORDERBYDESCsys_updated_on`
            );
            
            offboarding.result?.forEach(record => {
                activities.push({
                    id: record.sys_id,
                    type: 'offboarding', 
                    employee: record.employee_name,
                    action: `Offboarding request ${record.status}`,
                    time: this.formatTimeAgo(record.sys_updated_on),
                    status: record.status
                });
            });

            // Sort by most recent
            return activities.sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 10);
            
        } catch (error) {
            console.error('Error fetching recent activity:', error);
            return [];
        }
    }

    // Onboarding Methods
    async createOnboardingRequest(data) {
        const endpoint = `${this.baseUrl}/${this.scope}_employee_onboarding`;
        return await this.apiCall(endpoint, 'POST', {
            employee_name: data.employeeName,
            employee_email: data.employeeEmail,
            department: data.department,
            position: data.position,
            start_date: data.startDate,
            manager: data.manager,
            priority: data.priority || 'medium',
            status: 'pending',
            progress: 0,
            onboarding_type: data.onboardingType || 'full',
            comments: data.comments || ''
        });
    }

    async getOnboardingRequests() {
        const endpoint = `${this.baseUrl}/${this.scope}_employee_onboarding?sysparm_query=ORDERBYDESCsys_created_on`;
        const response = await this.apiCall(endpoint);
        return response.result || [];
    }

    // Offboarding Methods
    async createOffboardingRequest(data) {
        const endpoint = `${this.baseUrl}/${this.scope}_employee_offboarding`;
        return await this.apiCall(endpoint, 'POST', {
            employee_name: data.employeeName,
            employee_email: data.employeeEmail,
            department: data.department,
            position: data.position,
            end_date: data.endDate,
            reason: data.reason,
            manager: data.manager,
            priority: data.priority || 'medium',
            status: 'pending',
            progress: 0,
            asset_collection_required: data.assetCollection || false,
            access_revocation_required: data.accessRevocation || false,
            comments: data.comments || ''
        });
    }

    async getOffboardingRequests() {
        const endpoint = `${this.baseUrl}/${this.scope}_employee_offboarding?sysparm_query=ORDERBYDESCsys_created_on`;
        const response = await this.apiCall(endpoint);
        return response.result || [];
    }

    // Device Request Methods
    async createDeviceRequest(data) {
        const endpoint = `${this.baseUrl}/${this.scope}_device_request`;
        return await this.apiCall(endpoint, 'POST', {
            employee_name: data.employeeName,
            device_type: data.deviceType,
            device_model: data.deviceModel || '',
            quantity: data.quantity || 1,
            priority: data.priority || 'medium',
            justification: data.justification || '',
            status: 'pending',
            onboarding_request: data.onboardingRequestId || ''
        });
    }

    async getDeviceRequests() {
        const endpoint = `${this.baseUrl}/${this.scope}_device_request?sysparm_query=ORDERBYDESCsys_created_on`;
        const response = await this.apiCall(endpoint);
        return response.result || [];
    }

    // Access Request Methods
    async createAccessRequest(data) {
        const endpoint = `${this.baseUrl}/${this.scope}_access_request`;
        return await this.apiCall(endpoint, 'POST', {
            employee_name: data.employeeName,
            access_type: data.accessType,
            system_name: data.systemName || '',
            access_level: data.accessLevel || 'read',
            priority: data.priority || 'medium',
            justification: data.justification || '',
            status: 'pending',
            onboarding_request: data.onboardingRequestId || ''
        });
    }

    async getAccessRequests() {
        const endpoint = `${this.baseUrl}/${this.scope}_access_request?sysparm_query=ORDERBYDESCsys_created_on`;
        const response = await this.apiCall(endpoint);
        return response.result || [];
    }

    // Policy Acknowledgment Methods
    async createPolicyAcknowledgment(data) {
        const endpoint = `${this.baseUrl}/${this.scope}_policy_acknowledgment`;
        return await this.apiCall(endpoint, 'POST', {
            employee_name: data.employeeName,
            policy_name: data.policyName,
            policy_version: data.policyVersion || '1.0',
            acknowledged: data.acknowledged || false,
            acknowledgment_date: data.acknowledgmentDate || new Date().toISOString().split('T')[0],
            onboarding_request: data.onboardingRequestId || ''
        });
    }

    async getPolicyAcknowledgments() {
        const endpoint = `${this.baseUrl}/${this.scope}_policy_acknowledgment?sysparm_query=ORDERBYDESCsys_created_on`;
        const response = await this.apiCall(endpoint);
        return response.result || [];
    }

    // Combined Request Management Methods
    async getAllRequests(filter = 'all') {
        const allRequests = [];
        
        try {
            // Get onboarding requests
            const onboarding = await this.getOnboardingRequests();
            onboarding.forEach(request => {
                allRequests.push({
                    ...request,
                    type: 'onboarding',
                    id: request.sys_id
                });
            });

            // Get offboarding requests
            const offboarding = await this.getOffboardingRequests();
            offboarding.forEach(request => {
                allRequests.push({
                    ...request,
                    type: 'offboarding',
                    id: request.sys_id
                });
            });

            // Get device requests
            const devices = await this.getDeviceRequests();
            devices.forEach(request => {
                allRequests.push({
                    ...request,
                    type: 'device',
                    id: request.sys_id,
                    department: 'IT', // Default for device requests
                    progress: this.calculateProgress(request.status)
                });
            });

            // Get access requests
            const access = await this.getAccessRequests();
            access.forEach(request => {
                allRequests.push({
                    ...request,
                    type: 'access',
                    id: request.sys_id,
                    department: 'Security', // Default for access requests
                    progress: this.calculateProgress(request.status)
                });
            });

            // Filter requests based on status
            let filteredRequests = allRequests;
            if (filter !== 'all') {
                filteredRequests = allRequests.filter(request => request.status === filter);
            }

            return filteredRequests;
            
        } catch (error) {
            console.error('Error fetching all requests:', error);
            return [];
        }
    }

    async updateRequestStatus(requestId, newStatus) {
        // This would need to determine the table based on request type
        // For now, we'll update onboarding requests as an example
        const endpoint = `${this.baseUrl}/${this.scope}_employee_onboarding/${requestId}`;
        return await this.apiCall(endpoint, 'PUT', {
            status: newStatus,
            progress: this.calculateProgress(newStatus)
        });
    }

    // Utility Methods
    calculateProgress(status) {
        const progressMap = {
            'pending': 0,
            'approved': 25,
            'in_progress': 50,
            'completed': 100,
            'rejected': 0
        };
        return progressMap[status] || 0;
    }

    formatTimeAgo(dateString) {
        const now = new Date();
        const date = new Date(dateString);
        const diffInSeconds = Math.floor((now - date) / 1000);
        
        if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
        return `${Math.floor(diffInSeconds / 86400)}d ago`;
    }

    // Mock data methods for development
    getMockDashboardStats() {
        return {
            totalOnboarding: 48,
            totalOffboarding: 12,
            pendingRequests: 8,
            completedToday: 3
        };
    }

    getMockRecentActivity() {
        return [
            {
                id: '1',
                type: 'onboarding',
                employee: 'Sarah Johnson',
                action: 'Onboarding request approved',
                time: '2m ago',
                status: 'approved'
            },
            {
                id: '2', 
                type: 'device',
                employee: 'Mike Chen',
                action: 'Device request submitted',
                time: '15m ago',
                status: 'pending'
            },
            {
                id: '3',
                type: 'offboarding',
                employee: 'Alex Wilson',
                action: 'Offboarding completed',
                time: '1h ago',
                status: 'completed'
            },
            {
                id: '4',
                type: 'access',
                employee: 'Emma Davis',
                action: 'Access request in progress',
                time: '2h ago',
                status: 'in_progress'
            },
            {
                id: '5',
                type: 'onboarding',
                employee: 'James Rodriguez',
                action: 'Onboarding request created',
                time: '3h ago',
                status: 'pending'
            }
        ];
    }

    getMockAllRequests() {
        return [
            {
                id: '1',
                type: 'onboarding',
                employee_name: 'Sarah Johnson',
                department: 'Engineering',
                position: 'Senior Developer',
                start_date: '2024-02-01',
                status: 'approved',
                priority: 'high',
                progress: 75
            },
            {
                id: '2',
                type: 'device',
                employee_name: 'Mike Chen',
                department: 'Marketing',
                position: 'Marketing Manager',
                start_date: '2024-02-05',
                status: 'pending',
                priority: 'medium',
                progress: 25
            },
            {
                id: '3',
                type: 'offboarding',
                employee_name: 'Alex Wilson',
                department: 'Sales',
                position: 'Sales Representative',
                end_date: '2024-01-31',
                status: 'completed',
                priority: 'low',
                progress: 100
            },
            {
                id: '4',
                type: 'access',
                employee_name: 'Emma Davis',
                department: 'HR',
                position: 'HR Specialist',
                start_date: '2024-02-10',
                status: 'in_progress',
                priority: 'high',
                progress: 60
            }
        ];
    }
}

export default new EmployeeService();