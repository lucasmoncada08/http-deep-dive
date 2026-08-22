import { HttpMethod, HttpRequest, HttpResponse } from "../types/http.types.js";
console.log("HTTP Deep Dive - Server is running...");

function testFunction() {
    let message: string = "Hello, World!";
    console.log("This is a test function.");

    return message;
}

const sampleRequest: HttpRequest = {
    method: 'GET',
    path: 'v1/http-test/get',
    version: 'HTTP/1.0',
    headers: new Map(),
}

const sampleRespone: HttpResponse = {
    statusCode: 200,
    statusMessage: 'Success',
    version: 'HTTP/1.0',
    headers: new Map(),
}