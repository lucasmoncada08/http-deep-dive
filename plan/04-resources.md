# Learning Resources

## Essential Reading

### HTTP/1.0 Specification
- **RFC 1945**: https://tools.ietf.org/html/rfc1945
  - Section 3: Protocol Parameters
  - Section 4: HTTP Message
  - Section 5: Request
  - Section 6: Response
  - Don't try to read it all at once - reference as needed

### Beginner-Friendly HTTP Guides
- **HTTP Made Really Easy**: https://www.jmarshall.com/easy/http/
  - Excellent tutorial on HTTP basics
  - Covers request/response format clearly
  - Shows actual examples

- **MDN HTTP Guide**: https://developer.mozilla.org/en-US/docs/Web/HTTP
  - Modern reference but covers fundamentals well
  - Good for understanding headers, methods, status codes

### Node.js Documentation
- **net module**: https://nodejs.org/api/net.html
  - `net.createServer()` - Creating TCP servers
  - `net.connect()` - Creating TCP clients
  - Socket events: 'data', 'end', 'error', 'close'

- **Buffer**: https://nodejs.org/api/buffer.html
  - Working with binary data
  - Converting between strings and buffers

---

## Example HTTP Messages

### Simple GET Request
```http
GET /index.html HTTP/1.0
Host: www.example.com
User-Agent: MyClient/1.0
Accept: text/html

```
(Note the blank line at the end)

### GET Response
```http
HTTP/1.0 200 OK
Content-Type: text/html
Content-Length: 44

<html><body>Hello World!</body></html>
```

### POST Request
```http
POST /api/users HTTP/1.0
Host: api.example.com
Content-Type: application/json
Content-Length: 27

{"name":"John","age":30}
```

### POST Response
```http
HTTP/1.0 201 Created
Content-Type: application/json
Content-Length: 51

{"id":123,"name":"John","age":30,"created":true}
```

### 404 Response
```http
HTTP/1.0 404 Not Found
Content-Type: text/plain
Content-Length: 13

Not Found
```

### 500 Error Response
```http
HTTP/1.0 500 Internal Server Error
Content-Type: text/plain
Content-Length: 21

Internal Server Error
```

---

## Useful Tools

### Command Line Tools

#### curl
Test HTTP requests from terminal:
```bash
# Basic GET request with verbose output
curl -v http://localhost:3000/

# POST request with data
curl -X POST -d "hello=world" http://localhost:3000/api

# See raw HTTP request/response
curl --trace-ascii - http://localhost:3000/

# Save response to file
curl -o response.txt http://localhost:3000/

# Include response headers in output
curl -i http://localhost:3000/

# HEAD request (headers only)
curl -I http://localhost:3000/

# Custom headers
curl -H "X-Custom-Header: value" http://localhost:3000/

# POST JSON
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{"key":"value"}' \
  http://localhost:3000/api
```

#### netcat (nc)
Manually send HTTP requests:
```bash
# Connect to server
nc localhost 3000

# Then type (or paste) your HTTP request:
GET / HTTP/1.0
Host: localhost

# (Press Enter twice after the last header)
```

#### telnet
Similar to netcat:
```bash
telnet localhost 3000
# Then type your HTTP request
```

### Browser DevTools
- Network tab shows HTTP requests/responses
- Can inspect headers, body, timing
- Useful for comparing your implementation to real servers

---

## Testing Strategies

### Unit Testing
Test individual functions in isolation:
```typescript
describe('parseHttpRequest', () => {
  it('should parse a valid GET request', () => {
    const raw = 'GET /path HTTP/1.0\r\nHost: example.com\r\n\r\n';
    const result = parseHttpRequest(raw);
    expect(result.method).toBe('GET');
    expect(result.path).toBe('/path');
  });
});
```

### Integration Testing
Test components working together:
```typescript
describe('HTTP Server + Client', () => {
  it('should handle request/response cycle', async () => {
    const server = new HttpServer(3001);
    server.on('/', (req) => ({ /* response */ }));
    server.listen();

    const response = await request('GET', 'http://localhost:3001/');
    expect(response.statusCode).toBe(200);

    server.close();
  });
});
```

### Manual Testing with curl
```bash
# Test your server
npm run build
npm start  # Starts your server

# In another terminal
curl -v http://localhost:3000/
curl -X POST -d "test" http://localhost:3000/api
```

### Testing Against Real Servers
```bash
# Use your client to fetch from real servers
# This validates your client implementation
curl http://example.com  # For comparison
node dist/your-client.js http://example.com
```

---

## Debugging Tips

### 1. Log Everything Initially
```typescript
socket.on('data', (chunk) => {
  console.log('=== RAW DATA ===');
  console.log(chunk.toString());
  console.log('=== BYTES ===');
  console.log(chunk);
  console.log('===============');
});
```

### 2. Visualize CRLF
Replace `\r\n` with visible characters for debugging:
```typescript
const visible = raw.replace(/\r/g, '␍').replace(/\n/g, '␊\n');
console.log(visible);
```

### 3. Use Hex Dump
See exact bytes being sent/received:
```typescript
console.log(buffer.toString('hex'));
```

### 4. Compare with curl
Use `curl --trace-ascii -` to see exactly what a proper HTTP request looks like.

### 5. Check Line Endings
Common mistake: using `\n` instead of `\r\n`:
```typescript
// Wrong
const response = 'HTTP/1.0 200 OK\n\n';

// Correct
const response = 'HTTP/1.0 200 OK\r\n\r\n';
```

### 6. Validate Content-Length
Mismatch between Content-Length and actual body length causes problems:
```typescript
const body = '<html>...</html>';
const contentLength = Buffer.byteLength(body, 'utf8');  // Not body.length!
```

---

## Common Errors and Solutions

### "Connection Refused"
- Server not running
- Wrong port number
- Firewall blocking connection

### "Socket Hang Up"
- Connection closed unexpectedly
- Forgot to send complete response
- Forgot blank line between headers and body

### "Parse Error"
- Malformed HTTP message
- Missing `\r\n` line endings
- Invalid header format

### "Incomplete Response"
- Didn't send all data before closing
- Content-Length doesn't match body length
- Forgot to wait for complete request before responding

### Request Body Missing
- Didn't read enough data from socket
- Didn't check Content-Length header
- Closed connection too early

---

## HTTP Status Code Reference

### 2xx Success
- **200 OK**: Standard success response
- **201 Created**: Resource was created successfully
- **204 No Content**: Success but no body to return

### 3xx Redirection
- **301 Moved Permanently**: Resource moved to new URL
- **302 Found**: Temporary redirect
- **304 Not Modified**: Use cached version

### 4xx Client Errors
- **400 Bad Request**: Malformed request
- **401 Unauthorized**: Authentication required
- **403 Forbidden**: No permission
- **404 Not Found**: Resource doesn't exist
- **405 Method Not Allowed**: HTTP method not supported for this path

### 5xx Server Errors
- **500 Internal Server Error**: Generic server error
- **501 Not Implemented**: Server doesn't support this feature
- **503 Service Unavailable**: Server temporarily unavailable

---

## Common HTTP Headers

### Request Headers
```
Host: example.com                    # Target server (required in HTTP/1.1+)
User-Agent: MyClient/1.0            # Client identification
Accept: text/html,application/json  # Content types client can handle
Accept-Encoding: gzip, deflate      # Compression methods client supports
Content-Type: application/json      # Type of request body
Content-Length: 123                 # Size of request body in bytes
Connection: close                   # Connection management
```

### Response Headers
```
Content-Type: text/html             # Type of response body
Content-Length: 456                 # Size of response body in bytes
Server: MyServer/1.0                # Server identification
Date: Mon, 27 Jul 2009 12:28:53 GMT # When response was generated
Connection: close                   # Connection will close after this response
Cache-Control: no-cache             # Caching directives
```

---

## Additional Learning Resources

### Books
- "HTTP: The Definitive Guide" by David Gourley & Brian Totty
  - Comprehensive but skip to chapters on HTTP/1.0 basics

### Online Courses
- Computer Networking courses on Coursera/edX
  - Focus on application layer protocols

### Videos
- Search YouTube for "HTTP protocol explained"
- "How the Internet Works" series

### Practice Sites
- http://httpbin.org - HTTP request/response testing service
- http://example.com - Simple test site

---

## Next Steps After HTTP/1.0

Once you've mastered HTTP/1.0:

1. **HTTP/1.1** (RFC 2616)
   - Persistent connections (Connection: keep-alive)
   - Chunked transfer encoding
   - Host header requirement
   - More advanced caching

2. **HTTPS**
   - TLS/SSL encryption
   - Certificate handling
   - Node.js `tls` module

3. **HTTP/2** (RFC 7540)
   - Binary protocol
   - Multiplexing
   - Server push
   - Header compression (HPACK)

4. **HTTP/3**
   - QUIC protocol
   - UDP-based
   - Built-in encryption

5. **Web Frameworks**
   - Build Express-like framework on your HTTP server
   - Add middleware, routing, templating

---

## Questions to Ask Yourself

As you build, periodically check your understanding:

- [ ] Can I explain how TCP provides reliability?
- [ ] Do I understand why HTTP uses `\r\n` instead of `\n`?
- [ ] Can I explain when Content-Length is required?
- [ ] Do I know why HTTP/1.0 closes connections after each request?
- [ ] Can I parse an HTTP request by hand?
- [ ] Do I know the structure of an HTTP URL?
- [ ] Can I explain the difference between GET and POST?
- [ ] Do I understand what status codes mean?
- [ ] Can I debug HTTP with command-line tools?
- [ ] Do I know when to use different HTTP methods?

---

## Getting Help

When you're stuck:

1. **Check the RFCs** - They're dense but authoritative
2. **Use curl to compare** - See what "correct" looks like
3. **Log everything** - Print raw bytes to understand what's happening
4. **Test incrementally** - Don't build everything at once
5. **Ask specific questions** - "Why doesn't my parser work?" vs "Why doesn't `\r\n` split headers?"

Remember: Building HTTP from scratch is challenging but extremely educational. Take your time and understand each piece!
