'use client';

import React, { useState, useEffect } from 'react';
import Vapi from '@vapi-ai/web';
import { Mic, MicOff, Phone, PhoneOff } from 'lucide-react';

interface VapiWidgetProps {
  apiKey: string;
  assistantId: string;
  config?: Record<string, unknown>;
}

const VapiWidget: React.FC<VapiWidgetProps> = ({
  apiKey,
  assistantId,
  config = {}
}) => {
  const [vapi, setVapi] = useState<Vapi | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isUserSpeaking, setIsUserSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [transcript, setTranscript] = useState<Array<{role: string, text: string}>>([]);
  const [frequencyData, setFrequencyData] = useState<number[]>(Array(16).fill(0));
  const audioContextRef = React.useRef<AudioContext | null>(null);
  const analyserRef = React.useRef<AnalyserNode | null>(null);
  const animationFrameRef = React.useRef<number | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const vapiInstance = new Vapi(apiKey);
    setVapi(vapiInstance);

    vapiInstance.on('call-start', () => {
      console.log('Call started');
      setIsConnected(true);
    });

    vapiInstance.on('call-end', () => {
      console.log('Call ended');
      setIsConnected(false);
      setIsSpeaking(false);
      setIsUserSpeaking(false);
      stopAudioAnalysis();
    });

    vapiInstance.on('speech-start', () => {
      console.log('Assistant started speaking');
      setIsSpeaking(true);
      setIsUserSpeaking(true);
      startAudioAnalysis();
    });

    vapiInstance.on('speech-end', () => {
      console.log('Assistant stopped speaking');
      setIsSpeaking(false);
      setIsUserSpeaking(false);
      stopAudioAnalysis();
    });

    vapiInstance.on('message', (message) => {
      if (message.type === 'transcript') {
        setTranscript(prev => [...prev, {
          role: message.role,
          text: message.transcript
        }]);
      }
    });

    vapiInstance.on('error', (error) => {
      console.error('Vapi error:', error);
    });

    return () => {
      vapiInstance?.stop();
    };
  }, [apiKey]);

  const startCall = () => {
    if (vapi) {
      vapi.start(assistantId);
    }
  };

  const endCall = () => {
    if (vapi) {
      vapi.stop();
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    if (vapi) {
      setIsMuted(!isMuted);
    }
  };

  const startAudioAnalysis = () => {
    if (analyserRef.current) {
      const analyzeAudio = () => {
        if (!analyserRef.current) return;

        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray);

        const binSize = Math.floor(dataArray.length / 16);
        const newFrequencyData = Array.from({ length: 16 }, (_, i) => {
          const start = i * binSize;
          const end = start + binSize;
          const slice = Array.from(dataArray.slice(start, end));
          const average = slice.reduce((a, b) => a + b, 0) / slice.length;
          return average / 255;
        });

        setFrequencyData(newFrequencyData);

        animationFrameRef.current = requestAnimationFrame(analyzeAudio);
      };
      analyzeAudio();
    }
  };

  const stopAudioAnalysis = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    setFrequencyData(Array(16).fill(0));
  };

  useEffect(() => {
    if (isUserSpeaking || isSpeaking) {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        analyserRef.current = audioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = 256;
      }
    }
  }, [isUserSpeaking, isSpeaking]);

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 1000,
      fontFamily: 'Arial, sans-serif'
    }}>
      {!isConnected ? (
        <button
          onClick={startCall}
          style={{
            background: '#12A594',
            color: '#fff',
            border: 'none',
            borderRadius: '50px',
            padding: '16px 24px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(18, 165, 148, 0.3)',
            transition: 'all 0.3s ease',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(18, 165, 148, 0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(18, 165, 148, 0.3)';
          }}
        >
          Talk to Assistant
        </button>
      ) : (
        <div style={{
          background: '#fff',
          borderRadius: '12px',
          padding: '20px',
          width: '320px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
          border: '1px solid #e1e5e9'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '16px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <div style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: isSpeaking ? '#ff4444' : '#12A594',
                animation: isSpeaking ? 'pulse 1s infinite' : 'none'
              }}></div>
              <span style={{ fontWeight: 'bold', color: '#333', fontSize: '14px' }}>
                {isMuted ? 'Muted' : isSpeaking ? 'Assistant Speaking...' : 'Listening...'}
              </span>
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: '8px',
            justifyContent: 'center',
            marginBottom: '16px'
          }}>
            <button
              onClick={toggleMute}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: isMuted ? '#ff6b6b' : '#12A594',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                padding: '10px 16px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                flex: 1
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.opacity = '0.9';
                e.currentTarget.style.transform = 'scale(1.02)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.opacity = '1';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {isMuted ? (
                <>
                  <MicOff size={16} /> Unmute
                </>
              ) : (
                <>
                  <Mic size={16} /> Mute
                </>
              )}
            </button>
            <button
              onClick={endCall}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: '#ff4444',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                padding: '10px 16px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                flex: 1
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.opacity = '0.9';
                e.currentTarget.style.transform = 'scale(1.02)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.opacity = '1';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <PhoneOff size={16} /> End
            </button>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: '12px',
            padding: '12px',
            background: '#f8f9fa',
            borderRadius: '8px',
            overflow: 'hidden',
            minHeight: '120px'
          }}>
            <svg
              viewBox="0 0 320 120"
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: '120px'
              }}
            >
              <defs>
                <linearGradient id="waveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#12A594" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#12A594" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              <g transform="translate(0, 60)">
                {frequencyData.map((value, index) => {
                  const x = (index * 20) + 10;
                  const barHeight = (isUserSpeaking || isSpeaking) ? value * 45 : 5;
                  const animationDelay = index * 0.02;

                  return (
                    <rect
                      key={index}
                      x={x}
                      y={-barHeight / 2}
                      width="16"
                      height={barHeight}
                      fill="url(#waveGradient)"
                      rx="2"
                      ry="2"
                      style={{
                        transition: 'all 0.1s cubic-bezier(0.4, 0, 0.2, 1)',
                        filter: `drop-shadow(0 0 ${4 + value * 4}px rgba(18, 165, 148, 0.4))`
                      }}
                    />
                  );
                })}
              </g>

              {(isUserSpeaking || isSpeaking) && (
                <>
                  <circle
                    cx="160"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#12A594"
                    strokeWidth="2"
                    opacity="0.1"
                    style={{
                      animation: 'pulse-ring 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                    }}
                  />
                  <circle
                    cx="160"
                    cy="60"
                    r="30"
                    fill="none"
                    stroke="#12A594"
                    strokeWidth="2"
                    opacity="0.2"
                    style={{
                      animation: 'pulse-ring 1.5s cubic-bezier(0.4, 0, 0.6, 1) 0.3s infinite'
                    }}
                  />
                </>
              )}
            </svg>
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
        @keyframes pulse-ring {
          0% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default VapiWidget;
