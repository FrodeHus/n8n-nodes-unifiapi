import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { firewallDescription } from './resources/firewall';
import { sitesDescription } from './resources/sites';
import { networkListDescription } from './resources/networkList';

export class Unifiapi implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Unifiapi',
		name: 'unifiapi',
		icon: { light: 'file:unifiapi.svg', dark: 'file:unifiapi.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with the Unifiapi API',
		defaults: {
			name: 'Unifiapi',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'unifiApi', required: true }],
		requestDefaults: {
			baseURL: 'https://192.168.1.1/proxy/network/integration',
			skipSslCertificateValidation: true,
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Firewall',
						value: 'firewall',
					},
					{
						name: 'Site',
						value: 'sites',
					},
					{
						name: 'Network List',
						value: 'networkList',
					},
				],
				default: 'firewall',
			},
			...firewallDescription,
			...networkListDescription,
			...sitesDescription,
		],
	};
}
