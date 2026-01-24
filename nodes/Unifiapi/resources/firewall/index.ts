import { INodeProperties } from "n8n-workflow";
import { listFirewallPoliciesDescription } from "./listFirewallPolicies";

const showOnlyForFirewall = {
    resource: ['firewall'],
};

export const firewallDescription: INodeProperties[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        options: [
            {
                name: 'List Firewall Policies',
                value: 'listFirewallPolicies',
                description: 'Get all firewall rules',
                action: 'Get all firewall rules',
                routing: {
                    request: {
                        method: 'GET',
                        url: '=/v1/sites/{{ $parameter.siteId }}/firewall/policies',
                    },
                },
            },
        ],
        default: 'listFirewallPolicies',
        displayOptions: {
            show: showOnlyForFirewall,
        },
    },
    ...listFirewallPoliciesDescription
];