import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Phone, Mic, MicOff } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";
import { useToast } from "@/hooks/use-toast";
import { RealtimeChat } from "@/utils/RealtimeChat";

export default function EmergencyAIVet() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState<string[]>([]);
  const chatRef = useRef<RealtimeChat | null>(null);

  const handleMessage = (event: any) => {
    console.log('Received message:', event.type);
    
    if (event.type === 'response.audio_transcript.delta') {
      setTranscript(prev => {
        const newTranscript = [...prev];
        if (newTranscript.length > 0 && newTranscript[newTranscript.length - 1].startsWith('AI: ')) {
          newTranscript[newTranscript.length - 1] += event.delta;
        } else {
          newTranscript.push('AI: ' + event.delta);
        }
        return newTranscript;
      });
    } else if (event.type === 'conversation.item.input_audio_transcription.completed') {
      setTranscript(prev => [...prev, 'You: ' + event.transcript]);
    } else if (event.type === 'response.audio.delta') {
      setIsSpeaking(true);
    } else if (event.type === 'response.audio.done') {
      setIsSpeaking(false);
    }
  };

  const startConversation = async () => {
    try {
      setIsLoading(true);
      chatRef.current = new RealtimeChat(handleMessage);
      await chatRef.current.init();
      setIsConnected(true);
      
      toast({
        title: "Connected",
        description: "AI Vet Assistant is ready. Start speaking to describe the emergency.",
      });
    } catch (error) {
      console.error('Error starting conversation:', error);
      toast({
        title: "Connection Error",
        description: error instanceof Error ? error.message : 'Failed to start AI assistant',
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const endConversation = () => {
    chatRef.current?.disconnect();
    setIsConnected(false);
    setIsSpeaking(false);
  };

  const callEmergency = () => {
    window.location.href = 'tel:911';
  };

  useEffect(() => {
    return () => {
      chatRef.current?.disconnect();
    };
  }, []);

  return (
    <AppLayout showBottomNav={false}>
      <div className="min-h-screen bg-gradient-to-b from-danger/5 to-background">
        {/* Header */}
        <div className="px-gutter py-4 bg-danger/10 border-b border-danger/20">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold text-danger">Emergency AI Vet</h1>
            <Button
              variant="secondary"
              size="sm"
              onClick={callEmergency}
              className="flex items-center gap-1"
            >
              <Phone className="w-4 h-4" />
              911
            </Button>
          </div>
          <p className="text-sm text-muted text-center">
            Get immediate AI-powered emergency guidance
          </p>
        </div>

        {/* Main Content */}
        <div className="px-gutter py-6 flex flex-col items-center justify-center min-h-[60vh]">
          {!isConnected ? (
            <div className="text-center space-y-6">
              <div className="w-32 h-32 mx-auto rounded-full bg-danger/10 flex items-center justify-center">
                <Mic className="w-16 h-16 text-danger" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2">Emergency AI Assistant</h2>
                <p className="text-text-body mb-4">
                  Connect with our AI vet assistant for immediate emergency guidance and first aid advice
                </p>
              </div>
              <Button
                onClick={startConversation}
                disabled={isLoading}
                size="lg"
                className="w-full max-w-xs"
              >
                {isLoading ? "Connecting..." : "Start Emergency Call"}
              </Button>
            </div>
          ) : (
            <div className="w-full max-w-2xl space-y-6">
              {/* Speaking Indicator */}
              <div className="flex items-center justify-center">
                <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all ${
                  isSpeaking 
                    ? 'bg-accent/20 animate-pulse' 
                    : 'bg-surface'
                }`}>
                  {isSpeaking ? (
                    <Mic className="w-16 h-16 text-accent animate-pulse" />
                  ) : (
                    <MicOff className="w-16 h-16 text-muted" />
                  )}
                </div>
              </div>

              {/* Status */}
              <div className="text-center">
                <p className="text-lg font-semibold">
                  {isSpeaking ? "AI is speaking..." : "Listening..."}
                </p>
                <p className="text-sm text-muted">
                  Describe your pet's emergency situation
                </p>
              </div>

              {/* Transcript */}
              {transcript.length > 0 && (
                <div className="bg-surface rounded-card p-4 max-h-64 overflow-y-auto space-y-2">
                  {transcript.map((line, index) => (
                    <p 
                      key={index} 
                      className={`text-sm ${
                        line.startsWith('You:') ? 'text-accent font-medium' : 'text-text-body'
                      }`}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <Button
                  onClick={endConversation}
                  variant="secondary"
                  className="flex-1"
                >
                  End Call
                </Button>
                <Button
                  onClick={() => navigate('/sos')}
                  variant="primary"
                  className="flex-1"
                >
                  Find Nearby Vets
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Emergency Info */}
        <div className="px-gutter pb-6">
          <div className="p-4 rounded-card bg-danger/5 border border-danger/20">
            <h3 className="font-bold text-sm mb-2 text-danger">Critical Emergency?</h3>
            <p className="text-xs text-text-body mb-3">
              If your pet is in life-threatening condition, call 911 or go directly to the nearest emergency animal hospital immediately.
            </p>
            <Button 
              variant="secondary" 
              size="sm" 
              className="w-full"
              onClick={callEmergency}
            >
              <Phone className="w-4 h-4" />
              Call Emergency Services
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
