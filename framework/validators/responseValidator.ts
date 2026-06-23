import { expect } from '@playwright/test';

export class ResponseValidator {

    static validateStatus(actual: number, expected: number) {
        expect(actual).toBe(expected);
    }

    static validateValue(actual: any, expected: any) {
        expect(actual).toBe(expected);
    }
}