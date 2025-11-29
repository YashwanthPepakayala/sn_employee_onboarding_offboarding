import React, { useState, useEffect } from 'react';
import EmployeeService from '../services/EmployeeService.js';
import './OnboardingWizard.css';

const OnboardingWizard = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    employee_name: '',
    employee_id: '',
    email: '',
    phone: '',
    department: '',
    position: '',
    manager: '',
    start_date: '',
    location: '',
    employment_type: '',
    priority: 'medium',
    notes: ''
  });
  const [deviceRequests, setDeviceRequests] = useState([]);
  const [accessRequests, setAccessRequests] = useState([]);
  const [policyAcknowledgments, setPolicyAcknowledgments] = useState([]);
  const [managers, setManagers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const steps = [
    {
      id: 'employee-info',
      title: 'Employee Information',
      description: 'Basic employee details and position information',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2"/>
          <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      id: 'device-requests',
      title: 'Device Requirements',
      description: 'Request necessary hardware and equipment',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
          <line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="2"/>
          <line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      id: 'access-requests',
      title: 'Access Provisioning',
      description: 'Configure system and facility access',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
          <circle cx="12" cy="16" r="1" stroke="currentColor" strokeWidth="2"/>
          <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      id: 'policy-acknowledgment',
      title: 'Policy Acknowledgment',
      description: 'Review and acknowledge company policies',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2"/>
          <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2"/>
          <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2"/>
          <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      id: 'review-submit',
      title: 'Review & Submit',
      description: 'Review all information and submit request',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <polyline points="20,6 9,17 4,12" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    }
  ];

  useEffect(() => {
    loadManagers();
    initializePolicyDefaults();
  }, []);

  const loadManagers = async () => {
    try {
      setIsLoading(true);
      // Use mock data for now since we don't have user API set up
      const mockManagers = [
        { sys_id: '1', name: 'John Smith' },
        { sys_id: '2', name: 'Jane Doe' },
        { sys_id: '3', name: 'Michael Johnson' },
        { sys_id: '4', name: 'Sarah Williams' }
      ];
      setManagers(mockManagers);
    } catch (error) {
      console.error('Error loading managers:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const initializePolicyDefaults = () => {
    const defaultPolicies = [
      { policy_name: 'employee_handbook', required: true },
      { policy_name: 'code_of_conduct', required: true },
      { policy_name: 'information_security', required: true },
      { policy_name: 'data_privacy', required: true },
      { policy_name: 'acceptable_use', required: true }
    ];

    setPolicyAcknowledgments(defaultPolicies.map(policy => ({
      policy_name: policy.policy_name,
      acknowledgment_required: policy.required,
      acknowledged: false,
      priority: 'medium'
    })));
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addDeviceRequest = () => {
    setDeviceRequests(prev => [...prev, {
      device_type: '',
      device_model: '',
      quantity: '1',
      justification: '',
      priority: 'medium'
    }]);
  };

  const updateDeviceRequest = (index, field, value) => {
    setDeviceRequests(prev => prev.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    ));
  };

  const removeDeviceRequest = (index) => {
    setDeviceRequests(prev => prev.filter((_, i) => i !== index));
  };

  const addAccessRequest = () => {
    setAccessRequests(prev => [...prev, {
      access_type: '',
      system_name: '',
      access_level: '',
      justification: '',
      priority: 'medium'
    }]);
  };

  const updateAccessRequest = (index, field, value) => {
    setAccessRequests(prev => prev.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    ));
  };

  const removeAccessRequest = (index) => {
    setAccessRequests(prev => prev.filter((_, i) => i !== index));
  };

  const togglePolicyAcknowledgment = (index) => {
    setPolicyAcknowledgments(prev => prev.map((item, i) => 
      i === index ? { ...item, acknowledged: !item.acknowledged } : item
    ));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const submitOnboardingRequest = async () => {
    try {
      setIsSubmitting(true);
      
      // Create the main onboarding request
      const onboardingData = {
        employeeName: formData.employee_name,
        employeeEmail: formData.email,
        department: formData.department,
        position: formData.position,
        startDate: formData.start_date,
        manager: formData.manager,
        priority: formData.priority,
        comments: formData.notes
      };

      const onboardingResponse = await EmployeeService.createOnboardingRequest(onboardingData);
      console.log('Onboarding request created:', onboardingResponse);

      // Create device requests
      for (const deviceRequest of deviceRequests) {
        if (deviceRequest.device_type) {
          await EmployeeService.createDeviceRequest({
            employeeName: formData.employee_name,
            deviceType: deviceRequest.device_type,
            deviceModel: deviceRequest.device_model,
            quantity: parseInt(deviceRequest.quantity),
            priority: deviceRequest.priority,
            justification: deviceRequest.justification
          });
        }
      }

      // Create access requests
      for (const accessRequest of accessRequests) {
        if (accessRequest.access_type) {
          await EmployeeService.createAccessRequest({
            employeeName: formData.employee_name,
            accessType: accessRequest.access_type,
            systemName: accessRequest.system_name,
            accessLevel: accessRequest.access_level,
            priority: accessRequest.priority,
            justification: accessRequest.justification
          });
        }
      }

      // Create policy acknowledgments
      for (const policyAck of policyAcknowledgments) {
        if (policyAck.policy_name) {
          await EmployeeService.createPolicyAcknowledgment({
            employeeName: formData.employee_name,
            policyName: policyAck.policy_name,
            acknowledged: policyAck.acknowledged,
            acknowledgmentDate: new Date().toISOString().split('T')[0]
          });
        }
      }

      // Show success message and reset form
      alert('Onboarding request submitted successfully!');
      resetForm();

    } catch (error) {
      console.error('Error submitting onboarding request:', error);
      alert('Error submitting request: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setCurrentStep(0);
    setFormData({
      employee_name: '',
      employee_id: '',
      email: '',
      phone: '',
      department: '',
      position: '',
      manager: '',
      start_date: '',
      location: '',
      employment_type: '',
      priority: 'medium',
      notes: ''
    });
    setDeviceRequests([]);
    setAccessRequests([]);
    initializePolicyDefaults();
  };

  const renderEmployeeInfoStep = () => (
    <div className="step-content">
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">Employee Name *</label>
          <input
            type="text"
            className="form-input"
            value={formData.employee_name}
            onChange={(e) => handleInputChange('employee_name', e.target.value)}
            placeholder="Enter full name"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Employee ID *</label>
          <input
            type="text"
            className="form-input"
            value={formData.employee_id}
            onChange={(e) => handleInputChange('employee_id', e.target.value)}
            placeholder="Enter employee ID"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email Address *</label>
          <input
            type="email"
            className="form-input"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder="employee@company.com"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Phone Number</label>
          <input
            type="tel"
            className="form-input"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            placeholder="+1 (555) 123-4567"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Department *</label>
          <select
            className="form-input"
            value={formData.department}
            onChange={(e) => handleInputChange('department', e.target.value)}
            required
          >
            <option value="">Select Department</option>
            <option value="engineering">Engineering</option>
            <option value="marketing">Marketing</option>
            <option value="sales">Sales</option>
            <option value="hr">Human Resources</option>
            <option value="finance">Finance</option>
            <option value="operations">Operations</option>
            <option value="legal">Legal</option>
            <option value="it">Information Technology</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Position/Title *</label>
          <input
            type="text"
            className="form-input"
            value={formData.position}
            onChange={(e) => handleInputChange('position', e.target.value)}
            placeholder="Job title"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Manager</label>
          <select
            className="form-input"
            value={formData.manager}
            onChange={(e) => handleInputChange('manager', e.target.value)}
          >
            <option value="">Select Manager</option>
            {managers.map(manager => (
              <option key={manager.sys_id} value={manager.sys_id}>
                {manager.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Start Date *</label>
          <input
            type="date"
            className="form-input"
            value={formData.start_date}
            onChange={(e) => handleInputChange('start_date', e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Work Location *</label>
          <input
            type="text"
            className="form-input"
            value={formData.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
            placeholder="Office location or remote"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Employment Type *</label>
          <select
            className="form-input"
            value={formData.employment_type}
            onChange={(e) => handleInputChange('employment_type', e.target.value)}
            required
          >
            <option value="">Select Type</option>
            <option value="full_time">Full Time</option>
            <option value="part_time">Part Time</option>
            <option value="contractor">Contractor</option>
            <option value="intern">Intern</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Priority</label>
          <select
            className="form-input"
            value={formData.priority}
            onChange={(e) => handleInputChange('priority', e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        <div className="form-group full-width">
          <label className="form-label">Additional Notes</label>
          <textarea
            className="form-input"
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            placeholder="Any additional information or special requirements"
            rows="3"
          />
        </div>
      </div>
    </div>
  );

  const renderDeviceRequestsStep = () => (
    <div className="step-content">
      <div className="step-header">
        <p className="step-description">
          Specify all hardware and equipment needed for the new employee. Common items include laptops, monitors, and mobile devices.
        </p>
        <button className="add-btn neon-btn" onClick={addDeviceRequest}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" strokeWidth="2"/>
            <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2"/>
          </svg>
          Add Device Request
        </button>
      </div>

      <div className="device-requests">
        {deviceRequests.map((device, index) => (
          <div key={index} className="device-card glass-effect">
            <div className="device-header">
              <h4>Device Request #{index + 1}</h4>
              <button className="remove-btn" onClick={() => removeDeviceRequest(index)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2"/>
                  <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </button>
            </div>
            
            <div className="device-form">
              <div className="form-group">
                <label className="form-label">Device Type</label>
                <select
                  className="form-input"
                  value={device.device_type}
                  onChange={(e) => updateDeviceRequest(index, 'device_type', e.target.value)}
                >
                  <option value="">Select Device</option>
                  <option value="laptop">Laptop</option>
                  <option value="desktop">Desktop</option>
                  <option value="monitor">Monitor</option>
                  <option value="mobile_phone">Mobile Phone</option>
                  <option value="tablet">Tablet</option>
                  <option value="keyboard">Keyboard</option>
                  <option value="mouse">Mouse</option>
                  <option value="headset">Headset</option>
                  <option value="docking_station">Docking Station</option>
                  <option value="webcam">Webcam</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Model/Specification</label>
                <input
                  type="text"
                  className="form-input"
                  value={device.device_model}
                  onChange={(e) => updateDeviceRequest(index, 'device_model', e.target.value)}
                  placeholder="e.g., MacBook Pro M2, Dell UltraSharp 27"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Quantity</label>
                <input
                  type="number"
                  className="form-input"
                  value={device.quantity}
                  onChange={(e) => updateDeviceRequest(index, 'quantity', e.target.value)}
                  min="1"
                  max="10"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Priority</label>
                <select
                  className="form-input"
                  value={device.priority}
                  onChange={(e) => updateDeviceRequest(index, 'priority', e.target.value)}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label className="form-label">Business Justification</label>
                <textarea
                  className="form-input"
                  value={device.justification}
                  onChange={(e) => updateDeviceRequest(index, 'justification', e.target.value)}
                  placeholder="Explain why this device is needed"
                  rows="2"
                />
              </div>
            </div>
          </div>
        ))}

        {deviceRequests.length === 0 && (
          <div className="empty-state">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
              <line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
              <line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
            </svg>
            <p>No device requests added</p>
            <span>Click "Add Device Request" to specify equipment needs</span>
          </div>
        )}
      </div>
    </div>
  );

  const renderAccessRequestsStep = () => (
    <div className="step-content">
      <div className="step-header">
        <p className="step-description">
          Configure system access, applications, and facility permissions for the new employee based on their role and department.
        </p>
        <button className="add-btn neon-btn" onClick={addAccessRequest}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" strokeWidth="2"/>
            <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2"/>
          </svg>
          Add Access Request
        </button>
      </div>

      <div className="access-requests">
        {accessRequests.map((access, index) => (
          <div key={index} className="access-card glass-effect">
            <div className="access-header">
              <h4>Access Request #{index + 1}</h4>
              <button className="remove-btn" onClick={() => removeAccessRequest(index)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2"/>
                  <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </button>
            </div>
            
            <div className="access-form">
              <div className="form-group">
                <label className="form-label">Access Type</label>
                <select
                  className="form-input"
                  value={access.access_type}
                  onChange={(e) => updateAccessRequest(index, 'access_type', e.target.value)}
                >
                  <option value="">Select Access Type</option>
                  <option value="email_account">Email Account</option>
                  <option value="active_directory">Active Directory</option>
                  <option value="vpn_access">VPN Access</option>
                  <option value="building_access">Building Access Card</option>
                  <option value="parking">Parking Access</option>
                  <option value="system_access">System Access</option>
                  <option value="application_access">Application Access</option>
                  <option value="database_access">Database Access</option>
                  <option value="network_drives">Network Drives</option>
                  <option value="security_groups">Security Groups</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">System/Application Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={access.system_name}
                  onChange={(e) => updateAccessRequest(index, 'system_name', e.target.value)}
                  placeholder="e.g., Salesforce, SAP, Office 365"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Access Level</label>
                <select
                  className="form-input"
                  value={access.access_level}
                  onChange={(e) => updateAccessRequest(index, 'access_level', e.target.value)}
                >
                  <option value="">Select Level</option>
                  <option value="read_only">Read Only</option>
                  <option value="read_write">Read/Write</option>
                  <option value="admin">Administrator</option>
                  <option value="full_control">Full Control</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Priority</label>
                <select
                  className="form-input"
                  value={access.priority}
                  onChange={(e) => updateAccessRequest(index, 'priority', e.target.value)}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label className="form-label">Business Justification</label>
                <textarea
                  className="form-input"
                  value={access.justification}
                  onChange={(e) => updateAccessRequest(index, 'justification', e.target.value)}
                  placeholder="Explain why this access is required for the employee's role"
                  rows="2"
                />
              </div>
            </div>
          </div>
        ))}

        {accessRequests.length === 0 && (
          <div className="empty-state">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
              <circle cx="12" cy="16" r="1" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
              <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
            </svg>
            <p>No access requests added</p>
            <span>Click "Add Access Request" to configure system permissions</span>
          </div>
        )}
      </div>
    </div>
  );

  const renderPolicyAcknowledgmentStep = () => (
    <div className="step-content">
      <div className="step-header">
        <p className="step-description">
          The following company policies must be reviewed and acknowledged by the new employee during onboarding.
        </p>
      </div>

      <div className="policy-list">
        {policyAcknowledgments.map((policy, index) => (
          <div key={index} className={`policy-card glass-effect ${policy.acknowledged ? 'acknowledged' : ''}`}>
            <div className="policy-content">
              <div className="policy-header">
                <h4 className="policy-name">
                  {policy.policy_name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </h4>
                {policy.acknowledgment_required && (
                  <span className="required-badge">Required</span>
                )}
              </div>
              
              <p className="policy-description">
                {getPolicyDescription(policy.policy_name)}
              </p>

              <div className="policy-actions">
                <label className="checkbox-container">
                  <input
                    type="checkbox"
                    checked={policy.acknowledged}
                    onChange={() => togglePolicyAcknowledgment(index)}
                  />
                  <span className="checkmark"></span>
                  <span className="checkbox-label">
                    I have read, understood, and acknowledge this policy
                  </span>
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="policy-summary glass-effect">
        <h4>Acknowledgment Summary</h4>
        <div className="summary-stats">
          <div className="stat">
            <span className="stat-value">
              {policyAcknowledgments.filter(p => p.acknowledged).length}
            </span>
            <span className="stat-label">Acknowledged</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              {policyAcknowledgments.filter(p => !p.acknowledged && p.acknowledgment_required).length}
            </span>
            <span className="stat-label">Required Pending</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              {policyAcknowledgments.length}
            </span>
            <span className="stat-label">Total Policies</span>
          </div>
        </div>
      </div>
    </div>
  );

  const getPolicyDescription = (policyName) => {
    const descriptions = {
      employee_handbook: "Comprehensive guide covering company culture, expectations, benefits, and general workplace policies.",
      code_of_conduct: "Ethical guidelines and professional behavior standards expected from all employees.",
      information_security: "Security protocols for protecting company data, systems, and digital assets.",
      data_privacy: "Guidelines for handling personal and sensitive data in compliance with privacy regulations.",
      acceptable_use: "Proper usage policies for company technology resources, internet, and communication systems."
    };
    return descriptions[policyName] || "Important company policy requiring acknowledgment.";
  };

  const renderReviewSubmitStep = () => (
    <div className="step-content">
      <div className="review-container">
        <div className="review-section">
          <h3 className="review-title">Employee Information</h3>
          <div className="review-card glass-effect">
            <div className="review-grid">
              <div className="review-item">
                <span className="review-label">Name:</span>
                <span className="review-value">{formData.employee_name || 'Not provided'}</span>
              </div>
              <div className="review-item">
                <span className="review-label">Employee ID:</span>
                <span className="review-value">{formData.employee_id || 'Not provided'}</span>
              </div>
              <div className="review-item">
                <span className="review-label">Email:</span>
                <span className="review-value">{formData.email || 'Not provided'}</span>
              </div>
              <div className="review-item">
                <span className="review-label">Department:</span>
                <span className="review-value">{formData.department || 'Not provided'}</span>
              </div>
              <div className="review-item">
                <span className="review-label">Position:</span>
                <span className="review-value">{formData.position || 'Not provided'}</span>
              </div>
              <div className="review-item">
                <span className="review-label">Start Date:</span>
                <span className="review-value">{formData.start_date || 'Not provided'}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="review-section">
          <h3 className="review-title">Device Requests ({deviceRequests.length})</h3>
          <div className="review-card glass-effect">
            {deviceRequests.length > 0 ? (
              deviceRequests.map((device, index) => (
                <div key={index} className="review-item-list">
                  <span className="review-label">{device.device_type.replace(/_/g, ' ')}:</span>
                  <span className="review-value">
                    {device.device_model || 'Standard model'} (Qty: {device.quantity})
                  </span>
                </div>
              ))
            ) : (
              <p className="review-empty">No device requests</p>
            )}
          </div>
        </div>

        <div className="review-section">
          <h3 className="review-title">Access Requests ({accessRequests.length})</h3>
          <div className="review-card glass-effect">
            {accessRequests.length > 0 ? (
              accessRequests.map((access, index) => (
                <div key={index} className="review-item-list">
                  <span className="review-label">{access.access_type.replace(/_/g, ' ')}:</span>
                  <span className="review-value">
                    {access.system_name || 'Standard system'} ({access.access_level})
                  </span>
                </div>
              ))
            ) : (
              <p className="review-empty">No access requests</p>
            )}
          </div>
        </div>

        <div className="review-section">
          <h3 className="review-title">Policy Acknowledgments</h3>
          <div className="review-card glass-effect">
            <div className="policy-review">
              {policyAcknowledgments.map((policy, index) => (
                <div key={index} className="policy-review-item">
                  <span className="policy-review-name">
                    {policy.policy_name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </span>
                  <span className={`policy-review-status ${policy.acknowledged ? 'acknowledged' : 'pending'}`}>
                    {policy.acknowledged ? 'Acknowledged' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="submit-section glass-effect">
          <h3 className="submit-title">Submit Onboarding Request</h3>
          <p className="submit-description">
            Please review all information above. Once submitted, this will create the onboarding request 
            and all associated device, access, and policy acknowledgment records.
          </p>
          
          <div className="submit-actions">
            <button 
              className="submit-btn neon-btn primary"
              onClick={submitOnboardingRequest}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="loading-spinner-small">
                    <div className="spinner-ring"></div>
                  </div>
                  Submitting...
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <polyline points="20,6 9,17 4,12" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  Submit Request
                </>
              )}
            </button>
            
            <button className="reset-btn" onClick={resetForm} disabled={isSubmitting}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <polyline points="3 6 5 6 21 6" stroke="currentColor" strokeWidth="2"/>
                <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" stroke="currentColor" strokeWidth="2"/>
              </svg>
              Reset Form
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: return renderEmployeeInfoStep();
      case 1: return renderDeviceRequestsStep();
      case 2: return renderAccessRequestsStep();
      case 3: return renderPolicyAcknowledgmentStep();
      case 4: return renderReviewSubmitStep();
      default: return renderEmployeeInfoStep();
    }
  };

  return (
    <div className="onboarding-wizard">
      <div className="wizard-header">
        <h1 className="wizard-title text-gradient">Employee Onboarding Wizard</h1>
        <p className="wizard-subtitle">Complete employee setup with automated workflows</p>
      </div>

      {/* Step Progress Indicator */}
      <div className="step-progress glass-effect">
        {steps.map((step, index) => (
          <div 
            key={step.id} 
            className={`step-indicator ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
          >
            <div className="step-circle">
              {index < currentStep ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <polyline points="20,6 9,17 4,12" stroke="currentColor" strokeWidth="2"/>
                </svg>
              ) : (
                <div className="step-icon">{step.icon}</div>
              )}
            </div>
            <div className="step-info">
              <h4 className="step-title">{step.title}</h4>
              <p className="step-description">{step.description}</p>
            </div>
            {index < steps.length - 1 && <div className="step-connector"></div>}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="wizard-content glass-effect">
        <div className="step-header-info">
          <h2 className="current-step-title">{steps[currentStep].title}</h2>
          <div className="step-counter">
            Step {currentStep + 1} of {steps.length}
          </div>
        </div>

        {renderStepContent()}

        {/* Navigation Buttons */}
        {currentStep < steps.length - 1 && (
          <div className="wizard-navigation">
            <button 
              className="nav-btn secondary" 
              onClick={prevStep}
              disabled={currentStep === 0}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <polyline points="15,18 9,12 15,6" stroke="currentColor" strokeWidth="2"/>
              </svg>
              Previous
            </button>
            
            <button 
              className="nav-btn primary" 
              onClick={nextStep}
            >
              Next
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <polyline points="9,18 15,12 9,6" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OnboardingWizard;