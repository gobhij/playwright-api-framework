import { test, expect } from '@playwright/test';
import { UsersApi } from '../../framework/api/usersApi';

test('Delete User', async () => {

    const api = new UsersApi();

    const response = await api.deleteUser(2);

    expect(response.status()).toBe(204);
});