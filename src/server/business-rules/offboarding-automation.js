import { gs } from '@servicenow/glide';

export function offboardingProgressCalculation(current, previous) {
    // Calculate progress based on status and requirements
    const status = current.getValue('status');
    const assetCollection = current.getValue('asset_collection_required');
    const accessRevocation = current.getValue('access_revocation_required');
    
    let progress = 0;
    
    switch (status) {
        case 'pending':
            progress = 0;
            break;
        case 'approved':
            progress = 20;
            break;
        case 'in_progress':
            // Calculate based on completed tasks
            progress = 40;
            if (assetCollection === 'true') progress += 20;
            if (accessRevocation === 'true') progress += 20;
            break;
        case 'completed':
            progress = 100;
            break;
        case 'rejected':
            progress = 0;
            break;
        default:
            progress = 0;
    }
    
    current.setValue('progress', progress);
    
    // Log the progress update
    gs.addInfoMessage(`Offboarding progress updated to ${progress}% for ${current.getValue('employee_name')}`);
}

export function offboardingAssetTracking(current, previous) {
    const employeeName = current.getValue('employee_name');
    const status = current.getValue('status');
    const endDate = current.getValue('end_date');
    
    if (status === 'approved') {
        // Create asset collection tasks
        gs.addInfoMessage(`Asset collection initiated for ${employeeName}. End date: ${endDate}`);
        
        // Here you would typically create related records for asset tracking
        // This is a placeholder for the business logic
    }
}

export function offboardingAccessRevocation(current, previous) {
    const employeeName = current.getValue('employee_name');
    const status = current.getValue('status');
    
    if (status === 'in_progress') {
        // Initiate access revocation process
        gs.addInfoMessage(`Access revocation initiated for ${employeeName}`);
        
        // Here you would typically integrate with identity management systems
        // This is a placeholder for the business logic
    }
}