import { INodeProperties } from "n8n-workflow";

const showOnlyForNetworkList = {
    resource: ['networkList'],
};

export const networkListDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many network lists',
				action: 'Get many network lists',
				routing: {
					request: {
						method: 'GET',
						url: 'https://unifi.reothor.lab/proxy/network/api/s/default/rest/firewallgroup',
					},
				},
			},
		],
		default: 'getAll',
		displayOptions: {
			show: showOnlyForNetworkList,
		},
	},
];