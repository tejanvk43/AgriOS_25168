import React, { useState, useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { Mic, Square, Activity } from 'lucide-react';

const VoiceInterface = forwardRef(({ onSpeechResult, isProcessing, onListenStart, onListenEnd, lang = 'hi-IN', continuous = false, showUI = true }, ref) => {
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef(null);
    const shouldRestartRef = useRef(continuous);

    // Update internal ref when prop changes
    useEffect(() => {
        shouldRestartRef.current = continuous;
    }, [continuous]);

    // Expose control methods
    useImperativeHandle(ref, () => ({
        startListening: () => {
            if (!isListening && recognitionRef.current) {
                try {
                    recognitionRef.current.start();
                } catch (e) { console.error(e); }
            }
        },
        stopListening: () => {
            shouldRestartRef.current = false;
            recognitionRef.current?.stop();
        }
    }));


    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false; // We handle continuous manually for better control
            recognitionRef.current.interimResults = false;
            recognitionRef.current.lang = lang;

            recognitionRef.current.onstart = () => {
                setIsListening(true);
                onListenStart?.();
            };

            recognitionRef.current.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                onSpeechResult(transcript);
                // Don't set isListening to false here if continuous, wait for onend
            };

            recognitionRef.current.onerror = (event) => {
                console.error("Speech Error", event.error);
                if (event.error === 'no-speech' && shouldRestartRef.current) {
                    return; // Will trigger onend, which restarts
                }
                setIsListening(false);
                onListenEnd?.();
            };

            recognitionRef.current.onend = () => {
                if (shouldRestartRef.current) {
                    try {
                        recognitionRef.current.start();
                    } catch (e) {
                        setIsListening(false);
                        onListenEnd?.();
                    }
                } else {
                    setIsListening(false);
                    onListenEnd?.();
                }
            };
        }

        return () => {
            if (recognitionRef.current) recognitionRef.current.abort();
        };
    }, [onSpeechResult, onListenStart, onListenEnd, lang]); // Re-init if lang changes

    const toggleListening = () => {
        if (isListening) {
            shouldRestartRef.current = false;
            recognitionRef.current?.stop();
        } else {
            shouldRestartRef.current = continuous;
            recognitionRef.current?.start();
        }
    };

    if (!showUI) return null; // Logic only mode for Video Call

    return (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-4">
            {/* Visualizer when listening */}
            {isListening && (
                <div className="bg-black/80 backdrop-blur-md rounded-full px-6 py-2 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4">
                    <Activity className="text-green-400 animate-pulse" size={16} />
                    <span className="text-white text-sm font-medium">Listening...</span>
                </div>
            )}

            <button
                onClick={toggleListening}
                disabled={isProcessing}
                className={`
                    relative flex items-center justify-center w-18 h-18 rounded-full shadow-2xl transition-all duration-300
                    ${isListening
                        ? 'bg-red-500 scale-110 shadow-red-500/50'
                        : 'bg-gradient-to-tr from-green-600 to-emerald-500 hover:scale-105 shadow-green-500/40'}
                    ${isProcessing ? 'opacity-50 grayscale' : ''}
                `}
            >
                {/* Ripple Effect Ring */}
                {isListening && (
                    <span className="absolute inset-0 rounded-full border-2 border-red-200 opacity-0 animate-ping"></span>
                )}

                {isListening ? (
                    <Square size={24} className="text-white fill-current" />
                ) : (
                    <Mic size={32} className="text-white drop-shadow-sm" />
                )}
            </button>
        </div>
    );
});

export default VoiceInterface;
