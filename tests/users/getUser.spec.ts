import { test } from '@playwright/test';
import { UsersApi } from '../../framework/api/usersApi';
import { ResponseValidator } from '../../framework/validators/responseValidator';

test('Get User Details', async () => {

    const api = new UsersApi();

    const response = await api.getUser(2);

    const body = await response.json();

    ResponseValidator.validateStatus(
        response.status(),
        200
    );

    ResponseValidator.validateValue(
        body.data.id,
        2
    );
});