import { describe, expect, it } from 'vitest';

import { HttpRequest } from '../types/http.types.js';

describe('Parsing Request Tests', () => {
    it('sample request being parsed', () => {
        const httpRequestRaw = [
            'GET /path HTTP/1.0',
            'Host: example.com',
            'Content-Type: text/plain',
            '',
            '<optional-body>'
        ].join('\r\n');
        
        const requestHeaders = new Map<string, string>([
            ['Host', 'example.com'],
            ['Content-Type', 'text/plain'],
        ])
        const expectedRequestParsed: HttpRequest = {
            method: 'GET',
            path: '/path',
            version: 'HTTP/1.0',
            headers: requestHeaders,
        }
    })
})