import type { INodeProperties } from 'n8n-workflow';

export const detailedZipCodeInformationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Detailed Zip Code Information"
					]
				}
			},
			"options": [
				{
					"name": "Getzipcodeinfo",
					"value": "Getzipcodeinfo",
					"action": "Gets detailed zip code information",
					"description": "For a given zip code, detailed information is returned, including city, state, latitude, longitude, area size, and various population demographics, including income, age, and presence of farming data.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/getzipcodeinfo"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /getzipcodeinfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Detailed Zip Code Information"
					],
					"operation": [
						"Getzipcodeinfo"
					]
				}
			}
		},
		{
			"displayName": "License",
			"name": "license",
			"required": true,
			"description": "Your Interzoid license API key. Register at www.interzoid.com/register",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "license",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Detailed Zip Code Information"
					],
					"operation": [
						"Getzipcodeinfo"
					]
				}
			}
		},
		{
			"displayName": "Zip",
			"name": "zip",
			"required": true,
			"description": "Zip code to retrieve detailed information",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "zip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Detailed Zip Code Information"
					],
					"operation": [
						"Getzipcodeinfo"
					]
				}
			}
		},
];
