import * as net from 'net';

const server = net.createServer((socket) => {
    socket.on('data', (data) => {
        console.log({data});
    });
    socket.write('Response test');
})
server.listen(3000);