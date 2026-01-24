import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class UnifiApi implements ICredentialType {
	name = 'unifiApi';

	displayName = 'Unifi API';

	// Link to your community node's README
	documentationUrl = 'https://github.com/org/-unifiapi?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
		},
		{
			displayName: 'Allow Self-Signed Certificates',
			name: 'allowSelfSignedCertificates',
			type: 'boolean',
			default: true,
			description: 'Whether to allow self-signed certificates',
		}
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'x-api-key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://192.168.1.1/proxy/network/integration',
			url: '/v1/info',
			skipSslCertificateValidation: '={{$credentials.allowSelfSignedCertificates}}',
			method: 'GET',
		},
	};
}
