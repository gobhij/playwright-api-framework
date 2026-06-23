import { ApiClient } from './apiclient';

export class UsersApi {

    private apiClient = new ApiClient();

    async getUser(id: number) {
        return await this.apiClient.get(`/api/users/${id}`);
    }

    async createUser(payload: any) {
        return await this.apiClient.post('/api/users', payload);
    }

    async updateUser(id: number, payload: any) {
        return await this.apiClient.put(`/api/users/${id}`, payload);
    }

    async deleteUser(id: number) {
        return await this.apiClient.delete(`/api/users/${id}`);
    }
}