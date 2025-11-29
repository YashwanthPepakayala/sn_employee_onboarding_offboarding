import React, { useState, useEffect } from 'react';
import EmployeeService from '../services/EmployeeService.js';
import './OffboardingWizard.css';

const OffboardingWizard = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    employee: '',
    employee_name: '',
    employee_id: '',
    department: '',
    position: '',
    manager: '',
    last_working_day: '',
    termination_reason: '',
    priority: 'medium',
    notes: ''
  });
  const [assetCollection, setAssetCollection] = useState([]);
  const [accessRevocation, setAccessRevocation] = useState([]);
  const [exitTasks, setExitTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const steps = [
    {
      id: 'employee-selection',
      title: 'Employee Selection',
      description: 'Select employee and termination details',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2"/>
          <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      id: 'asset-collection',
      title: 'Asset Collection',
      description: 'Inventory and collect company assets',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M21 16V8C20.9996 7.64927 20.9071 7.30481 20.7315 7.00116C20.556 6.69751 20.3037 6.44536 20 6.27L13 2.27C12.696 2.09446 12.3511 2.00205 12 2.00205C11.6489 2.00205 11.304 2.09446 11 2.27L4 6.27C3.69626 6.44536 3.44398 6.69751 3.26846 7.00116C3.09294 7.30481 3.00036 7.64927 3 8V16C3.00036 16.3507 3.09294 16.6952 3.26846 16.9988C3.44398 17.3025 3.69626 17.5546 4 17.73L11 21.73C11.304 21.9055 11.6489 21.9979 12 21.9979C12.3511 21.9979 12.696 21.9055 13 21.73L20 17.73C20.3037 17.5546 20.556 17.3025 20.7315 16.9988C20.9071 16.6952 20.9996 16.3507 21 16Z" stroke="currentColor" strokeWidth="2"/>
          <polyline points="3.27,6.96 12,12.01 20.73,6.96" stroke="currentColor" strokeWidth="2"/>
          <line x1="12" y1="22.08" x2="12" y2="12" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      id: 'access-revocation',
      title: 'Access Revocation',
      description: 'Remove system and facility access',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
          <circle cx="12" cy="16" r="1" stroke="currentColor" strokeWidth="2"/>
          <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11" stroke="currentColor" strokeWidth="2"/>
          <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      id: 'exit-documentation',
      title: 'Exit Documentation',
      description: 'Complete exit interview and documentation',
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
    loadEmployees();
    initializeDefaultTasks();
  }, []);

  const loadEmployees = async () => {
    try {
      setIsLoading(true);
      // Use mock data for now
      const mockEmployees = [
        { sys_id: '1', name: 'David Wilson', employee_number: 'EMP001', department: 'Sales', title: 'Sales Representative' },
        { sys_id: '2', name: 'Maria Garcia', employee_number: 'EMP002', department: 'Finance', title: 'Financial Analyst' },
        { sys_id: '3', name: 'Alex Thompson', employee_number: 'EMP003', department: 'Engineering', title: 'Senior Engineer' }
      ];
      setEmployees(mockEmployees);
    } catch (error) {
      console.error('Error loading employees:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const initializeDefaultTasks = () => {
    // Default asset collection items
    const defaultAssets = [
      { asset_type: 'laptop', description: 'Company laptop/computer', required: true },
      { asset_type: 'mobile_phone', description: 'Company mobile phone', required: false },
      { asset_type: 'access_cards', description: 'Building access cards/badges', required: true },
      { asset_type: 'parking_pass', description: 'Parking pass/permits', required: false },
      { asset_type: 'keys', description: 'Office keys and equipment keys', required: false }
    ];

    setAssetCollection(defaultAssets.map(asset => ({
      asset_type: asset.asset_type,
      description: asset.description,
      collected: false,
      condition: '',
      notes: '',
      required: asset.required
    })));

    // Default access revocation items
    const defaultAccess = [
      { access_type: 'email_account', description: 'Corporate email account', required: true },
      { access_type: 'active_directory', description: 'Active Directory/Domain access', required: true },
      { access_type: 'vpn_access', description: 'VPN access', required: true },
      { access_type: 'building_access', description: 'Physical building access', required: true },
      { access_type: 'system_access', description: 'Business system access', required: true }
    ];

    setAccessRevocation(defaultAccess.map(access => ({
      access_type: access.access_type,
      description: access.description,
      revoked: false,
      revocation_date: '',
      notes: '',
      required: access.required
    })));

    // Default exit tasks
    const defaultTasks = [
      { task: 'exit_interview', description: 'Conduct exit interview', completed: false, required: true },
      { task: 'knowledge_transfer', description: 'Complete knowledge transfer documentation', completed: false, required: true },
      { task: 'final_payroll', description: 'Process final payroll and benefits', completed: false, required: true },
      { task: 'return_documentation', description: 'Collect confidential documents and files', completed: false, required: false },
      { task: 'team_notification', description: 'Notify team and stakeholders', completed: false, required: true }
    ];

    setExitTasks(defaultTasks);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Auto-populate employee details when employee is selected
    if (field === 'employee' && value) {
      const selectedEmployee = employees.find(emp => emp.sys_id === value);
      
      if (selectedEmployee) {
        setFormData(prev => ({
          ...prev,
          employee_name: selectedEmployee.name || '',
          employee_id: selectedEmployee.employee_number || '',
          department: selectedEmployee.department || '',
          position: selectedEmployee.title || ''
        }));
      }
    }
  };

  const toggleAssetCollection = (index) => {
    setAssetCollection(prev => prev.map((item, i) => 
      i === index ? { ...item, collected: !item.collected } : item
    ));
  };

  const updateAssetCollection = (index, field, value) => {
    setAssetCollection(prev => prev.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    ));
  };

  const toggleAccessRevocation = (index) => {
    setAccessRevocation(prev => prev.map((item, i) => 
      i === index ? { 
        ...item, 
        revoked: !item.revoked,
        revocation_date: !item.revoked ? new Date().toISOString().split('T')[0] : ''
      } : item
    ));
  };

  const updateAccessRevocation = (index, field, value) => {
    setAccessRevocation(prev => prev.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    ));
  };

  const toggleExitTask = (index) => {
    setExitTasks(prev => prev.map((item, i) => 
      i === index ? { ...item, completed: !item.completed } : item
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

  const submitOffboardingRequest = async () => {
    try {
      setIsSubmitting(true);
      
      // Create the main offboarding request
      const offboardingData = {
        employeeName: formData.employee_name,
        employeeEmail: formData.employee_name.toLowerCase().replace(' ', '.') + '@company.com',
        department: formData.department,
        position: formData.position,
        endDate: formData.last_working_day,
        reason: formData.termination_reason,
        manager: formData.manager,
        priority: formData.priority,
        assetCollection: assetCollection.some(a => a.collected),
        accessRevocation: accessRevocation.some(a => a.revoked),
        comments: formData.notes
      };

      await EmployeeService.createOffboardingRequest(offboardingData);

      // Show success message and reset form
      alert('Offboarding request submitted successfully!');
      resetForm();

    } catch (error) {
      console.error('Error submitting offboarding request:', error);
      alert('Error submitting request: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setCurrentStep(0);
    setFormData({
      employee: '',
      employee_name: '',
      employee_id: '',
      department: '',
      position: '',
      manager: '',
      last_working_day: '',
      termination_reason: '',
      priority: 'medium',
      notes: ''
    });
    initializeDefaultTasks();
  };

  const renderEmployeeSelectionStep = () => (
    <div className="step-content">
      <div className="form-grid">
        <div className="form-group full-width">
          <label className="form-label">Select Employee *</label>
          <select
            className="form-input"
            value={formData.employee}
            onChange={(e) => handleInputChange('employee', e.target.value)}
            required
          >
            <option value="">Choose employee to offboard...</option>
            {employees.map(employee => (
              <option key={employee.sys_id} value={employee.sys_id}>
                {employee.name} - {employee.employee_number}
              </option>
            ))}
          </select>
        </div>

        {formData.employee && (
          <>
            <div className="form-group">
              <label className="form-label">Employee Name</label>
              <input
                type="text"
                className="form-input"
                value={formData.employee_name}
                onChange={(e) => handleInputChange('employee_name', e.target.value)}
                placeholder="Employee full name"
                readOnly
              />
            </div>

            <div className="form-group">
              <label className="form-label">Employee ID</label>
              <input
                type="text"
                className="form-input"
                value={formData.employee_id}
                onChange={(e) => handleInputChange('employee_id', e.target.value)}
                placeholder="Employee ID"
                readOnly
              />
            </div>

            <div className="form-group">
              <label className="form-label">Department</label>
              <input
                type="text"
                className="form-input"
                value={formData.department}
                onChange={(e) => handleInputChange('department', e.target.value)}
                placeholder="Department"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Position/Title</label>
              <input
                type="text"
                className="form-input"
                value={formData.position}
                onChange={(e) => handleInputChange('position', e.target.value)}
                placeholder="Job title"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Last Working Day *</label>
              <input
                type="date"
                className="form-input"
                value={formData.last_working_day}
                onChange={(e) => handleInputChange('last_working_day', e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Termination Reason *</label>
              <select
                className="form-input"
                value={formData.termination_reason}
                onChange={(e) => handleInputChange('termination_reason', e.target.value)}
                required
              >
                <option value="">Select Reason</option>
                <option value="resignation">Resignation</option>
                <option value="retirement">Retirement</option>
                <option value="end_of_contract">End of Contract</option>
                <option value="termination">Termination</option>
                <option value="layoff">Layoff</option>
                <option value="other">Other</option>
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

            <div className="form-group">
              <label className="form-label">Manager</label>
              <select
                className="form-input"
                value={formData.manager}
                onChange={(e) => handleInputChange('manager', e.target.value)}
              >
                <option value="">Select Manager</option>
                {employees.filter(emp => emp.sys_id !== formData.employee).map(manager => (
                  <option key={manager.sys_id} value={manager.sys_id}>
                    {manager.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group full-width">
              <label className="form-label">Additional Notes</label>
              <textarea
                className="form-input"
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                placeholder="Any additional information about the offboarding process"
                rows="3"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );

  const renderAssetCollectionStep = () => (
    <div className="step-content">
      <div className="step-header">
        <p className="step-description">
          Track and collect all company assets assigned to the employee. Mark items as collected when returned.
        </p>
      </div>

      <div className="asset-collection">
        {assetCollection.map((asset, index) => (
          <div key={index} className={`asset-card glass-effect ${asset.collected ? 'collected' : ''}`}>
            <div className="asset-header">
              <div className="asset-info">
                <h4>{asset.asset_type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</h4>
                {asset.required && <span className="required-badge">Required</span>}
              </div>
              <div className="asset-actions">
                <label className="checkbox-container">
                  <input
                    type="checkbox"
                    checked={asset.collected}
                    onChange={() => toggleAssetCollection(index)}
                  />
                  <span className="checkmark"></span>
                  <span className="checkbox-label">Collected</span>
                </label>
              </div>
            </div>
            
            <div className="asset-details">
              <div className="form-group">
                <label className="form-label">Description</label>
                <input
                  type="text"
                  className="form-input"
                  value={asset.description}
                  onChange={(e) => updateAssetCollection(index, 'description', e.target.value)}
                  placeholder="Asset description"
                />
              </div>

              {asset.collected && (
                <div className="form-group">
                  <label className="form-label">Condition</label>
                  <select
                    className="form-input"
                    value={asset.condition}
                    onChange={(e) => updateAssetCollection(index, 'condition', e.target.value)}
                  >
                    <option value="">Select Condition</option>
                    <option value="excellent">Excellent</option>
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                    <option value="poor">Poor</option>
                    <option value="damaged">Damaged</option>
                  </select>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="collection-summary glass-effect">
        <h4>Collection Summary</h4>
        <div className="summary-stats">
          <div className="stat">
            <span className="stat-value">
              {assetCollection.filter(a => a.collected).length}
            </span>
            <span className="stat-label">Collected</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              {assetCollection.filter(a => !a.collected && a.required).length}
            </span>
            <span className="stat-label">Required Pending</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              {assetCollection.length}
            </span>
            <span className="stat-label">Total Assets</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAccessRevocationStep = () => (
    <div className="step-content">
      <div className="step-header">
        <p className="step-description">
          Revoke all system access and permissions for the departing employee. Track completion status and dates.
        </p>
      </div>

      <div className="access-revocation">
        {accessRevocation.map((access, index) => (
          <div key={index} className={`access-card glass-effect ${access.revoked ? 'revoked' : ''}`}>
            <div className="access-header">
              <div className="access-info">
                <h4>{access.access_type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</h4>
                {access.required && <span className="required-badge">Required</span>}
              </div>
              <div className="access-actions">
                <label className="checkbox-container">
                  <input
                    type="checkbox"
                    checked={access.revoked}
                    onChange={() => toggleAccessRevocation(index)}
                  />
                  <span className="checkmark"></span>
                  <span className="checkbox-label">Revoked</span>
                </label>
              </div>
            </div>
            
            <div className="access-details">
              <div className="form-group">
                <label className="form-label">Description</label>
                <input
                  type="text"
                  className="form-input"
                  value={access.description}
                  onChange={(e) => updateAccessRevocation(index, 'description', e.target.value)}
                  placeholder="Access description"
                />
              </div>

              {access.revoked && (
                <div className="form-group">
                  <label className="form-label">Revocation Date</label>
                  <input
                    type="date"
                    className="form-input"
                    value={access.revocation_date}
                    onChange={(e) => updateAccessRevocation(index, 'revocation_date', e.target.value)}
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="revocation-summary glass-effect">
        <h4>Revocation Summary</h4>
        <div className="summary-stats">
          <div className="stat">
            <span className="stat-value">
              {accessRevocation.filter(a => a.revoked).length}
            </span>
            <span className="stat-label">Revoked</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              {accessRevocation.filter(a => !a.revoked && a.required).length}
            </span>
            <span className="stat-label">Required Pending</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              {accessRevocation.length}
            </span>
            <span className="stat-label">Total Access Items</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderExitDocumentationStep = () => (
    <div className="step-content">
      <div className="step-header">
        <p className="step-description">
          Complete all exit documentation and tasks required for the employee's departure.
        </p>
      </div>

      <div className="exit-tasks">
        {exitTasks.map((task, index) => (
          <div key={index} className={`task-card glass-effect ${task.completed ? 'completed' : ''}`}>
            <div className="task-header">
              <div className="task-info">
                <h4>{task.task.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</h4>
                {task.required && <span className="required-badge">Required</span>}
              </div>
              <label className="checkbox-container">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleExitTask(index)}
                />
                <span className="checkmark"></span>
                <span className="checkbox-label">Completed</span>
              </label>
            </div>
            
            <div className="task-details">
              <p className="task-description">{task.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="task-summary glass-effect">
        <h4>Task Summary</h4>
        <div className="summary-stats">
          <div className="stat">
            <span className="stat-value">
              {exitTasks.filter(t => t.completed).length}
            </span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              {exitTasks.filter(t => !t.completed && t.required).length}
            </span>
            <span className="stat-label">Required Pending</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              {exitTasks.length}
            </span>
            <span className="stat-label">Total Tasks</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderReviewSubmitStep = () => (
    <div className="step-content">
      <div className="review-container">
        <div className="review-section">
          <h3 className="review-title">Employee Information</h3>
          <div className="review-card glass-effect">
            <div className="review-grid">
              <div className="review-item">
                <span className="review-label">Employee:</span>
                <span className="review-value">{formData.employee_name || 'Not selected'}</span>
              </div>
              <div className="review-item">
                <span className="review-label">Last Working Day:</span>
                <span className="review-value">{formData.last_working_day || 'Not set'}</span>
              </div>
              <div className="review-item">
                <span className="review-label">Reason:</span>
                <span className="review-value">{formData.termination_reason.replace(/_/g, ' ') || 'Not specified'}</span>
              </div>
              <div className="review-item">
                <span className="review-label">Department:</span>
                <span className="review-value">{formData.department || 'Not specified'}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="submit-section glass-effect">
          <h3 className="submit-title">Submit Offboarding Request</h3>
          <p className="submit-description">
            Please review all information above. Once submitted, this will create the offboarding request 
            and track all associated asset collection, access revocation, and exit documentation tasks.
          </p>
          
          <div className="submit-actions">
            <button 
              className="submit-btn neon-btn primary"
              onClick={submitOffboardingRequest}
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
      case 0: return renderEmployeeSelectionStep();
      case 1: return renderAssetCollectionStep();
      case 2: return renderAccessRevocationStep();
      case 3: return renderExitDocumentationStep();
      case 4: return renderReviewSubmitStep();
      default: return renderEmployeeSelectionStep();
    }
  };

  return (
    <div className="offboarding-wizard">
      <div className="wizard-header">
        <h1 className="wizard-title text-gradient">Employee Offboarding Wizard</h1>
        <p className="wizard-subtitle">Streamlined employee exit process with comprehensive tracking</p>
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

export default OffboardingWizard;