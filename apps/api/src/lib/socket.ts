import type { Server as HttpServer } from 'node:http';

import { Server } from 'socket.io';

export function createSocketServer(server: HttpServer) {
  const io = new Server(server, {
    cors: {
      origin: '*',
    },
  });

  io.on('connection', (socket) => {
    socket.on('presence:subscribe', (room: string) => {
      socket.join(room);
    });

    socket.on('typing:start', (conversationId: string) => {
      socket.to(conversationId).emit('typing:start', conversationId);
    });

    socket.on('typing:stop', (conversationId: string) => {
      socket.to(conversationId).emit('typing:stop', conversationId);
    });
  });

  return io;
}
