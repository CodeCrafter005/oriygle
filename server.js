const http = require('http');
const { Server } = require('socket.io');

const PORT = process.env.PORT || 3001;
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Oriygle Signaling Server Running\n');
});

const io = new Server(server, {
  cors: {
    origin: '*', // For local dev, allow any host
    methods: ['GET', 'POST']
  }
});

// Queues for matchmaking
// Struct: { socketId, socket, mode, interests }
const queues = {
  video: [],
  text: []
};

// Map to keep track of active rooms/chats: socketId -> roomId
const activeChats = new Map();
// Map of rooms: roomId -> [socketId1, socketId2]
const rooms = new Map();
// Simple database of reports (for safety/demo verification)
const reportsList = [];
// Banned sockets or IPs (simple memory storage)
const bannedIps = new Set();

// Utility function to find overlapping interests
function getInterestOverlap(interestsA = [], interestsB = []) {
  if (!interestsA.length || !interestsB.length) return [];
  return interestsA.filter(interest => interestsB.includes(interest));
}

io.on('connection', (socket) => {
  const clientIp = socket.handshake.address;
  
  if (bannedIps.has(clientIp)) {
    socket.emit('banned', { reason: 'Violations of Oriygle Community Guidelines.' });
    socket.disconnect(true);
    return;
  }

  // Broadcast updated stats to everyone
  const broadcastStats = () => {
    io.emit('stats', {
      onlineCount: io.engine.clientsCount,
      videoQueueCount: queues.video.length,
      textQueueCount: queues.text.length,
      activeRooms: rooms.size
    });
  };

  broadcastStats();

  socket.on('join-queue', ({ mode, interests }) => {
    // Clear any previous queues or active rooms
    leaveQueue(socket.id);
    handleNext(socket);

    const selectQueue = mode === 'video' ? queues.video : queues.text;
    
    // Attempt to match
    if (selectQueue.length > 0) {
      // Find the best match based on interest overlap
      let bestMatchIndex = 0;
      let maxOverlap = 0;

      for (let i = 0; i < selectQueue.length; i++) {
        const potentialPartner = selectQueue[i];
        const overlap = getInterestOverlap(interests, potentialPartner.interests).length;
        if (overlap > maxOverlap) {
          maxOverlap = overlap;
          bestMatchIndex = i;
        }
      }

      // Extract matched partner
      const partner = selectQueue.splice(bestMatchIndex, 1)[0];
      const partnerSocket = partner.socket;
      const roomId = `room-${socket.id}-${partnerSocket.id}`;

      // Set active chat mappings
      activeChats.set(socket.id, roomId);
      activeChats.set(partnerSocket.id, roomId);
      rooms.set(roomId, [socket.id, partnerSocket.id]);

      // Make both join room
      socket.join(roomId);
      partnerSocket.join(roomId);

      const sharedInterests = getInterestOverlap(interests, partner.interests);

      // Socket 1 (the one who just joined) is designated as offerer
      socket.emit('match', {
        roomId,
        peerId: partnerSocket.id,
        peerInterests: partner.interests,
        sharedInterests,
        isOfferer: true
      });

      // Socket 2 is answerer
      partnerSocket.emit('match', {
        roomId,
        peerId: socket.id,
        peerInterests: interests,
        sharedInterests,
        isOfferer: false
      });
    } else {
      // Add to queue
      selectQueue.push({
        socketId: socket.id,
        socket,
        mode,
        interests: interests || []
      });
    }

    broadcastStats();
  });

  // Relay WebRTC signaling signals
  socket.on('signal', ({ roomId, targetId, signalData }) => {
    io.to(targetId).emit('signal', {
      senderId: socket.id,
      signalData
    });
  });

  // Chat message relay
  socket.on('send-message', ({ roomId, text }) => {
    socket.to(roomId).emit('message', {
      senderId: socket.id,
      text,
      timestamp: new Date().toISOString()
    });
  });

  // Typing indicator
  socket.on('typing', ({ roomId, isTyping }) => {
    socket.to(roomId).emit('typing', {
      senderId: socket.id,
      isTyping
    });
  });

  // User skip / Next command
  socket.on('skip', () => {
    handleNext(socket);
    broadcastStats();
  });

  // User reporting / safety trigger
  socket.on('report-user', ({ roomId, targetId, reason }) => {
    reportsList.push({
      reporter: socket.id,
      reported: targetId,
      reason,
      timestamp: new Date().toISOString()
    });
    
    // Perform simulated actions (warn or temporary block)
    // If a socket gets reported 3 times, we ban their IP in this demo
    const reportsOnUser = reportsList.filter(r => r.reported === targetId).length;
    
    // Disconnect both users from the current room
    const targetSocket = io.sockets.sockets.get(targetId);
    if (targetSocket) {
      targetSocket.emit('moderation-warning', {
        message: 'You have been reported for inappropriate behavior. Please adhere to the guidelines.'
      });
      handleNext(targetSocket);
    }
    
    handleNext(socket);
    socket.emit('report-acknowledged', { message: 'Report received. User has been blocked and matches skipped.' });

    if (reportsOnUser >= 3 && targetSocket) {
      const targetIp = targetSocket.handshake.address;
      bannedIps.add(targetIp);
      targetSocket.emit('banned', { reason: 'Permanent ban for repeated guideline violations.' });
      targetSocket.disconnect(true);
    }
    
    broadcastStats();
  });

  // Disconnect handler
  socket.on('disconnect', () => {
    leaveQueue(socket.id);
    handleNext(socket);
    broadcastStats();
  });
});

// Helper: Remove socket from queues
function leaveQueue(socketId) {
  queues.video = queues.video.filter(item => item.socketId !== socketId);
  queues.text = queues.text.filter(item => item.socketId !== socketId);
}

// Helper: Disconnect from current room and notify partner
function handleNext(socket) {
  const roomId = activeChats.get(socket.id);
  if (roomId) {
    // Notify peer
    socket.to(roomId).emit('peer-disconnected');
    
    // Clean room mapping
    const roomUsers = rooms.get(roomId) || [];
    roomUsers.forEach(userId => {
      activeChats.delete(userId);
      const userSocket = io.sockets.sockets.get(userId);
      if (userSocket) {
        userSocket.leave(roomId);
      }
    });
    rooms.delete(roomId);
  }
}

server.listen(PORT, () => {
  console.log(`Oriygle Socket.IO server listening on http://localhost:${PORT}`);
});
