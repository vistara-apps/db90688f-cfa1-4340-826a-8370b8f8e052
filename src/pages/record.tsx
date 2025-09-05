import React, { useState, useEffect, useRef } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import AppShell from '@/components/AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal, ModalContent, ModalHeader, ModalTitle } from '@/components/ui/Modal';
import { cn, formatDuration } from '@/lib/utils';
import toast from 'react-hot-toast';

interface RecordingState {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
  startTime: Date | null;
  mediaType: 'audio' | 'video' | 'both';
  location: GeolocationPosition | null;
}

interface RecordingSettings {
  includeVideo: boolean;
  includeAudio: boolean;
  includeLocation: boolean;
  autoShare: boolean;
}

const RecordPage: React.FC = () => {
  const router = useRouter();
  const [recordingState, setRecordingState] = useState<RecordingState>({
    isRecording: false,
    isPaused: false,
    duration: 0,
    startTime: null,
    mediaType: 'both',
    location: null,
  });
  
  const [settings, setSettings] = useState<RecordingSettings>({
    includeVideo: true,
    includeAudio: true,
    includeLocation: true,
    autoShare: false,
  });
  
  const [showSettings, setShowSettings] = useState(false);
  const [showStopConfirm, setShowStopConfirm] = useState(false);
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [recordedChunks, setRecordedChunks] = useState<Blob[]>([]);
  const [permissionsGranted, setPermissionsGranted] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Check permissions on component mount
  useEffect(() => {
    checkPermissions();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (mediaStream) {
        mediaStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Update duration timer
  useEffect(() => {
    if (recordingState.isRecording && !recordingState.isPaused) {
      intervalRef.current = setInterval(() => {
        setRecordingState(prev => ({
          ...prev,
          duration: prev.startTime ? Date.now() - prev.startTime.getTime() : 0,
        }));
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [recordingState.isRecording, recordingState.isPaused]);

  const checkPermissions = async () => {
    try {
      const constraints = {
        audio: settings.includeAudio,
        video: settings.includeVideo ? {
          facingMode: 'environment', // Use back camera by default
          width: { ideal: 1280 },
          height: { ideal: 720 },
        } : false,
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      stream.getTracks().forEach(track => track.stop()); // Stop immediately, just checking permissions
      setPermissionsGranted(true);
    } catch (error) {
      console.error('Permission denied:', error);
      setPermissionsGranted(false);
      toast.error('Camera and microphone permissions are required for recording');
    }
  };

  const getCurrentLocation = async (): Promise<GeolocationPosition | null> => {
    if (!settings.includeLocation || !navigator.geolocation) {
      return null;
    }

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        resolve,
        (error) => {
          console.error('Location error:', error);
          toast.error('Could not get location');
          resolve(null);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000,
        }
      );
    });
  };

  const startRecording = async () => {
    try {
      // Get location first
      const location = await getCurrentLocation();
      
      // Get media stream
      const constraints = {
        audio: settings.includeAudio,
        video: settings.includeVideo ? {
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 },
        } : false,
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      setMediaStream(stream);

      // Set up video preview
      if (videoRef.current && settings.includeVideo) {
        videoRef.current.srcObject = stream;
      }

      // Set up media recorder
      const recorder = new MediaRecorder(stream, {
        mimeType: 'video/webm;codecs=vp9,opus',
      });

      const chunks: Blob[] = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      recorder.onstop = () => {
        setRecordedChunks(chunks);
      };

      setMediaRecorder(recorder);
      recorder.start(1000); // Collect data every second

      const startTime = new Date();
      setRecordingState({
        isRecording: true,
        isPaused: false,
        duration: 0,
        startTime,
        mediaType: settings.includeVideo && settings.includeAudio ? 'both' : 
                   settings.includeVideo ? 'video' : 'audio',
        location,
      });

      toast.success('Recording started');
      
      // Vibrate if supported
      if (navigator.vibrate) {
        navigator.vibrate(200);
      }
    } catch (error) {
      console.error('Failed to start recording:', error);
      toast.error('Failed to start recording. Please check permissions.');
    }
  };

  const pauseRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.pause();
      setRecordingState(prev => ({ ...prev, isPaused: true }));
      toast('Recording paused');
    }
  };

  const resumeRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'paused') {
      mediaRecorder.resume();
      setRecordingState(prev => ({ ...prev, isPaused: false }));
      toast('Recording resumed');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
    }
    
    if (mediaStream) {
      mediaStream.getTracks().forEach(track => track.stop());
      setMediaStream(null);
    }

    setRecordingState(prev => ({
      ...prev,
      isRecording: false,
      isPaused: false,
    }));

    toast.success('Recording stopped');
    setShowStopConfirm(false);
    
    // Navigate to incident summary
    setTimeout(() => {
      router.push('/incidents/new');
    }, 1000);
  };

  const handleEmergencyStop = () => {
    stopRecording();
    // In a real app, this would trigger emergency protocols
    toast.error('Emergency stop activated');
  };

  return (
    <>
      <Head>
        <title>Record Incident - Citizen's Shield</title>
        <meta name="description" content="Record incidents with one-tap functionality" />
      </Head>

      <AppShell>
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-display text-text-primary mb-2">
              Record Incident
            </h1>
            <p className="text-body text-text-secondary">
              Document your encounter safely and securely
            </p>
          </div>

          {/* Recording Status */}
          <Card className={cn(
            'text-center',
            recordingState.isRecording && 'ring-2 ring-error-500 bg-error-500/5'
          )}>
            <CardContent className="p-8">
              {recordingState.isRecording ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-center space-x-2">
                    <div className={cn(
                      'w-3 h-3 rounded-full',
                      recordingState.isPaused ? 'bg-warning-500' : 'bg-error-500 animate-pulse'
                    )} />
                    <span className="text-heading font-semibold">
                      {recordingState.isPaused ? 'PAUSED' : 'RECORDING'}
                    </span>
                  </div>
                  
                  <div className="text-3xl font-mono text-primary">
                    {formatDuration(Math.floor(recordingState.duration / 1000))}
                  </div>
                  
                  {recordingState.location && (
                    <div className="text-caption text-text-secondary">
                      📍 Location captured
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-16 h-16 mx-auto bg-error-500 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-heading font-semibold mb-2">Ready to Record</h2>
                    <p className="text-caption text-text-secondary">
                      Tap the record button to start documenting
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Video Preview */}
          {settings.includeVideo && mediaStream && (
            <Card>
              <CardContent className="p-4">
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  className="w-full rounded-lg bg-black"
                  style={{ aspectRatio: '16/9' }}
                />
              </CardContent>
            </Card>
          )}

          {/* Recording Controls */}
          <div className="flex justify-center space-x-4">
            {!recordingState.isRecording ? (
              <>
                <Button
                  variant="recorder"
                  size="xl"
                  onClick={startRecording}
                  disabled={!permissionsGranted}
                  className="w-20 h-20 rounded-full"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" />
                  </svg>
                </Button>
                
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setShowSettings(true)}
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Settings
                </Button>
              </>
            ) : (
              <div className="flex space-x-4">
                {recordingState.isPaused ? (
                  <Button
                    variant="success"
                    size="lg"
                    onClick={resumeRecording}
                    className="w-16 h-16 rounded-full"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <polygon points="5,3 19,12 5,21" />
                    </svg>
                  </Button>
                ) : (
                  <Button
                    variant="warning"
                    size="lg"
                    onClick={pauseRecording}
                    className="w-16 h-16 rounded-full"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <rect x="6" y="4" width="4" height="16" />
                      <rect x="14" y="4" width="4" height="16" />
                    </svg>
                  </Button>
                )}
                
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setShowStopConfirm(true)}
                  className="w-16 h-16 rounded-full"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="6" y="6" width="12" height="12" />
                  </svg>
                </Button>
                
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={handleEmergencyStop}
                  className="w-16 h-16 rounded-full border-2 border-error-500 text-error-500 hover:bg-error-500 hover:text-white"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </Button>
              </div>
            )}
          </div>

          {/* Quick Tips */}
          {!recordingState.isRecording && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Recording Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-caption text-text-secondary">
                  <li>• Keep your device steady and pointed toward the interaction</li>
                  <li>• Announce that you are recording (if safe to do so)</li>
                  <li>• Stay calm and avoid interfering with the encounter</li>
                  <li>• The app will automatically capture your location</li>
                  <li>• Recording continues even if the screen locks</li>
                </ul>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Settings Modal */}
        <Modal
          isOpen={showSettings}
          onClose={() => setShowSettings(false)}
          title="Recording Settings"
          size="md"
        >
          <ModalContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Include Video</label>
                <input
                  type="checkbox"
                  checked={settings.includeVideo}
                  onChange={(e) => setSettings(prev => ({ ...prev, includeVideo: e.target.checked }))}
                  className="rounded"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Include Audio</label>
                <input
                  type="checkbox"
                  checked={settings.includeAudio}
                  onChange={(e) => setSettings(prev => ({ ...prev, includeAudio: e.target.checked }))}
                  className="rounded"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Include Location</label>
                <input
                  type="checkbox"
                  checked={settings.includeLocation}
                  onChange={(e) => setSettings(prev => ({ ...prev, includeLocation: e.target.checked }))}
                  className="rounded"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Auto-share after recording</label>
                <input
                  type="checkbox"
                  checked={settings.autoShare}
                  onChange={(e) => setSettings(prev => ({ ...prev, autoShare: e.target.checked }))}
                  className="rounded"
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-2 mt-6">
              <Button variant="secondary" onClick={() => setShowSettings(false)}>
                Cancel
              </Button>
              <Button onClick={() => { setShowSettings(false); checkPermissions(); }}>
                Save Settings
              </Button>
            </div>
          </ModalContent>
        </Modal>

        {/* Stop Confirmation Modal */}
        <Modal
          isOpen={showStopConfirm}
          onClose={() => setShowStopConfirm(false)}
          title="Stop Recording?"
          size="sm"
        >
          <ModalContent>
            <p className="text-text-secondary mb-4">
              Are you sure you want to stop recording? This will save your incident and 
              take you to the summary page.
            </p>
            
            <div className="flex justify-end space-x-2">
              <Button variant="secondary" onClick={() => setShowStopConfirm(false)}>
                Continue Recording
              </Button>
              <Button variant="primary" onClick={stopRecording}>
                Stop & Save
              </Button>
            </div>
          </ModalContent>
        </Modal>
      </AppShell>
    </>
  );
};

export default RecordPage;

