# HTTP/1.0 Implementation - Project Overview

## Goal
Build a complete HTTP/1.0 client and server from scratch in TypeScript to deeply understand how HTTP works.

## Scope
- **Protocol Version**: HTTP/1.0 (RFC 1945)
- **Components**: Both HTTP client and server
- **Foundation**: Node.js TCP sockets (`net` module)
- **Language**: TypeScript with strict type checking

## Why HTTP/1.0?
- Simplest version of HTTP to learn fundamentals
- Text-based protocol (easy to read/debug)
- No persistent connections (simpler state management)
- Complete enough to be useful, simple enough to implement fully

## Project Approach
- **Learning-first**: Build manually to understand every piece
- **Test-driven**: Write tests to verify correctness
- **Incremental**: Start simple, add features step by step
- **Reference implementation**: Can compare with curl, browsers

## Success Criteria
- [ ] Can serve simple HTML pages
- [ ] Can handle GET/POST requests
- [ ] Client can fetch resources from real servers
- [ ] Passes test suite
- [ ] Can interoperate with standard tools (curl, browsers)

## Timeline
Work at your own pace. Focus on understanding over speed.
