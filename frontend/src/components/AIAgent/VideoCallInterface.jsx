import React, { useState, useRef, useEffect } from 'react';
import { Camera, Mic, MicOff, Video, VideoOff, PhoneOff, Languages, RotateCcw, PenTool, Eraser, MessageSquare } from 'lucide-react';
import VoiceInterface from './VoiceInterface';

const VideoCallInterface = ({ onEndCall, onSpeechResult, speakResponse, isProcessing, initialLang = 'en', messages = [] }) => {
    // Media State
    const [isCameraOn, setIsCameraOn] = useState(true);
    const [isMicOn, setIsMicOn] = useState(true);
    const [facingMode, setFacingMode] = useState('user'); // 'user' or 'environment'
    const [selectedLang, setSelectedLang] = useState(initialLang);
    const [showLangMenu, setShowLangMenu] = useState(false);

    // AI State
    const [aiState, setAiState] = useState('idle'); // idle, listening, speaking, processing

    // Drawing State
    const [isDrawingMode, setIsDrawingMode] = useState(false);
    const canvasRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);

    // Refs
    const videoRef = useRef(null);
    const voiceRef = useRef(null);

    // -- Camera Handling --
    useEffect(() => {
        let stream = null;

        const startCamera = async () => {
            if (!isCameraOn) {
                if (videoRef.current) videoRef.current.srcObject = null;
                return;
            }

            try {
                const constraints = {
                    video: { facingMode: facingMode },
                    audio: false // We handle audio via VoiceInterface separately roughly
                };
                stream = await navigator.mediaDevices.getUserMedia(constraints);
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Camera Error:", err);
            }
        };

        startCamera();

        return () => {
            if (stream) stream.getTracks().forEach(track => track.stop());
        };
    }, [isCameraOn, facingMode]);


    // -- Drawing Logic --
    const startDrawing = (e) => {
        if (!isDrawingMode) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX || e.touches[0].clientX) - rect.left;
        const y = (e.clientY || e.touches[0].clientY) - rect.top;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.strokeStyle = '#ef4444'; // Red color
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        setIsDrawing(true);
    };

    const draw = (e) => {
        if (!isDrawing || !isDrawingMode) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX || e.touches[0].clientX) - rect.left;
        const y = (e.clientY || e.touches[0].clientY) - rect.top;

        ctx.lineTo(x, y);
        ctx.stroke();
    };

    const stopDrawing = () => {
        setIsDrawing(false);
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    // Resize Canvas to match Window
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
            }
        };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);


    // -- Handlers --
    const toggleCamera = () => setIsCameraOn(!isCameraOn);
    const flipCamera = () => setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
    const toggleMic = () => {
        setIsMicOn(!isMicOn);
        if (isMicOn) {
            voiceRef.current?.stopListening();
        } else {
            voiceRef.current?.startListening();
        }
    };

    // Auto-start listening when component mounts (if mic is on)
    useEffect(() => {
        if (isMicOn) {
            // Small delay to allow init
            setTimeout(() => voiceRef.current?.startListening(), 1000);
        }
    }, []);

    const languages = [
        { code: 'en-US', label: 'English' },
        { code: 'hi-IN', label: 'Hindi' },
        { code: 'te-IN', label: 'Telugu' },
        { code: 'ta-IN', label: 'Tamil' },
        { code: 'bn-IN', label: 'Bengali' }
    ];

    return (
        <div className="fixed inset-0 z-50 bg-black flex flex-col">

            {/* 1. Underlying Video Layer */}
            <div className="absolute inset-0 z-0">
                {isCameraOn ? (
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover transform scale-x-[-1]" // Mirror effect for selfie, verify logic for environment
                        style={{ transform: facingMode === 'user' ? 'scaleX(-1)' : 'none' }}
                    />
                ) : (
                    <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                        <div className="w-32 h-32 bg-gray-800 rounded-full flex items-center justify-center animate-pulse">
                            <VideoOff className="text-gray-500" size={48} />
                        </div>
                    </div>
                )}
            </div>

            {/* 2. Drawing Canvas Layer */}
            <canvas
                ref={canvasRef}
                className={`absolute inset-0 z-10 touch-none ${isDrawingMode ? 'cursor-crosshair pointer-events-auto' : 'pointer-events-none'}`}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
            />

            {/* 3. AI Avatar / Visualizer Overlay (Top Center) */}
            <div className="absolute top-20 left-0 right-0 z-20 flex flex-col items-center pointer-events-none">
                <div className={`
                    w-40 h-40 rounded-full blur-3xl opacity-60 absolute -top-10
                    bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
                    animate-pulse
                    ${aiState === 'listening' ? 'scale-110' : 'scale-100'}
                `}></div>

                <div className="relative">
                    {/* Gemini-style Orb */}
                    <div className={`w-24 h-24 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center shadow-2xl transition-all duration-500 ${aiState === 'listening' ? 'border-green-400/50 shadow-green-500/20' : ''}`}>
                        {aiState === 'processing' ? (
                            <div className="w-12 h-12 border-4 border-t-transparent border-blue-400 rounded-full animate-spin"></div>
                        ) : (
                            <div className="w-16 h-16 bg-gradient-to-tr from-blue-400 to-purple-600 rounded-full animate-blob mix-blend-screen opacity-80"></div>
                        )}
                    </div>
                    <div className="mt-4 text-center">
                        <span className="text-white/90 font-display font-medium text-lg drop-shadow-md">
                            {aiState === 'listening' ? "Listening..." : aiState === 'processing' ? "Thinking..." : "Gemini Live"}
                        </span>
                    </div>
                </div>
            </div>

            {/* 4. Controls Dock (Bottom) */}
            <div className="absolute bottom-10 left-4 right-4 z-30">
                <div className="bg-black/60 backdrop-blur-xl rounded-[2rem] p-4 border border-white/10 shadow-2xl flex items-center justify-between max-w-lg mx-auto">

                    {/* Left: Tools */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => setIsDrawingMode(!isDrawingMode)}
                            className={`p-4 rounded-full transition-colors ${isDrawingMode ? 'bg-white text-green-600' : 'bg-gray-800/50 text-white hover:bg-gray-700'}`}
                        >
                            <PenTool size={24} />
                        </button>
                        {isDrawingMode && (
                            <button onClick={clearCanvas} className="p-4 rounded-full bg-gray-800/50 text-white hover:bg-red-500/20 hover:text-red-400 transition-colors">
                                <Eraser size={24} />
                            </button>
                        )}
                    </div>

                    {/* Center: Main Call Controls */}
                    <div className="flex gap-4">
                        <button onClick={toggleCamera} className={`p-4 rounded-full ${!isCameraOn ? 'bg-red-500/20 text-red-400' : 'bg-gray-800/50 text-white hover:bg-gray-700'}`}>
                            {isCameraOn ? <Video size={28} /> : <VideoOff size={28} />}
                        </button>

                        <button onClick={toggleMic} className={`p-4 rounded-full ${!isMicOn ? 'bg-red-500/20 text-red-400' : 'bg-gray-800/50 text-white hover:bg-gray-700'}`}>
                            {isMicOn ? <Mic size={28} /> : <MicOff size={28} />}
                        </button>

                        <button onClick={onEndCall} className="p-4 rounded-full bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-600/30 transform hover:scale-105 transition-all">
                            <PhoneOff size={28} />
                        </button>
                    </div>

                    {/* Right: Settings/Flip */}
                    <div className="flex gap-2 relative">
                        <button onClick={flipCamera} className="p-4 rounded-full bg-gray-800/50 text-white hover:bg-gray-700">
                            <RotateCcw size={24} />
                        </button>
                        <button onClick={() => setShowLangMenu(!showLangMenu)} className="p-4 rounded-full bg-gray-800/50 text-white hover:bg-gray-700">
                            <Languages size={24} />
                        </button>

                        {/* Language Popup */}
                        {showLangMenu && (
                            <div className="absolute bottom-full right-0 mb-4 w-48 bg-gray-900 border border-gray-700 rounded-xl overflow-hidden shadow-xl animate-in fade-in slide-in-from-bottom-2">
                                {languages.map(l => (
                                    <button
                                        key={l.code}
                                        onClick={() => { setSelectedLang(l.code); setShowLangMenu(false); }}
                                        className={`w-full text-left px-4 py-3 text-sm flex justify-between ${selectedLang === l.code ? 'bg-green-600 text-white' : 'text-gray-300 hover:bg-gray-800'}`}
                                    >
                                        {l.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* 5. Live Transcript Overlay (Right Side) */}
            <div className="absolute top-20 right-4 bottom-32 w-80 pointer-events-none flex flex-col justify-end gap-2 overflow-hidden">
                <div className="bg-black/40 backdrop-blur-md rounded-2xl p-4 overflow-y-auto max-h-full gradient-mask-b-0 pointer-events-auto border border-white/10 shadow-xl">
                    <h3 className="text-white/50 text-xs font-bold uppercase tracking-wider mb-2 sticky top-0">Live Transcript</h3>
                    <div className="flex flex-col gap-3">
                        {messages.slice(-5).map((msg) => ( // Show last 5 messages to check clutter
                            <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                                <span className={`text-[10px] uppercase font-bold mb-1 ${msg.sender === 'user' ? 'text-green-400' : 'text-blue-400'}`}>
                                    {msg.sender === 'user' ? 'You' : 'Gemini'}
                                </span>
                                <div className={`text-sm text-white/90 leading-relaxed p-2 rounded-xl ${msg.sender === 'user' ? 'bg-green-600/20 rounded-tr-none' : 'bg-blue-600/20 rounded-tl-none'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Hidden Voice Controller */}
            <VoiceInterface
                ref={voiceRef}
                showUI={false}
                lang={selectedLang}
                continuous={true} // Enable continuous mode
                isProcessing={isProcessing}
                onListenStart={() => setAiState('listening')}
                onListenEnd={() => setAiState('idle')}
                onSpeechResult={(text) => {
                    setAiState('processing');
                    onSpeechResult(text); // Pass up to parent
                }}
            />
        </div>
    );
};

export default VideoCallInterface;
