import * as net from 'net';

const client = net.connect(3000, 'localhost', () => {
    client.write('request data');
});
client.on('data', (data) => {
    console.log({data});
})