'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, X, PlayCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';

interface VoiceInputProps {
    onTranscript: (text: string) => void;
    isListening: boolean;
    setIsListening: (listening: boolean) => void;
    onDemoClick?: () => void; // New prop for demo mode
}

export default function VoiceInput({ onTranscript, isListening, setIsListening, onDemoClick }: VoiceInputProps) {
    const [transcript, setTranscript] = useState('');
    const [error, setError] = useState<string | null>(null);
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
            const SpeechRecognition = (window as any).webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;

            recognitionRef.current.onresult = (event: any) => {
                let interimTranscript = '';
                let finalTranscript = '';

                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }

                const currentText = finalTranscript || interimTranscript;
                setTranscript(currentText);
                if (finalTranscript) {
                    onTranscript(finalTranscript);
                }
            };

            recognitionRef.current.onerror = (event: any) => {
                console.error('Speech recognition error', event.error);
                setError(`Error: ${event.error}`);
                setIsListening(false);
            };

            recognitionRef.current.onend = () => {
                if (isListening) {
                    setIsListening(false);
                }
            };
        } else {
            setError('Web Speech API not supported in this browser.');
        }
    }, [onTranscript, isListening, setIsListening]);

    useEffect(() => {
        if (isListening && recognitionRef.current && !error) {
            try {
                recognitionRef.current.start();
                setError(null);
            } catch (e) {
                console.error("Start error", e);
            }
        } else if (!isListening && recognitionRef.current) {
            recognitionRef.current.stop();
        }
    }, [isListening, error]);

    const handleClose = () => {
        setIsListening(false);
        setTranscript('');
        setError(null);
    };

    return (
        <Modal isOpen={isListening} onClose={handleClose} title="Voice Input">
            <div className="flex flex-col items-center justify-center p-6 text-center">
                <div
                    className={`rounded-full p-6 mb-6 ${isListening ? 'bg-red-500/20 animate-pulse' : 'bg-gray-700'}`}
                    style={{ transition: 'all 0.3s ease' }}
                >
                    {isListening ? (
                        <Mic size={48} className="text-red-500" />
                    ) : (
                        <MicOff size={48} className="text-gray-400" />
                    )}
                </div>

                <h3 className="text-xl font-bold mb-2">
                    {isListening ? 'Listening...' : 'Microphone Off'}
                </h3>

                <p className="text-gray-400 mb-6">
                    {error ? (
                        <span className="text-red-400">{error}</span>
                    ) : (
                        "Speak clearly. Say 'Stop' to finish."
                    )}
                </p>

                <div className="w-full bg-gray-800 rounded-lg p-4 min-h-[100px] mb-6 text-left">
                    {transcript || <span className="text-gray-600 italic">Transcript will appear here...</span>}
                </div>

                <div className="flex flex-col gap-3 w-full">
                    <div className="flex gap-4 justify-center">
                        <Button variant="secondary" onClick={handleClose}>
                            Cancel
                        </Button>
                        <Button variant="danger" onClick={() => setIsListening(false)}>
                            Stop Recording
                        </Button>
                    </div>

                    {onDemoClick && (
                        <div className="mt-2 pt-4 border-t border-gray-700 w-full">
                            <Button
                                variant="primary"
                                onClick={onDemoClick}
                                style={{ width: '100%', background: 'linear-gradient(to right, #8b5cf6, #d946ef)' }}
                            >
                                <PlayCircle size={18} className="mr-2" />
                                Demo: Simulate Voice Command
                            </Button>
                            <p className="text-xs text-gray-500 mt-2">
                                (Use this if microphone is unavailable)
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </Modal>
    );
}

