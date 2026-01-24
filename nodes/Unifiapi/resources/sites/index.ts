import { INodeProperties } from "n8n-workflow";

const showOnlyForSites = {
    resource: ['sites'],
};

export const sitesDescription: INodeProperties[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        options: [
            {
                name: 'List Sites',
                value: 'listSites',
                description: 'Get all sites',
                action: 'Get all sites',
                routing: {
                    request: {
                        method: 'GET',
                        url: '/v1/sites',
                    },
                },
            },
        ],
        default: 'listSites',
        displayOptions: {
            show: showOnlyForSites,
        },
    },
];