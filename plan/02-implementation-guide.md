# Implementation Guide

## Architecture Overview

```
┌─────────────────────────────────────────┐
│           Your Application              │
└─────────────────────────────────────────┘
              │           │
      ┌───────┘           └───────┐
      ▼                           ▼
┌──────────┐              ┌──────────┐
│  Server  │              │  Client  │
└──────────┘              └──────────┘
      │                           │
      ▼                           ▼
┌──────────┐              ┌──────────┐
│ Request  │              │ Response │
│ Parser   │              │ Parser   │
└──────────┘              └──────────┘
      │                           │
      └───────┐           ┌───────┘
              ▼           ▼
        ┌─────────────────┐
        │  Core Types     │
        └─────────────────┘
```

---

## Step-by-Step Implementation

### Step 1: Core Types
**File**: `src/app/types/http.ts`

Define TypeScript interfaces for:
- `HttpMethod`: Union type or enum (GET, POST, etc.)
- `HttpHeaders`: Map<string, string> or Record<string, string>
- `HttpRequest`: { method, path, version, headers, body }
- `HttpResponse`: { version, statusCode, statusMessage, headers, body }
- `HttpStatusCode`: Common status codes

**Example structure**:
```typescript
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
```

**Test ideas**:
- Type checking (TypeScript will help here)
- Create sample request/response objects

---

### Step 2: Request Parser
**File**: `src/app/parser/request-parser.ts`

Build a function that parses raw HTTP request strings into `HttpRequest` objects.

**Key tasks**:
1. Parse request line: `"GET /path HTTP/1.0"`
   - Extract method, path, version
   - Handle invalid formats
2. Parse headers: `"Header-Name: value"`
   - Split on first `:`
   - Trim whitespace
   - Store in Map (case-insensitive keys)
3. Handle body:
   - Check for `Content-Length` header
   - Extract body if present
4. Error handling:
   - Malformed request line
   - Missing required parts
   - Invalid HTTP version

**Function signature**:
```typescript
export function parseHttpRequest(raw: string): HttpRequest {
  // Implementation
}
```

**Test cases**:
- Valid GET request
- Valid POST request with body
- Request with multiple headers
- Malformed requests (should throw or return error)
- Edge cases: empty headers, no body, long paths

---

### Step 3: Response Formatter
**File**: `src/app/server/response-formatter.ts`

Build a function that converts `HttpResponse` objects into raw HTTP strings.

**Key tasks**:
1. Format status line: `"HTTP/1.0 200 OK"`
2. Format headers: `"Header-Name: value\r\n"` for each header
3. Add blank line: `"\r\n"`
4. Add body if present
5. Ensure all line endings are `\r\n`

**Function signature**:
```typescript
export function formatHttpResponse(response: HttpResponse): string {
  // Implementation
}
```

**Test cases**:
- Response with no body
- Response with body
- Response with multiple headers
- Verify CRLF line endings
- Verify blank line between headers and body

---

### Step 4: HTTP Server
**File**: `src/app/server/http-server.ts`

Build a server that:
1. Listens on a TCP port
2. Accepts incoming connections
3. Reads data from socket
4. Parses HTTP request
5. Calls request handler
6. Sends HTTP response
7. Closes connection

**Class structure**:
```typescript
export class HttpServer {
  private server: net.Server;
  private handlers: Map<string, RequestHandler>;

  constructor(private port: number) {
    this.server = net.createServer(this.handleConnection.bind(this));
  }

  private handleConnection(socket: net.Socket): void {
    // Accumulate data
    // Parse request
    // Call handler
    // Send response
    // Close connection
  }

  public on(path: string, handler: RequestHandler): void {
    // Register route handler
  }

  public listen(): void {
    this.server.listen(this.port);
  }
}
```

**Key considerations**:
- Buffer incoming data until you have complete request
- Handle errors gracefully (send 500 response)
- Handle unknown routes (send 404 response)
- Handle malformed requests (send 400 response)
- Always send `Content-Length` header

**Testing**:
- Start server
- Use `curl` to send requests
- Verify responses
- Test error cases

---

### Step 5: Response Parser
**File**: `src/app/parser/response-parser.ts`

Similar to request parser, but for responses.

**Key tasks**:
1. Parse status line: `"HTTP/1.0 200 OK"`
   - Extract version, status code, status message
2. Parse headers
3. Parse body (based on Content-Length)
4. Error handling

**Function signature**:
```typescript
export function parseHttpResponse(raw: string): HttpResponse {
  // Implementation
}
```

---

### Step 6: Request Formatter
**File**: `src/app/client/request-formatter.ts`

Convert `HttpRequest` objects into raw HTTP strings.

**Similar to response formatter but for requests.**

---

### Step 7: HTTP Client
**File**: `src/app/client/http-client.ts`

Build a client that:
1. Connects to server via TCP
2. Sends HTTP request
3. Receives response
4. Parses response
5. Returns response object

**Function structure**:
```typescript
export async function request(
  method: HttpMethod,
  url: string,
  options?: RequestOptions
): Promise<HttpResponse> {
  // Parse URL to get host, port, path
  // Connect to server
  // Send formatted request
  // Wait for response
  // Parse response
  // Return response object
}
```

**URL Parsing**:
```
http://example.com:8080/path/to/resource
  |        |         |          |
scheme   host      port       path
```

**Testing**:
- Make requests to real servers (http://example.com)
- Make requests to your own server
- Test different methods (GET, POST)
- Handle connection errors

---

### Step 8: Router
**File**: `src/app/server/router.ts`

Add more sophisticated routing:
- Match exact paths: `/users`
- Match patterns: `/users/:id`
- Handle different methods on same path
- Middleware support (optional)

**Example**:
```typescript
export class Router {
  get(path: string, handler: RequestHandler): void {}
  post(path: string, handler: RequestHandler): void {}
  // etc.
}
```

---

### Step 9: Utilities
**File**: `src/app/utils/buffer-utils.ts`

Helper functions:
- Finding CRLF in buffers
- Extracting lines
- Converting between strings and buffers
- URL parsing

---

### Step 10: Integration & Examples
**File**: `src/app/index.ts`

Create example usage:
```typescript
import { HttpServer } from './server/http-server.js';

const server = new HttpServer(3000);

server.on('/', (req) => ({
  version: 'HTTP/1.0',
  statusCode: 200,
  statusMessage: 'OK',
  headers: new Map([['Content-Type', 'text/html']]),
  body: '<html><body>Hello World!</body></html>'
}));

server.listen();
console.log('Server running on http://localhost:3000');
```

---

## Development Tips

### 1. Start Small
Begin with the simplest possible implementation:
- Only support GET
- Only support one route
- No error handling at first
- Get it working, then improve

### 2. Use `curl` for Testing
```bash
# Send GET request
curl -v http://localhost:3000/

# Send POST request
curl -v -X POST -d "test data" http://localhost:3000/api

# See raw HTTP
curl --trace-ascii - http://localhost:3000/
```

### 3. Debugging TCP
Log everything at first:
```typescript
socket.on('data', (chunk) => {
  console.log('Received:', chunk.toString());
  console.log('Raw bytes:', chunk);
});
```

### 4. Test with Real Servers
Test your client against real servers:
```typescript
// Your HTTP client
const response = await request('GET', 'http://example.com/');
console.log(response);
```

### 5. Handle Errors Gracefully
Network code can fail in many ways:
- Connection refused
- Timeout
- Malformed data
- Unexpected disconnection

Always wrap in try/catch and return proper error responses.

---

## Common Pitfalls

1. **Forgetting CRLF**: Use `\r\n`, not just `\n`
2. **Partial data**: TCP streams arrive in chunks
3. **Content-Length**: Must match actual body length
4. **Case sensitivity**: Headers are case-insensitive
5. **Buffer encoding**: Default to UTF-8 for text
6. **Connection closure**: HTTP/1.0 closes after each request

---

## Testing Strategy

1. **Unit tests**: Test parsers and formatters in isolation
2. **Integration tests**: Test server + client together
3. **Manual tests**: Use curl and browsers
4. **Real-world tests**: Connect to real HTTP/1.0 servers
5. **Error tests**: Test malformed requests, network errors

---

## Next Steps After Basic Implementation

Once you have basic GET/POST working:
1. Add more HTTP methods (PUT, DELETE, HEAD)
2. Add better routing (path parameters)
3. Add request/response middleware
4. Add better error handling
5. Add logging
6. Add support for different content types
7. Add basic authentication
8. Performance testing

Remember: HTTP/1.1 would be the next step, but master 1.0 first!
