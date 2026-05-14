import { LightningElement, api, wire, track } from 'lwc';
import getAttendedCount from '@salesforce/apex/OrientationStatusController.getAttendedCount';

// ⬇ Change this to your Campaign Record Type name
const CAMPAIGN_RECORD_TYPE = 'Orientation';

export default class OrientationStatusBadge extends LightningElement {
    @api recordId; // Auto-populated from the Contact record page
    @track attendedCount = 0;
    @track isLoading = true;

    @wire(getAttendedCount, {
        contactId: '$recordId',
        campaignRecordTypeName: CAMPAIGN_RECORD_TYPE
    })
    wiredCount({ error, data }) {
        if (data !== undefined) {
            this.attendedCount = data;
            this.isLoading = false;
        } else if (error) {
            console.error('Error fetching orientation attended count:', error);
            this.isLoading = false;
        }
    }

    get statusLabel() {
        if (this.attendedCount >= 3) return '🟢 Orientation Complete';
        if (this.attendedCount === 2) return '🟡 In Progress';
        return '🔴 Not Started';
    }

    get badgeClass() {
        if (this.attendedCount >= 3) return 'badge badge-green';
        if (this.attendedCount === 2) return 'badge badge-yellow';
        return 'badge badge-red';
    }
}