import { test } from '@playwright/test';

const userIds = [1, 2, 3];

userIds.forEach(id => {

    test(`Validate User ${id}`, async ({ request }) => {

        const response = await request.get(
            `https://reqres.in/api/users/${id}`
        );

        const body = await response.json();

        console.log(body);
    });
});