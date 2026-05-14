public with sharing class OrientationStatusController {

    @AuraEnabled(cacheable=true)
    public static Integer getAttendedCount(Id contactId, String campaignRecordTypeName) {
        List<AggregateResult> results = [
            SELECT COUNT(Id) attendedCount
            FROM CampaignMember
            WHERE ContactId = :contactId
              AND Status = 'Attended'
              AND Campaign.RecordType.Name = :campaignRecordTypeName
        ];

        return results.isEmpty() ? 0 : (Integer) results[0].get('attendedCount');
    }
}
