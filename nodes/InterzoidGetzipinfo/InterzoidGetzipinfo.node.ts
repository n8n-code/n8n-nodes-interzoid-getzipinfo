import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { detailedZipCodeInformationDescription } from './resources/detailed-zip-code-information';

export class InterzoidGetzipinfo implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Interzoid Getzipinfo',
                name: 'N8nDevInterzoidGetzipinfo',
                icon: { light: 'file:./interzoid-getzipinfo.png', dark: 'file:./interzoid-getzipinfo.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'API returns zip code details: city, state, coordinates, area, demographics.',
                defaults: { name: 'Interzoid Getzipinfo' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevInterzoidGetzipinfoApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Detailed Zip Code Information",
					"value": "Detailed Zip Code Information",
					"description": ""
				}
			],
			"default": ""
		},
		...detailedZipCodeInformationDescription
                ],
        };
}
