async function getJLiveEvent({ jlive_id, organization_id = 121, lang = 'en' }) {
    try {
        const baseUrl = process.env.JLIVE_URL;
        const url = `${baseUrl}/api/external/automation/v1/organizations/${organization_id}/events?search=${jlive_id}`;
        const response = await fetch(url, {
            headers: {
                'Authorization': `token ${process.env.JLIVE_TOKEN}`,
                'Accept-Language': lang,
                'Content-Type': 'application/json'
            }
        });
        const data = await response.json();
        
        // Get the first result
        const firstResult = data?.results?.[0];
        
        if (!firstResult) {
            return null;
        }
        
        // Validate that the result matches our search criteria
        const resultId = firstResult.id?.toString();
        const resultOrgId = firstResult.organization_id || firstResult.organization?.id;
        
        if (resultId && resultId !== jlive_id.toString()) {
            return null;
        }
        
        if (resultOrgId && resultOrgId.toString() !== organization_id.toString()) {
            return null;
        }
        
        return firstResult;
    } catch (error) {
        return null;
    }
}

module.exports = getJLiveEvent;