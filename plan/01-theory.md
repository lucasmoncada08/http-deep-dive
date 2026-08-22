# Foundational Theory

## 1. TCP/IP Fundamentals

### What is TCP?
TCP (Transmission Control Protocol) provides:
- **Reliable delivery**: Packets arrive or you get an error
- **Ordered delivery**: Bytes arrive in the order sent
- **Connection-oriented**: Establish connection before data transfer
- **Stream-based**: Continuous flow of bytes (not message-based)

### TCP Connection Lifecycle
```
Client                          Server
  |                               |
  |------ SYN ------------------>|  (Client initiates)
  |<----- SYN-ACK --------------|  (Server accepts)
  |------ ACK ------------------>|  (Connection established)
  |                               |
  |<==== Data Exchange =========>|
  |                               |
  |------ FIN ------------------>|  (Close connection)
  |<----- ACK -------------------|
```

### Node.js `net` Module Basics
```typescript
import * as net from 'net';

// Server
const server = net.createServer((socket) => {
  socket.on('data', (data) => {
    // Handle incoming data
  });
  socket.write('response data');
});
server.listen(3000);

// Client
const client = net.connect(3000, 'localhost', () => {
  client.write('request data');
});
client.on('data', (data) => {
  // Handle response
});
```

### Key Concepts
- **Socket**: Endpoint for network communication
- **Buffer**: Raw binary data in Node.js
- **Stream**: Data that arrives in chunks over time

---

## 2. HTTP/1.0 Protocol

### Request/Response Model
HTTP is a simple request/response protocol:
1. Client sends a request
2. Server sends a response
3. Connection closes (in HTTP/1.0)

### HTTP Request Format
```
<method> <path> HTTP/1.0\r\n
<header-name>: <header-value>\r\n
<header-name>: <header-value>\r\n
\r\n
<optional-body>
```

**Example**:
```http
GET /index.html HTTP/1.0\r\n
Host: www.example.com\r\n
User-Agent: MyHTTPClient/1.0\r\n
\r\n
```

**POST Example**:
```http
POST /api/users HTTP/1.0\r\n
Host: api.example.com\r\n
Content-Type: application/json\r\n
Content-Length: 27\r\n
\r\n
{"name":"John","age":30}
```

### HTTP Response Format
```
HTTP/1.0 <status-code> <status-message>\r\n
<header-name>: <header-value>\r\n
<header-name>: <header-value>\r\n
\r\n
<optional-body>
```

**Example**:
```http
HTTP/1.0 200 OK\r\n
Content-Type: text/html\r\n
Content-Length: 43\r\n
\r\n
<html><body>Hello World</body></html>
```

### Important Notes
- `\r\n` (CRLF) is used for line endings (not just `\n`)
- Blank line (`\r\n\r\n`) separates headers from body
- Headers are case-insensitive (but typically Title-Case)
- Body length determined by `Content-Length` header

### Common HTTP Methods
- **GET**: Retrieve a resource
- **POST**: Submit data to be processed
- **PUT**: Update/replace a resource
- **DELETE**: Delete a resource
- **HEAD**: Like GET but only returns headers

### Common Status Codes
- **200 OK**: Success
- **201 Created**: Resource created successfully
- **400 Bad Request**: Client error in request
- **404 Not Found**: Resource doesn't exist
- **500 Internal Server Error**: Server error

### Essential Headers
- **Host**: Target server hostname (required in HTTP/1.1+)
- **Content-Length**: Size of body in bytes
- **Content-Type**: MIME type of body (e.g., text/html, application/json)
- **User-Agent**: Client identification
- **Accept**: Content types client can handle
- **Connection**: Connection management (usually "close" in HTTP/1.0)

---

## 3. Parsing Text Protocols

### Line-Based Parsing
HTTP is a line-based protocol. Strategy:
1. Read data from socket into buffer
2. Look for `\r\n` to identify complete lines
3. Parse request/status line first
4. Parse headers line by line
5. When you hit `\r\n\r\n`, headers are done
6. Read body based on Content-Length

### Handling Streaming Data
TCP streams data in chunks. You might receive:
- Partial lines
- Multiple complete messages
- Binary body data mixed with text headers

**Solution**: Accumulate data in a buffer until you have complete messages.

### Example Parsing Logic
```typescript
let buffer = '';

socket.on('data', (chunk) => {
  buffer += chunk.toString();

  // Look for end of headers
  const headerEnd = buffer.indexOf('\r\n\r\n');
  if (headerEnd !== -1) {
    const headerSection = buffer.substring(0, headerEnd);
    const lines = headerSection.split('\r\n');

    // First line is request/status line
    const firstLine = lines[0];

    // Remaining lines are headers
    const headers = lines.slice(1);

    // Body starts after \r\n\r\n
    const body = buffer.substring(headerEnd + 4);
  }
});
```

---

## 4. Key Differences: HTTP/1.0 vs HTTP/1.1+

| Feature | HTTP/1.0 | HTTP/1.1 |
|---------|----------|----------|
| Connections | Close after each request | Persistent (keep-alive) |
| Host header | Optional | Required |
| Chunked encoding | No | Yes |
| Caching | Basic | Advanced |

For this project, we're building HTTP/1.0, which is simpler!

---

## Study Checklist
- [X] Understand TCP connection lifecycle
- [X] Know Node.js net module basics
- [X] Can explain HTTP request format
- [X] Can explain HTTP response format
- [X] Understand CRLF line endings
- [X] Know how Content-Length works
- [X] Understand why buffering is needed
- [X] Familiar with common status codes
- [X] Know common HTTP headers

---

## Recommended Reading
1. RFC 1945 Sections 3-6 (HTTP/1.0 spec)
2. Node.js `net` module documentation
3. HTTP Made Really Easy: https://www.jmarshall.com/easy/http/
