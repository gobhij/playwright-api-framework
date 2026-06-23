import { test, expect } from '@playwright/test';
import { UsersApi } from '../../framework/api/usersApi';

test('Update User', async () => {

    const api = new UsersApi();

    const payload = {
        name: "Gopi",
        job: "Senior QA"
    };

    const response = await api.updateUser(
        2,
        payload
    );

    expect(response.status()).toBe(200);
});