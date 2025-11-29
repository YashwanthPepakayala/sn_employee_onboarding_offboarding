import { gs } from '@servicenow/glide';

export function onboardingProgressCalculation(current, previous) {
    // Calculate progress based on status
    const status = current.getValue('status');
    let progress = 0;
    
    switch (status) {
        case 'pending':
            progress = 0;
            break;
        case 'approved':
            progress = 25;
            break;
        case 'in_progress':
            progress = 50;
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
    gs.addInfoMessage(`Onboarding progress updated to ${progress}% for ${current.getValue('employee_name')}`);
}

export function onboardingNotification(current, previous) {
    const employeeName = current.getValue('employee_name');
    const status = current.getValue('status');
    const manager = current.getValue('manager');
    
    // Send notification based on status change
    if (status === 'approved') {
        gs.addInfoMessage(`Onboarding approved for ${employeeName}. Manager ${manager} has been notified.`);
        // Here you would typically call a notification API
    } else if (status === 'completed') {
        gs.addInfoMessage(`Onboarding completed for ${employeeName}. Welcome to the team!`);
    } else if (status === 'rejected') {
        gs.addErrorMessage(`Onboarding rejected for ${employeeName}. Manager ${manager} has been notified.`);
    }
}