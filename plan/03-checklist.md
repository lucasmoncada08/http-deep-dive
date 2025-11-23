# Implementation Checklist

Track your progress as you build each component.

## Phase 1: Foundation

### Core Types (`src/app/types/http.ts`)
- [ ] Define `HttpMethod` type
- [ ] Define `HttpRequest` interface
- [ ] Define `HttpResponse` interface
- [ ] Define `HttpHeaders` type
- [ ] Define common status codes
- [ ] Add JSDoc comments for documentation
- [ ] Write basic type tests

---

## Phase 2: Parsing & Formatting

### Request Parser (`src/app/parser/request-parser.ts`)
- [ ] Parse request line (method, path, version)
- [ ] Parse headers into Map
- [ ] Handle case-insensitive headers
- [ ] Parse body based on Content-Length
- [ ] Handle requests without body
- [ ] Error handling for malformed requests
- [ ] Unit tests for valid requests
- [ ] Unit tests for edge cases
- [ ] Unit tests for error cases

### Response Formatter (`src/app/server/response-formatter.ts`)
- [ ] Format status line correctly
- [ ] Format headers with proper CRLF
- [ ] Add blank line after headers
- [ ] Include body if present
- [ ] Calculate Content-Length automatically
- [ ] Unit tests for various responses
- [ ] Verify CRLF line endings
- [ ] Test with/without body

---

## Phase 3: HTTP Server

### Basic Server (`src/app/server/http-server.ts`)
- [ ] Create TCP server using `net` module
- [ ] Listen on specified port
- [ ] Accept incoming connections
- [ ] Buffer incoming data
- [ ] Detect complete HTTP request (find `\r\n\r\n`)
- [ ] Parse incoming request
- [ ] Call request handler
- [ ] Format response
- [ ] Send response to client
- [ ] Close connection after response
- [ ] Handle socket errors
- [ ] Handle parsing errors (send 400)
- [ ] Handle handler errors (send 500)
- [ ] Log requests (optional)

### Routing (`src/app/server/router.ts`)
- [ ] Register route handlers
- [ ] Match exact paths
- [ ] Support different HTTP methods per path
- [ ] Handle 404 Not Found
- [ ] Handle 405 Method Not Allowed
- [ ] Support wildcard/catch-all routes (optional)
- [ ] Support path parameters like `/users/:id` (optional)

### Server Testing
- [ ] Start server programmatically
- [ ] Test with `curl` command
- [ ] Test with browser
- [ ] Test GET request
- [ ] Test POST request with body
- [ ] Test 404 response
- [ ] Test 500 error handling
- [ ] Test malformed request (400)
- [ ] Test multiple simultaneous requests

---

## Phase 4: HTTP Client

### Response Parser (`src/app/parser/response-parser.ts`)
- [ ] Parse status line
- [ ] Extract status code as number
- [ ] Parse response headers
- [ ] Parse response body
- [ ] Error handling
- [ ] Unit tests

### Request Formatter (`src/app/client/request-formatter.ts`)
- [ ] Format request line
- [ ] Format headers
- [ ] Include body if present
- [ ] Add Content-Length for body
- [ ] Unit tests

### Basic Client (`src/app/client/http-client.ts`)
- [ ] Parse URL into components (host, port, path)
- [ ] Connect to TCP socket
- [ ] Send formatted HTTP request
- [ ] Receive response data
- [ ] Buffer until complete response received
- [ ] Parse response
- [ ] Return response object
- [ ] Handle connection errors
- [ ] Handle timeout
- [ ] Close connection properly

### Client Testing
- [ ] Make request to your own server
- [ ] Make request to http://example.com
- [ ] Test GET request
- [ ] Test POST request
- [ ] Test different ports
- [ ] Test connection error handling
- [ ] Test response parsing

---

## Phase 5: Integration & Polish

### Example Application (`src/app/index.ts`)
- [ ] Create example server with multiple routes
- [ ] Create example client usage
- [ ] Add console logging
- [ ] Serve static HTML file
- [ ] Handle JSON request/response (optional)

### Utilities (`src/app/utils/`)
- [ ] URL parsing helper
- [ ] Buffer/string utilities
- [ ] CRLF finding utility
- [ ] Header case-insensitive lookup

### Testing Suite
- [ ] Unit tests for all parsers
- [ ] Unit tests for all formatters
- [ ] Integration test: client + server
- [ ] Integration test: client + real server
- [ ] Test all HTTP methods
- [ ] Test all status codes
- [ ] Test error scenarios
- [ ] Test edge cases (empty body, long headers, etc.)

### Documentation
- [ ] Add JSDoc comments to public APIs
- [ ] Create README with usage examples
- [ ] Document known limitations
- [ ] Add inline comments for complex logic

---

## Phase 6: Advanced Features (Optional)

### Enhanced Server
- [ ] Request middleware system
- [ ] Response middleware system
- [ ] Static file serving
- [ ] Query string parsing
- [ ] Cookie parsing (basic)
- [ ] CORS headers support
- [ ] Request logging middleware
- [ ] Compression support (gzip)

### Enhanced Client
- [ ] Follow redirects (301, 302)
- [ ] Timeout configuration
- [ ] Retry logic
- [ ] Request interceptors
- [ ] Response interceptors

### Additional HTTP Methods
- [ ] PUT support
- [ ] DELETE support
- [ ] HEAD support
- [ ] OPTIONS support (for CORS)
- [ ] PATCH support

### Better Routing
- [ ] Path parameters (`/users/:id`)
- [ ] Query parameters (`/search?q=term`)
- [ ] Route groups/prefixes
- [ ] Route middleware

---

## Testing Milestones

### Milestone 1: Basic Server
Can you run this and see "Hello World" in browser?
```bash
npm run build
npm start
# Visit http://localhost:3000
```

### Milestone 2: Multiple Routes
Can you serve different content on different paths?

### Milestone 3: POST Handling
Can you send POST request with curl and see the body?
```bash
curl -X POST -d "test" http://localhost:3000/api
```

### Milestone 4: Client Works
Can your client fetch http://example.com?

### Milestone 5: Client + Server
Can your client talk to your server?

### Milestone 6: All Tests Pass
```bash
npm test
```

---

## Validation Checklist

Before considering the project "complete":

- [ ] Server can handle GET requests
- [ ] Server can handle POST requests with body
- [ ] Server responds with correct status codes
- [ ] Server includes Content-Length header
- [ ] Client can fetch from real HTTP/1.0 servers
- [ ] Client can communicate with your server
- [ ] Request parser handles all test cases
- [ ] Response parser handles all test cases
- [ ] Error handling works (400, 404, 500)
- [ ] Tests pass
- [ ] Can view responses in browser
- [ ] Can test with curl
- [ ] Code is well-documented
- [ ] No obvious bugs or crashes

---

## Next Level Challenges

Once you've mastered HTTP/1.0:
1. Implement HTTP/1.1 (persistent connections, chunked encoding)
2. Add HTTPS support (TLS)
3. Implement HTTP/2 (binary protocol, multiplexing)
4. Build a web framework on top of your HTTP server
5. Add WebSocket support
6. Performance testing and optimization

---

## Progress Tracking

**Started**: ___________

**Milestones Reached**:
- [ ] Basic server running
- [ ] Can handle GET requests
- [ ] Can handle POST requests
- [ ] Client can fetch data
- [ ] All tests pass
- [ ] Project complete

**Completed**: ___________

**Hours spent**: ___________

**Key learnings**:
-
-
-

**Challenges faced**:
-
-
-

**What's next**:
-
-
-
