'use client';

import React, { useState } from 'react';
import { Mic } from 'lucide-react';
import VoiceInput from './VoiceInput';
import { useRouter } from 'next/navigation';

export default function GlobalVoiceControl() {
    const [isListening, setIsListening] = useState(false);
    const router = useRouter();

    const handleTranscript = (text: string) => {
        console.log("Global Voice Command:", text);
        const lowerText = text.toLowerCase();

        if (lowerText.includes('show bed availability') || lowerText.includes('beds')) {
            alert('Bed Availability: 24/150 (16% Free)');
        } else if (lowerText.includes('analyze now') || lowerText.includes('analysis')) {
            // Trigger analysis (mock)
            alert('Starting AI Analysis...');
            // In a real app, this would call the API
        } else if (lowerText.includes('send alert') || lowerText.includes('staff')) {
            alert('Alert sent to on-call staff.');
        } else if (lowerText.includes('dashboard')) {
            router.push('/dashboard');
        } else {
            // alert(`Command not recognized: "${text}"`);
        }

        // Don't close immediately to allow continuous commands, 
        // or close if you prefer single-shot.
        // setIsListening(false); 
    };

    const handleDemoClick = () => {
        const commands = [
            "Show bed availability",
            "Analyze now",
            "Send alert to staff",
            "Go to Dashboard"
        ];
        const randomCommand = commands[Math.floor(Math.random() * commands.length)];

        // Simulate delay
        setTimeout(() => {
            handleTranscript(randomCommand);
            setIsListening(false);
        }, 1000);
    };

    return (
        <>
            <button
                onClick={() => setIsListening(true)}
                style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-3)',
                    padding: 'var(--space-3) var(--space-4)',
                    borderRadius: 'var(--radius-lg)',
                    color: 'var(--text-primary)',
                    background: 'linear-gradient(135deg, var(--primary-600), var(--primary-800))',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: 600,
                    transition: 'all var(--transition-base)',
                    marginTop: 'auto', // Push to bottom if in flex container
                    marginBottom: 'var(--space-4)',
                    boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)'
                }}
            >
                <Mic size={20} />
                <span>Voice Control</span>
            </button>

            <VoiceInput
                isListening={isListening}
                setIsListening={setIsListening}
                onTranscript={handleTranscript}
                onDemoClick={handleDemoClick}
            />
        </>
    );
}
