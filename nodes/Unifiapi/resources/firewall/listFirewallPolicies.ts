import { INodeProperties } from "n8n-workflow";

const showOnlyForListFirewallPolicies = {
    resource: ['firewall'],
    operation: ['listFirewallPolicies'],
};

export const listFirewallPoliciesDescription: INodeProperties[] = [
    {
        displayName: 'Site ID',
        name: 'siteId',
        type: 'string',
        default: 'default',
        required: true,
        description: 'The site ID to list firewall policies from',
        displayOptions: {
            show: showOnlyForListFirewallPolicies,
        },
    },
];