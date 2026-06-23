import { request } from '@playwright/test';
import { ENV } from '../../config/env';

export class ApiClient {

    async get(endpoint: string) {

        const apiContext = await request.newContext({
            baseURL: 'https://reqres.in',
            extraHTTPHeaders: {
                'x-api-key': ENV.apiKey!
            }
        });
         const response = await apiContext.get(endpoint);
        return response;
    }

    async post(endpoint: string, payload: any) {

        const apiContext = await request.newContext({
            baseURL: 'https://reqres.in',
            extraHTTPHeaders: {
                'x-api-key': ENV.apiKey!
            }
        });

        return await apiContext.post(endpoint, {
            data: payload
        });
    }
    // private readonly defaultApiKey = ENV.apiKey ?? 'free_user_3FX3tH1YjB1yEqkIq7EZ9eqJlhZ';

    // private async createApiContext(apiKey: string = this.defaultApiKey) {
    //     return await request.newContext({
    //         baseURL: 'https://reqres.in',
    //         extraHTTPHeaders: {
    //             'x-api-key': ENV.apiKey!
    //         }
    //     });
    // }
    async put(endpoint: string, payload: any) {

        const apiContext = await request.newContext({
            baseURL: 'https://reqres.in',
            extraHTTPHeaders: {
                'x-api-key': ENV.apiKey!
            }
        });

        return await apiContext.put(endpoint, {
            data: payload
        });
    }

    async delete(endpoint: string) {

        const apiContext = await request.newContext({
            baseURL: 'https://reqres.in',
            extraHTTPHeaders: {
                'x-api-key': ENV.apiKey!
            }
        });

        return await apiContext.delete(endpoint);
    }
}