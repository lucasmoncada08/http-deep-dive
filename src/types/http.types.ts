export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD';

export interface HttpRequest {
    method: HttpMethod;
    path: string;
    version: string;
    headers: Map<string, string>;
    body?: string;
}

export interface HttpResponse {
    version: string;
    statusCode: number;
    statusMessage: string;
    headers: Map<string, string>;
    body?: string;
}

