const { io } = require('socket.io-client');

const SERVER_URL = 'http://localhost:3001';

console.log('Starting Oriygle Matchmaker Integration Test...');

const client1 = io(SERVER_URL, {
  transports: ['websocket'],
  autoConnect: true
});

const client2 = io(SERVER_URL, {
  transports: ['websocket'],
  autoConnect: true
});

let matchedCount = 0;
let signalCount = 0;
let messageCount = 0;

function cleanupAndExit(code = 0) {
  client1.disconnect();
  client2.disconnect();
  console.log(`Test finished with code ${code}.`);
  process.exit(code);
}

// Timeout if matching takes too long
const timeout = setTimeout(() => {
  console.error('FAIL: Test timed out after 5 seconds!');
  cleanupAndExit(1);
}, 5000);

// Client 1 Handlers
client1.on('connect', () => {
  console.log('Client 1 connected to server');
  client1.emit('join-queue', {
    mode: 'video',
    interests: ['Pakhala Love 🍲', 'Software/Tech 💻']
  });
});

client1.on('match', (data) => {
  console.log('Client 1 MATCHED:', {
    roomId: data.roomId,
    peerId: data.peerId,
    sharedInterests: data.sharedInterests,
    isOfferer: data.isOfferer
  });
  matchedCount++;
  
  if (data.isOfferer) {
    console.log('Client 1 sending WebRTC offer signal...');
    client1.emit('signal', {
      roomId: data.roomId,
      targetId: data.peerId,
      signalData: { sdp: { type: 'offer', sdp: 'v=0...' } }
    });
  }
});

client1.on('signal', (data) => {
  console.log('Client 1 received WebRTC signal from', data.senderId);
  signalCount++;
  
  if (data.signalData.sdp && data.signalData.sdp.type === 'offer') {
    console.log('Client 1 replying to WebRTC offer with answer...');
    client1.emit('signal', {
      roomId: `room-${client1.id}-${data.senderId}`, // predicted room id
      targetId: data.senderId,
      signalData: { sdp: { type: 'answer', sdp: 'v=0...' } }
    });
  } else if (data.signalData.sdp && data.signalData.sdp.type === 'answer') {
    // We are the offerer, we can send a message now
    console.log('Client 1 sending chat message...');
    client1.emit('send-message', {
      roomId: `room-${client1.id}-${data.senderId}`,
      text: 'Hello from Client 1! Jai Jagannath!'
    });
  }
});

client1.on('message', (data) => {
  console.log('Client 1 received message:', data.text);
  messageCount++;
  checkCompletion();
});

// Client 2 Handlers
client2.on('connect', () => {
  console.log('Client 2 connected to server');
  setTimeout(() => {
    client2.emit('join-queue', {
      mode: 'video',
      interests: ['Pakhala Love 🍲', 'Sambalpuri 💃']
    });
  }, 500);
});

client2.on('match', (data) => {
  console.log('Client 2 MATCHED:', {
    roomId: data.roomId,
    peerId: data.peerId,
    sharedInterests: data.sharedInterests,
    isOfferer: data.isOfferer
  });
  matchedCount++;
  
  if (data.isOfferer) {
    console.log('Client 2 sending WebRTC offer signal...');
    client2.emit('signal', {
      roomId: data.roomId,
      targetId: data.peerId,
      signalData: { sdp: { type: 'offer', sdp: 'v=0...' } }
    });
  }
});

client2.on('signal', (data) => {
  console.log('Client 2 received WebRTC signal from', data.senderId);
  signalCount++;
  
  if (data.signalData.sdp && data.signalData.sdp.type === 'offer') {
    console.log('Client 2 replying to WebRTC offer with answer...');
    client2.emit('signal', {
      roomId: `room-${client2.id}-${data.senderId}`,
      targetId: data.senderId,
      signalData: { sdp: { type: 'answer', sdp: 'v=0...' } }
    });
  } else if (data.signalData.sdp && data.signalData.sdp.type === 'answer') {
    console.log('Client 2 sending chat message...');
    client2.emit('send-message', {
      roomId: `room-${client2.id}-${data.senderId}`,
      text: 'Hello from Client 2! Namaskar!'
    });
  }
});

client2.on('message', (data) => {
  console.log('Client 2 received message:', data.text);
  messageCount++;
  checkCompletion();
});

function checkCompletion() {
  if (matchedCount === 2 && signalCount === 2 && messageCount >= 1) {
    console.log('\nSUCCESS: All matchmaker features verified successfully!');
    clearTimeout(timeout);
    cleanupAndExit(0);
  }
}
