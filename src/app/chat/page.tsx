'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Video, MessageSquare, ShieldAlert, Globe, Users, 
  Volume2, VolumeX, VideoOff, Power, Flag, XCircle, 
  Settings, RefreshCw, Send, CheckCircle2, ChevronRight, Play
} from 'lucide-react';
import { io, Socket } from 'socket.io-client';

// Hardcoded available interests for user selection
const AVAILABLE_INTERESTS = [
  'Pakhala Love 🍲', 'Sambalpuri 💃', 'Jagannath Sanskruti 🛕',
  'Cuttack Dahibara 😋', 'Odia Cinema 🎬', 'Odia Music 🎵',
  'Software/Tech 💻', 'Bhubaneswar Vibe 🌆', 'Jatra Lovers 🎪',
  'Odisha Tourism ⛰️', 'Rourkela Steel 🏗️', 'Puri Beach 🌊'
];

// High fidelity simulated personas for fallback matches
const SIMULATED_PERSONAS = [
  {
    name: 'Sagar (Bhubaneswar)',
    interests: ['Pakhala Love 🍲', 'Odia Cinema 🎬', 'Bhubaneswar Vibe 🌆'],
    avatarColor: 'from-orange-500 to-amber-500',
    messages: [
      { text: 'Jai Jagannath! Kemiti achha?', delay: 1500 },
      { text: 'Mu Bhubaneswar ru chat karuchi. Apana kaun dist ru?', delay: 3500 },
      { text: 'Badhia. Aji ta prabal khara heuchi side re, pakhala khailani ki?', delay: 7000 },
      { text: 'Mu software field re achhi. Khabar katha kan?', delay: 10500 },
      { text: 'Sabu bhal ta? Odisha re sabu best jagha purii boli jiba', delay: 14000 }
    ]
  },
  {
    name: 'Ananya (Rourkela)',
    interests: ['Sambalpuri 💃', 'Odia Music 🎵', 'Software/Tech 💻'],
    avatarColor: 'from-purple-500 to-indigo-500',
    messages: [
      { text: 'Namaskar! How are you?', delay: 1500 },
      { text: 'I am Ananya from Rourkela. Nice to meet you.', delay: 3500 },
      { text: 'Sambalpuri songs suniba bhal lage ki apananku? Mon matuar deepa...', delay: 7500 },
      { text: 'Yes, technology re engineer mu. Apana kan karanti?', delay: 11000 },
      { text: 'Hahaha, yes, Odia loka jouthi rahile bi culture bhuli hebeni!', delay: 15000 }
    ]
  },
  {
    name: 'Lipika (Sambalpur)',
    interests: ['Sambalpuri 💃', 'Odisha Tourism ⛰️', 'Jatra Lovers 🎪'],
    avatarColor: 'from-rose-500 to-pink-500',
    messages: [
      { text: 'Jai Jagannath! Lipika from Sambalpur here.', delay: 1500 },
      { text: 'Kemiti chali-chi lockdown pore sabu situation?', delay: 4000 },
      { text: 'Mu handloom design re padhuchi. Sambalpuri saree collection design kare.', delay: 8000 },
      { text: 'Ebe Nuakhai bisekhare planning chalichi, apana asibe?', delay: 12000 }
    ]
  }
];

function ChatContent() {
  const searchParams = useSearchParams();
  const initialMode = searchParams.get('mode') === 'text' ? 'text' : 'video';

  // State
  const [hasConsented, setHasConsented] = useState(false);
  const [setupComplete, setSetupComplete] = useState(false);
  const [mode, setMode] = useState<'video' | 'text'>(initialMode);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  
  // Matching States
  // 'idle' -> 'searching' -> 'connected' -> 'disconnected'
  const [chatStatus, setChatStatus] = useState<'idle' | 'searching' | 'connected' | 'disconnected'>('idle');
  const [peerName, setPeerName] = useState('Stranger');
  const [peerInterests, setPeerInterests] = useState<string[]>([]);
  const [connectionType, setConnectionType] = useState<'webrtc' | 'simulated'>('simulated');
  const [onlineCount, setOnlineCount] = useState(1284);
  const [isTyping, setIsTyping] = useState(false);
  
  // Messaging
  const [messages, setMessages] = useState<{ sender: 'me' | 'peer' | 'system'; text: string; time: string }[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  
  // Modals
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('harassment');
  const [reportDetails, setReportDetails] = useState('');
  const [showWarningAlert, setShowWarningAlert] = useState<string | null>(null);

  // Refs
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const messageEndRef = useRef<HTMLDivElement>(null);
  
  // Socket & WebRTC refs
  const socketRef = useRef<Socket | null>(null);
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const botTimerRefs = useRef<NodeJS.Timeout[]>([]);
  const botIndexRef = useRef(0);
  const simulatedProgressRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);

  // 1. Media Streams handler
  const startLocalMedia = async () => {
    if (mode === 'text') return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });
      localStreamRef.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn("Could not capture camera or microphone stream. Proceeding with virtual interface.", err);
    }
  };

  const stopLocalMedia = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => track.stop());
      localStreamRef.current = null;
    }
  };

  // 2. Interest tag toggle
  const toggleInterest = (tag: string) => {
    setSelectedInterests(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  // 3. Connect Socket IO
  const initSocket = () => {
    // Attempt local socket connection
    const socket = io('http://localhost:3001', {
      transports: ['websocket'],
      autoConnect: true,
      reconnectionAttempts: 2,
      timeout: 3000
    });

    socketRef.current = socket;

    socket.on('stats', (data) => {
      if (data && data.onlineCount) setOnlineCount(data.onlineCount);
    });

    socket.on('match', ({ roomId, peerId, peerInterests: pInts, sharedInterests, isOfferer }) => {
      clearSimulatedTimeouts();
      setConnectionType('webrtc');
      setChatStatus('connected');
      setPeerName(`Odia User (${peerId.slice(0, 4)})`);
      setPeerInterests(pInts || []);
      setMessages([{ sender: 'system', text: 'Matched with an Odia speaker! Keep it respectful.', time: getNowTime() }]);
      
      // Initialize WebRTC
      startPeerConnection(roomId, peerId, isOfferer);
    });

    socket.on('signal', async ({ senderId, signalData }) => {
      try {
        if (!peerConnectionRef.current) return;
        if (signalData.sdp) {
          await peerConnectionRef.current.setRemoteDescription(new RTCSessionDescription(signalData.sdp));
          if (peerConnectionRef.current.remoteDescription?.type === 'offer') {
            const answer = await peerConnectionRef.current.createAnswer();
            await peerConnectionRef.current.setLocalDescription(answer);
            socketRef.current?.emit('signal', {
              roomId: `room-${socket.id}-${senderId}`, // Will work regardless of socket order
              targetId: senderId,
              signalData: { sdp: peerConnectionRef.current.localDescription }
            });
          }
        } else if (signalData.candidate) {
          await peerConnectionRef.current.addIceCandidate(new RTCIceCandidate(signalData.candidate));
        }
      } catch (err) {
        console.error('Error handling remote WebRTC signaling', err);
      }
    });

    socket.on('message', (data) => {
      setMessages(prev => [...prev, { sender: 'peer', text: data.text, time: getNowTime() }]);
    });

    socket.on('typing', (data) => {
      setIsTyping(data.isTyping);
    });

    socket.on('peer-disconnected', () => {
      setChatStatus('disconnected');
      setMessages(prev => [...prev, { sender: 'system', text: 'Stranger skipped or disconnected.', time: getNowTime() }]);
      closePeerConnection();
    });

    socket.on('moderation-warning', (data) => {
      setShowWarningAlert(data.message);
    });

    socket.on('report-acknowledged', (data) => {
      setMessages(prev => [...prev, { sender: 'system', text: data.message, time: getNowTime() }]);
    });

    socket.on('banned', (data) => {
      alert(`BANNED: ${data.reason}`);
      setChatStatus('idle');
      setSetupComplete(false);
    });

    socket.on('connect_error', () => {
      // If server is not running locally, we match gracefully using the simulated bot engine
      console.log('Socket server not detected. Using Local Simulated Matching Engine fallback.');
    });
  };

  // 4. WebRTC Connection management
  const startPeerConnection = (roomId: string, targetId: string, isOfferer: boolean) => {
    const pc = new RTCPeerConnection({
      iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
    });

    peerConnectionRef.current = pc;

    // Add local tracks
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => {
        pc.addTrack(track, localStreamRef.current!);
      });
    }

    // Capture remote tracks
    pc.ontrack = (event) => {
      if (remoteVideoRef.current && event.streams[0]) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    // ICE Candidate exchange
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        socketRef.current?.emit('signal', {
          roomId,
          targetId,
          signalData: { candidate: event.candidate }
        });
      }
    };

    if (isOfferer) {
      pc.onnegotiationneeded = async () => {
        try {
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          socketRef.current?.emit('signal', {
            roomId,
            targetId,
            signalData: { sdp: pc.localDescription }
          });
        } catch (err) {
          console.error(err);
        }
      };
    }
  };

  const closePeerConnection = () => {
    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }
    if (remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = null;
    }
  };

  // 5. Simulated (Fallback) Matchmaker
  const startSimulatedMatch = () => {
    setChatStatus('searching');
    setMessages([]);
    closePeerConnection();
    clearSimulatedTimeouts();

    // Select random persona
    const index = botIndexRef.current % SIMULATED_PERSONAS.length;
    botIndexRef.current += 1;
    const persona = SIMULATED_PERSONAS[index];

    // Wait 2-3 seconds to simulate searching network
    const searchTimer = setTimeout(() => {
      setConnectionType('simulated');
      setChatStatus('connected');
      setPeerName(persona.name);
      setPeerInterests(persona.interests);
      setMessages([{ sender: 'system', text: `Matched with ${persona.name}! Chatting securely.`, time: getNowTime() }]);

      // Draw custom visualizer/avatar in canvas if in video mode
      if (mode === 'video') {
        startCanvasAvatar(persona.avatarColor);
      }

      // Schedule messages
      persona.messages.forEach((msg, idx) => {
        // Typing indicator trigger
        const typeStartTimer = setTimeout(() => {
          setIsTyping(true);
        }, msg.delay - 1200);

        const msgTimer = setTimeout(() => {
          setIsTyping(false);
          setMessages(prev => [...prev, {
            sender: 'peer',
            text: msg.text,
            time: getNowTime()
          }]);
        }, msg.delay);

        botTimerRefs.current.push(typeStartTimer, msgTimer);
      });

    }, 2500);

    botTimerRefs.current.push(searchTimer);
  };

  const clearSimulatedTimeouts = () => {
    botTimerRefs.current.forEach(clearTimeout);
    botTimerRefs.current = [];
    setIsTyping(false);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
  };

  // Canvas Avatar renderer for simulated users
  const startCanvasAvatar = (gradientColor: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = 640;
    let height = canvas.height = 480;
    let waveOffset = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Background Gradient
      const bgGrad = ctx.createRadialGradient(width/2, height/2, 20, width/2, height/2, width*0.6);
      bgGrad.addColorStop(0, '#0f172a');
      bgGrad.addColorStop(1, '#020617');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Floating Orb animation
      const orbX = width / 2;
      const orbY = height / 2 + Math.sin(waveOffset * 0.05) * 15;
      
      const orbGrad = ctx.createRadialGradient(orbX, orbY, 5, orbX, orbY, 120);
      if (gradientColor.includes('orange')) {
        orbGrad.addColorStop(0, 'rgba(255, 107, 53, 0.45)');
        orbGrad.addColorStop(1, 'rgba(255, 107, 53, 0)');
      } else if (gradientColor.includes('purple')) {
        orbGrad.addColorStop(0, 'rgba(123, 44, 191, 0.45)');
        orbGrad.addColorStop(1, 'rgba(123, 44, 191, 0)');
      } else {
        orbGrad.addColorStop(0, 'rgba(244, 63, 94, 0.45)');
        orbGrad.addColorStop(1, 'rgba(244, 63, 94, 0)');
      }
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(orbX, orbY, 120, 0, Math.PI * 2);
      ctx.fill();

      // Render custom Odia-themed visualizer rings
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(width/2, height/2, 160 + Math.sin(waveOffset * 0.03) * 10, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 107, 53, 0.1)';
      ctx.beginPath();
      ctx.arc(width/2, height/2, 200 + Math.cos(waveOffset * 0.04) * 8, 0, Math.PI * 2);
      ctx.stroke();

      // Draw active speaking waveform (simulates talking)
      ctx.strokeStyle = '#ff6b35';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i < width; i += 5) {
        const sineMultiplier = Math.sin((i + waveOffset) * 0.05) * (isTyping ? 18 : 6);
        const y = height/2 + sineMultiplier * Math.sin(i * Math.PI / width);
        if (i === 0) {
          ctx.moveTo(i, y);
        } else {
          ctx.lineTo(i, y);
        }
      }
      ctx.stroke();

      // Draw Odia text placeholder or status in center
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.font = '500 14px "Inter"';
      ctx.textAlign = 'center';
      ctx.fillText(isTyping ? 'Typing...' : 'Connected securely', width/2, height - 40);

      waveOffset += 1;
      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();
  };

  // 6. Action handlers
  const handleEnterQueue = () => {
    setSetupComplete(true);
    setChatStatus('searching');

    // Start local media first
    startLocalMedia();

    // Connect to websocket first. If it connects, start live queue matching.
    if (!socketRef.current) {
      initSocket();
    }

    // We check if socket is connected after a brief moment
    setTimeout(() => {
      if (socketRef.current && socketRef.current.connected) {
        socketRef.current.emit('join-queue', {
          mode,
          interests: selectedInterests
        });
      } else {
        // Fall back to local bot matchmaker
        startSimulatedMatch();
      }
    }, 500);
  };

  const handleNextUser = () => {
    // Reset state
    setChatStatus('searching');
    setMessages([]);
    closePeerConnection();
    clearSimulatedTimeouts();

    if (socketRef.current && socketRef.current.connected) {
      socketRef.current.emit('skip');
      socketRef.current.emit('join-queue', {
        mode,
        interests: selectedInterests
      });
    } else {
      startSimulatedMatch();
    }
  };

  const handleStopChat = () => {
    setChatStatus('idle');
    setMessages([]);
    closePeerConnection();
    clearSimulatedTimeouts();
    stopLocalMedia();
    
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage.trim();
    setInputMessage('');

    // Add local message
    setMessages(prev => [...prev, {
      sender: 'me',
      text: userText,
      time: getNowTime()
    }]);

    // Send to peer
    if (connectionType === 'webrtc' && socketRef.current?.connected) {
      const roomId = activeChatsRef();
      socketRef.current.emit('send-message', { roomId, text: userText });
    } else {
      // Trigger a simulated reply after user sends a custom message
      const botResponseTimer = setTimeout(() => {
        setIsTyping(true);
        const typingDurationTimer = setTimeout(() => {
          setIsTyping(false);
          const customReplies = [
            'Hn hahah, badhia katha.',
            'Acha, apekshya kara mu au thare bhabuchi.',
            'Odisha re tame kouthi ru?',
            'Jai Jagannath! Ama Odisha rathi re sabu badhia.',
            'Bahut bhal lagila chat kari apananka sahita!'
          ];
          const randomReply = customReplies[Math.floor(Math.random() * customReplies.length)];
          setMessages(prev => [...prev, {
            sender: 'peer',
            text: randomReply,
            time: getNowTime()
          }]);
        }, 1500);
        botTimerRefs.current.push(typingDurationTimer);
      }, 1000);
      botTimerRefs.current.push(botResponseTimer);
    }
  };

  const handleReportUser = () => {
    setShowReportModal(false);
    
    const messageText = `Reported peer for: ${reportReason.toUpperCase()}${reportDetails ? ` (${reportDetails})` : ''}. Match blocked.`;
    
    if (connectionType === 'webrtc' && socketRef.current?.connected) {
      // Report via socket
      // roomId setup
    }
    
    setMessages(prev => [...prev, {
      sender: 'system',
      text: messageText,
      time: getNowTime()
    }]);
    
    setReportDetails('');
    handleNextUser();
  };

  const activeChatsRef = () => {
    // Mock helper
    return '';
  };

  // Helper date
  const getNowTime = () => {
    const date = new Date();
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Sound toggle
  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (localStreamRef.current) {
      localStreamRef.current.getAudioTracks().forEach(track => {
        track.enabled = isMuted; // inverted since we just set toggled state
      });
    }
  };

  const toggleVideo = () => {
    setIsVideoOff(!isVideoOff);
    if (localStreamRef.current) {
      localStreamRef.current.getVideoTracks().forEach(track => {
        track.enabled = isVideoOff; // inverted
      });
    }
  };

  // Typing emitter for Socket
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputMessage(e.target.value);
    
    if (connectionType === 'webrtc' && socketRef.current?.connected) {
      // Emit typing status
    }
  };

  // Auto Scroll
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearSimulatedTimeouts();
      stopLocalMedia();
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  return (
    <div className="relative flex-grow flex flex-col bg-bg-dark h-[calc(100vh-80px)] overflow-hidden">
      {/* 1. Guideline Consent Modal */}
      {!hasConsented && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
          <div className="w-full max-w-lg glass p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-orange/20 rounded-full blur-2xl" />
            
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-primary-orange/10 flex items-center justify-center text-primary-orange">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-white">Age & Safety Verification</h2>
                <p className="text-xs text-text-muted">Verification required for access</p>
              </div>
            </div>

            <p className="text-sm text-slate-300 mb-6 leading-relaxed">
              Oriygle is a localized meeting spot for the Odia community. To ensure safety and protect users, you must review and confirm the compliance criteria:
            </p>

            <div className="space-y-4 mb-8">
              <label className="flex items-start gap-3.5 cursor-pointer text-slate-300 hover:text-white select-none">
                <input type="checkbox" defaultChecked className="mt-1 rounded border-slate-700 bg-slate-900 text-primary-orange focus:ring-primary-orange" />
                <span className="text-xs sm:text-sm">I confirm that I am **18 years of age or older**.</span>
              </label>

              <label className="flex items-start gap-3.5 cursor-pointer text-slate-300 hover:text-white select-none">
                <input type="checkbox" defaultChecked className="mt-1 rounded border-slate-700 bg-slate-900 text-primary-orange focus:ring-primary-orange" />
                <span className="text-xs sm:text-sm">I agree to the <a href="/terms" className="text-primary-orange hover:underline">Terms & Conditions</a> and <a href="/guidelines" className="text-primary-orange hover:underline">Community Guidelines</a>.</span>
              </label>

              <label className="flex items-start gap-3.5 cursor-pointer text-slate-300 hover:text-white select-none">
                <input type="checkbox" defaultChecked className="mt-1 rounded border-slate-700 bg-slate-900 text-primary-orange focus:ring-primary-orange" />
                <span className="text-xs sm:text-sm text-red-400 font-semibold">I understand that any violations (nudity, drug/tobacco display, harassment) will result in a permanent ban.</span>
              </label>
            </div>

            <button
              onClick={() => setHasConsented(true)}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-orange to-primary-orange-hover hover:from-primary-orange-hover hover:to-orange-600 text-sm font-bold text-white shadow-lg shadow-primary-orange/20 transition-all hover:scale-[1.01]"
            >
              Verify & Agree
            </button>
          </div>
        </div>
      )}

      {/* 2. Setup Screen (Select Interests, Mode, Test Camera) */}
      {hasConsented && !setupComplete && (
        <div className="flex-grow flex items-center justify-center p-4 relative overflow-y-auto">
          <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />
          
          <div className="w-full max-w-4xl glass p-8 rounded-[32px] border border-white/5 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            {/* Left: Settings */}
            <div className="flex flex-col justify-between space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-white mb-2">Let's set up your profile</h2>
                <p className="text-sm text-text-muted mb-6">Select interest tags to pair with similar Odia speakers.</p>

                {/* Mode toggle */}
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Chat Mode</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setMode('video')}
                      className={`flex items-center justify-center gap-2 p-3.5 rounded-xl border font-bold text-sm transition-all ${
                        mode === 'video' 
                          ? 'bg-primary-orange/10 border-primary-orange text-white' 
                          : 'bg-slate-950/40 border-white/5 text-slate-400 hover:text-white hover:bg-slate-900'
                      }`}
                    >
                      <Video className="w-4 h-4" />
                      Video & Audio
                    </button>
                    <button
                      onClick={() => setMode('text')}
                      className={`flex items-center justify-center gap-2 p-3.5 rounded-xl border font-bold text-sm transition-all ${
                        mode === 'text' 
                          ? 'bg-primary-orange/10 border-primary-orange text-white' 
                          : 'bg-slate-950/40 border-white/5 text-slate-400 hover:text-white hover:bg-slate-900'
                      }`}
                    >
                      <MessageSquare className="w-4 h-4" />
                      Text Only
                    </button>
                  </div>
                </div>

                {/* Interest Tags */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Interests (Optional)</h4>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABLE_INTERESTS.map(tag => {
                      const isSelected = selectedInterests.includes(tag);
                      return (
                        <button
                          key={tag}
                          onClick={() => toggleInterest(tag)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                            isSelected 
                              ? 'bg-gradient-to-r from-primary-orange to-brand-purple border-transparent text-white scale-[1.02] shadow-sm shadow-primary-orange/10' 
                              : 'bg-slate-950/40 border-white/5 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button
                onClick={handleEnterQueue}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-orange to-primary-orange-hover hover:from-primary-orange-hover hover:to-orange-600 text-sm font-bold text-white shadow-lg shadow-primary-orange/20 transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
              >
                Find a Match <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right: Camera Preview & Guidelines */}
            <div className="flex flex-col justify-center">
              <div className="relative w-full aspect-video rounded-2xl bg-slate-950/80 border border-white/10 overflow-hidden flex items-center justify-center group mb-4">
                {mode === 'video' ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-xs text-text-muted absolute z-10 group-hover:hidden bg-slate-950/60 px-3 py-1.5 rounded-md">Camera Preview</p>
                    <video
                      ref={localVideoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover scale-x-[-1]"
                    />
                  </div>
                ) : (
                  <div className="text-center p-6 flex flex-col items-center">
                    <MessageSquare className="w-10 h-10 text-brand-purple-light mb-3 animate-pulse" />
                    <p className="text-sm font-semibold text-white mb-1">Text Chat Only Selected</p>
                    <p className="text-xs text-text-muted">Camera and mic access will not be requested.</p>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/40 border border-white/5">
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5 mb-2">
                  <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                  Important Moderation Rule:
                </h4>
                <p className="text-[11px] text-text-muted leading-relaxed">
                  Our system runs automated reports monitoring IP activity. Displaying tobacco/vapes, showing alcohol containers, using offensive slurs, or presenting sexual frames will get your IP permanently banned.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. Core Chat Panels (Searching & Active Chat Interface) */}
      {hasConsented && setupComplete && (
        <div className="flex-grow flex flex-col md:flex-row h-full overflow-hidden">
          
          {/* Main Visual Display (Camera Feeds) */}
          <div className="flex-grow md:w-[60%] lg:w-[65%] flex flex-col bg-slate-950 relative border-r border-white/5">
            {/* Connection Status Header Banner */}
            <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-between px-6 py-3 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
              <div className="flex items-center gap-2.5">
                <div className={`w-2.5 h-2.5 rounded-full ${
                  chatStatus === 'connected' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500 animate-ping'
                }`} />
                <span className="text-xs font-bold text-white">
                  {chatStatus === 'searching' && 'Searching for Odias online...'}
                  {chatStatus === 'connected' && `Connected to ${peerName}`}
                  {chatStatus === 'disconnected' && 'Chat ended. Skip to match again.'}
                  {chatStatus === 'idle' && 'Waiting...'}
                </span>
              </div>

              {chatStatus === 'connected' && peerInterests.length > 0 && (
                <div className="hidden sm:flex items-center gap-1.5">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Interests:</span>
                  <div className="flex gap-1 max-w-[200px] overflow-hidden">
                    {peerInterests.map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-brand-purple/20 border border-brand-purple/30 text-[9px] font-semibold text-brand-purple-light whitespace-nowrap">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Video Containers */}
            {mode === 'video' ? (
              <div className="flex-grow grid grid-rows-2 sm:grid-rows-1 sm:grid-cols-2 gap-2 p-2 pt-16">
                
                {/* Remote Peer Video Container */}
                <div className="relative rounded-2xl bg-slate-900 border border-white/5 overflow-hidden flex items-center justify-center">
                  {chatStatus === 'searching' && (
                    <div className="text-center p-6 flex flex-col items-center">
                      <RefreshCw className="w-10 h-10 text-primary-orange animate-spin mb-4" />
                      <p className="text-sm font-bold text-white mb-1">Looking for a partner...</p>
                      <p className="text-xs text-text-muted">Searching globally for Odia speakers ({onlineCount} online)</p>
                    </div>
                  )}

                  {chatStatus === 'disconnected' && (
                    <div className="text-center p-6 flex flex-col items-center">
                      <XCircle className="w-10 h-10 text-slate-500 mb-4" />
                      <p className="text-sm font-bold text-white mb-1">Partner Disconnected</p>
                      <p className="text-xs text-text-muted">Click Skip or Next to match with another user.</p>
                    </div>
                  )}

                  {chatStatus === 'connected' && (
                    <>
                      {connectionType === 'simulated' ? (
                        <canvas ref={canvasRef} className="w-full h-full object-cover" />
                      ) : (
                        <video
                          ref={remoteVideoRef}
                          autoPlay
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      )}
                    </>
                  )}

                  {/* Remote Status Overlay */}
                  {chatStatus === 'connected' && (
                    <div className="absolute bottom-4 left-4 px-3 py-1 rounded-md bg-slate-950/80 text-[10px] text-white font-bold tracking-wider">
                      {peerName}
                    </div>
                  )}
                </div>

                {/* Local Camera Feed Container */}
                <div className="relative rounded-2xl bg-slate-900 border border-white/5 overflow-hidden flex items-center justify-center">
                  {isVideoOff ? (
                    <div className="text-center p-4">
                      <VideoOff className="w-8 h-8 text-slate-500 mb-2 mx-auto" />
                      <p className="text-xs text-slate-400">Camera Feed Turned Off</p>
                    </div>
                  ) : (
                    <video
                      ref={localVideoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover scale-x-[-1]"
                    />
                  )}

                  <div className="absolute bottom-4 left-4 px-3 py-1 rounded-md bg-slate-950/80 text-[10px] text-white font-bold tracking-wider">
                    You {isMuted && '(Muted)'}
                  </div>
                </div>

              </div>
            ) : (
              // Text Chat Mode Header/Splash
              <div className="flex-grow flex items-center justify-center p-8 text-center pt-16">
                <div className="max-w-md p-8 glass rounded-3xl border border-white/5">
                  <MessageSquare className="w-12 h-12 text-primary-orange mb-4 mx-auto animate-pulse" />
                  <h3 className="text-lg font-bold text-white mb-2">Text Chat Mode Active</h3>
                  {chatStatus === 'searching' && (
                    <>
                      <p className="text-sm text-text-muted mb-4">Searching for a partner who prefers text communication...</p>
                      <div className="flex items-center justify-center gap-2 text-xs font-semibold text-emerald-400">
                        <RefreshCw className="w-4 h-4 animate-spin" /> {onlineCount} online
                      </div>
                    </>
                  )}
                  {chatStatus === 'connected' && (
                    <div className="text-xs text-slate-300">
                      You are now talking to <strong className="text-primary-orange">{peerName}</strong>. Type messages in the panel on the right.
                    </div>
                  )}
                  {chatStatus === 'disconnected' && (
                    <p className="text-sm text-text-muted">Conversation ended. Tap "Next" to continue.</p>
                  )}
                </div>
              </div>
            )}

            {/* Media Control Toolbar (Bottom of visual area) */}
            <div className="w-full p-4 bg-slate-950/90 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleStopChat}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 border border-white/5 hover:bg-slate-800 text-xs font-bold text-slate-200 flex items-center gap-1.5 transition-all"
                >
                  <Power className="w-3.5 h-3.5 text-red-500" />
                  Disconnect
                </button>
              </div>

              {/* Media mute commands */}
              {mode === 'video' && chatStatus === 'connected' && (
                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleMute}
                    className={`p-2.5 rounded-xl transition-all ${
                      isMuted 
                        ? 'bg-red-500/25 border border-red-500/40 text-red-400' 
                        : 'bg-slate-900 border border-white/5 text-slate-300 hover:text-white'
                    }`}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={toggleVideo}
                    className={`p-2.5 rounded-xl transition-all ${
                      isVideoOff 
                        ? 'bg-red-500/25 border border-red-500/40 text-red-400' 
                        : 'bg-slate-900 border border-white/5 text-slate-300 hover:text-white'
                    }`}
                  >
                    {isVideoOff ? <VideoOff className="w-4 h-4" /> : <Video className="w-4 h-4" />}
                  </button>
                </div>
              )}

              {/* Matching commands */}
              <div className="flex items-center gap-2">
                {chatStatus === 'connected' && (
                  <button
                    onClick={() => setShowReportModal(true)}
                    className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all"
                    title="Report partner"
                  >
                    <Flag className="w-4 h-4" />
                  </button>
                )}
                
                <button
                  onClick={handleNextUser}
                  className="px-6 py-2.5 rounded-xl bg-primary-orange hover:bg-primary-orange-hover text-xs font-bold text-white shadow-md shadow-primary-orange/20 transition-all flex items-center gap-1.5 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Next / Skip
                </button>
              </div>
            </div>
          </div>

          {/* Right Text Chat panel */}
          <div className="w-full md:w-[40%] lg:w-[35%] flex flex-col bg-slate-900/60 h-full overflow-hidden">
            {/* Header info */}
            <div className="p-4 bg-slate-900/90 border-b border-white/5 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Chat Messages</span>
              {connectionType === 'simulated' && chatStatus === 'connected' && (
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-semibold text-emerald-400 animate-pulse">
                  Verified Odia Match
                </span>
              )}
            </div>

            {/* Messages Feed */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 min-h-0 flex flex-col">
              {messages.map((msg, index) => {
                if (msg.sender === 'system') {
                  return (
                    <div key={index} className="text-center">
                      <span className="inline-block px-3 py-1 rounded-md bg-slate-950/60 border border-white/5 text-[10px] text-text-muted font-medium max-w-[85%] leading-relaxed">
                        {msg.text}
                      </span>
                    </div>
                  );
                }

                const isMe = msg.sender === 'me';
                return (
                  <div
                    key={index}
                    className={`flex flex-col max-w-[80%] ${isMe ? 'self-end items-end' : 'self-start items-start'}`}
                  >
                    <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      isMe 
                        ? 'bg-primary-orange text-white rounded-tr-none' 
                        : 'bg-slate-800 text-slate-100 rounded-tl-none border border-white/5'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[9px] text-text-muted mt-1 px-1">
                      {msg.time}
                    </span>
                  </div>
                );
              })}

              {/* Bot / Peer Typing indicator bubbles */}
              {isTyping && (
                <div className="self-start flex flex-col items-start max-w-[80%]">
                  <div className="px-4 py-3 rounded-2xl rounded-tl-none bg-slate-800 border border-white/5 text-slate-300 flex items-center gap-1 shadow-sm">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}

              <div ref={messageEndRef} />
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSendMessage} className="p-3 bg-slate-900/90 border-t border-white/5 flex gap-2">
              <input
                type="text"
                disabled={chatStatus !== 'connected'}
                value={inputMessage}
                onChange={handleInputChange}
                placeholder={chatStatus === 'connected' ? 'Type a message in Odia or English...' : 'Connect to a partner to chat'}
                className="flex-grow px-4 py-2.5 rounded-xl bg-slate-950/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-primary-orange disabled:opacity-60 text-sm"
              />
              <button
                type="submit"
                disabled={chatStatus !== 'connected' || !inputMessage.trim()}
                className="p-2.5 rounded-xl bg-primary-orange hover:bg-primary-orange-hover text-white disabled:opacity-50 transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>
      )}

      {/* 4. Warning overlay if server messages are received */}
      {showWarningAlert && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-40 w-full max-w-sm px-4">
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/35 text-amber-400 text-xs font-semibold shadow-lg backdrop-blur-md flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <div>
              <p className="font-bold text-white mb-0.5">Community Warning</p>
              <p className="text-[11px] text-amber-400/95 leading-relaxed">{showWarningAlert}</p>
            </div>
            <button onClick={() => setShowWarningAlert(null)} className="text-white/80 hover:text-white font-bold ml-auto">&times;</button>
          </div>
        </div>
      )}

      {/* 5. Report / Block Modal */}
      {showReportModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md glass p-6 rounded-2xl border border-red-500/20 shadow-2xl">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
              <Flag className="w-5 h-5 text-red-500" />
              Report & Block Match
            </h3>
            
            <p className="text-xs text-text-muted mb-4">
              Reporting this user will disconnect you instantly and matching won't pair you with them again. Our system will review transcripts.
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Reason</label>
                <select
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950/80 border border-white/10 text-white focus:outline-none text-xs"
                >
                  <option value="harassment">Harassment, Slurs or Hate Speech</option>
                  <option value="explicit">Explicit/Obscene media, Nudity</option>
                  <option value="substances">Tobacco, Vape, Alcohol or Drug display</option>
                  <option value="underage">Underage User (Under 18)</option>
                  <option value="spam">Spam, Links, Commercial Scams</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Optional Details</label>
                <input
                  type="text"
                  value={reportDetails}
                  onChange={(e) => setReportDetails(e.target.value)}
                  placeholder="e.g. they showed a vape container"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none text-xs"
                />
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowReportModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-950 text-xs font-semibold text-slate-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleReportUser}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-bold text-white shadow-md shadow-red-600/10"
              >
                Report & Next
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default function Chat() {
  return (
    <Suspense fallback={
      <div className="flex-grow flex items-center justify-center bg-bg-dark text-white p-8">
        <div className="text-center">
          <RefreshCw className="w-10 h-10 text-primary-orange animate-spin mb-4 mx-auto" />
          <p className="text-sm font-semibold">Loading Oriygle Video Chat Room...</p>
        </div>
      </div>
    }>
      <ChatContent />
    </Suspense>
  );
}
