import { AudioRecorder } from './AudioRecorder';
import { supabase } from '@/integrations/supabase/client';

export class RealtimeChat {
  private pc: RTCPeerConnection | null = null;
  private dc: RTCDataChannel | null = null;
  private audioEl: HTMLAudioElement;
  private recorder: AudioRecorder | null = null;

  constructor(private onMessage: (message: any) => void) {
    this.audioEl = document.createElement("audio");
    this.audioEl.autoplay = true;
    this.audioEl.muted = false;
    // @ts-ignore
    this.audioEl.playsInline = true;
    try {
      if (typeof document !== 'undefined' && !document.body.contains(this.audioEl)) {
        this.audioEl.style.display = 'none';
        document.body.appendChild(this.audioEl);
      }
    } catch {}

  }

  async init() {
    try {
      console.log("Initializing Realtime Chat...");
      
      // Get ephemeral token from our edge function
      const { data, error } = await supabase.functions.invoke("realtime-token");
      
      if (error) {
        console.error("Error getting token:", error);
        throw error;
      }
      
      if (!data?.client_secret?.value) {
        throw new Error("Failed to get ephemeral token");
      }

      const EPHEMERAL_KEY = data.client_secret.value;
      console.log("Got ephemeral token");

      // Create peer connection
      this.pc = new RTCPeerConnection();

      // Ensure we can send and receive audio with the model
      this.pc.addTransceiver("audio", { direction: "sendrecv" });

      // Configure audio element for autoplay on mobile
      this.audioEl.muted = false;
      // @ts-ignore - playsInline not in TS DOM typings in some targets
      this.audioEl.playsInline = true;

      // Set up remote audio
      this.pc.ontrack = e => {
        console.log("Received remote audio track");
        this.audioEl.srcObject = e.streams[0];
        // Try to play in case browser blocks autoplay until user gesture
        this.audioEl.play().catch(() => {});
      };

      // Add local audio track
      const ms = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.pc.addTrack(ms.getTracks()[0]);
      console.log("Added local audio track");

      // Set up data channel
      this.dc = this.pc.createDataChannel("oai-events");
      this.dc.onopen = () => {
        console.log("Data channel open");
      };
      
      let sessionConfigured = false;
      
      this.dc.addEventListener("message", async (e) => {
        const event = JSON.parse(e.data);
        console.log("Received event:", event.type);
        
        // Handle transcription failures gracefully
        if (event.type === 'conversation.item.input_audio_transcription.failed') {
          console.warn("Transcription failed:", event.error);
          const errorMsg = event.error?.message || 'Unknown transcription error';
          
          // If rate limited, notify but continue - user can still speak
          if (errorMsg.includes('429')) {
            console.warn("Rate limit hit on transcription, but continuing conversation...");
            this.onMessage({
              type: 'transcription_rate_limit',
              message: 'Transcription temporarily unavailable due to rate limits, but audio conversation continues.'
            });
          } else {
            // For other errors, notify user but continue
            this.onMessage({
              type: 'transcription_error',
              message: 'Audio transcription failed, but audio conversation continues.'
            });
          }
        }
        
        // Send session configuration after session is created
        if (event.type === 'session.created' && !sessionConfigured) {
          console.log("Session created, sending configuration...");
          sessionConfigured = true;
          
          const sessionConfig = {
            type: 'session.update',
            session: {
              modalities: ['text', 'audio'],
              instructions: 'You are an Emergency Veterinary AI Assistant. Provide immediate first aid guidance, assess the situation, and recommend whether immediate vet visit is needed. Be concise and clear. Ask one question at a time.',
              voice: 'sage',
              input_audio_format: 'pcm16',
              output_audio_format: 'pcm16',
              input_audio_transcription: {
                model: 'whisper-1'
              },
              turn_detection: {
                type: 'server_vad',
                threshold: 0.5,
                prefix_padding_ms: 300,
                silence_duration_ms: 1000
              },
              temperature: 0.8
            }
          };
          
          this.dc?.send(JSON.stringify(sessionConfig));
          console.log("Session configuration sent");

          // Start recording ONLY after session is configured
          this.recorder = new AudioRecorder((audioData) => {
            if (this.dc?.readyState === 'open') {
              this.dc.send(JSON.stringify({
                type: 'input_audio_buffer.append',
                audio: this.encodeAudioData(audioData)
              }));
            }
          });
          await this.recorder.start();
          console.log("Audio recording started");

          // Kick off assistant greeting so users know it's connected
          this.dc?.send(JSON.stringify({
            type: 'conversation.item.create',
            item: {
              type: 'message',
              role: 'user',
              content: [
                { type: 'input_text', text: 'Please greet me briefly and ask me to describe my pet emergency.' }
              ]
            }
          }));
          this.dc?.send(JSON.stringify({ type: 'response.create' }));
          console.log("Requested initial assistant greeting and response");
        }
        // After user finishes speaking, ask the model to respond
        if (event.type === 'conversation.item.input_audio_transcription.completed' || event.type === 'input_audio_buffer.speech_stopped') {
          if (this.dc?.readyState === 'open') {
            this.dc.send(JSON.stringify({ type: 'response.create' }));
            console.log('Requested response after user speech');
          }
        }
        
        this.onMessage(event);
      });

      // Create and set local description
      const offer = await this.pc.createOffer();
      await this.pc.setLocalDescription(offer);
      console.log("Created offer, waiting for ICE gathering to complete...");

      await this.waitForIceGatheringComplete();

      const localDescription = this.pc.localDescription;
      if (!localDescription) {
        throw new Error("Failed to obtain local description with ICE candidates");
      }

      // Connect to OpenAI's Realtime API
      const baseUrl = "https://api.openai.com/v1/realtime";
      const model = "gpt-4o-realtime-preview-2024-12-17";
      const sdpResponse = await fetch(`${baseUrl}?model=${model}`, {
        method: "POST",
        body: localDescription.sdp,
        headers: {
          Authorization: `Bearer ${EPHEMERAL_KEY}`,
          "Content-Type": "application/sdp"
        },
      });

      if (!sdpResponse.ok) {
        throw new Error(`Failed to connect to OpenAI: ${sdpResponse.status}`);
      }

      const answer = {
        type: "answer" as RTCSdpType,
        sdp: await sdpResponse.text(),
      };
      
      await this.pc.setRemoteDescription(answer);
      console.log("WebRTC connection established");

      // Recorder will start after session is configured (see 'session.created' handler)

    } catch (error) {
      console.error("Error initializing chat:", error);
      throw error;
    }
  }

  private encodeAudioData(float32Array: Float32Array): string {
    const int16Array = new Int16Array(float32Array.length);
    for (let i = 0; i < float32Array.length; i++) {
      const s = Math.max(-1, Math.min(1, float32Array[i]));
      int16Array[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    
    const uint8Array = new Uint8Array(int16Array.buffer);
    let binary = '';
    const chunkSize = 0x8000;
    
    for (let i = 0; i < uint8Array.length; i += chunkSize) {
      const chunk = uint8Array.subarray(i, Math.min(i + chunkSize, uint8Array.length));
      binary += String.fromCharCode.apply(null, Array.from(chunk));
    }
    
    return btoa(binary);
  }

  disconnect() {
    console.log("Disconnecting...");
    this.recorder?.stop();
    this.dc?.close();
    this.pc?.close();
  }

  private waitForIceGatheringComplete(): Promise<void> {
    if (!this.pc) {
      return Promise.resolve();
    }

    if (this.pc.iceGatheringState === "complete") {
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      let timeout: ReturnType<typeof setTimeout> | undefined;

      const complete = () => {
        if (timeout !== undefined) {
          clearTimeout(timeout);
        }
        resolve();
      };

      const checkState = () => {
        if (!this.pc) {
          complete();
          return;
        }

        if (this.pc.iceGatheringState === "complete") {
          this.pc.removeEventListener("icegatheringstatechange", checkState);
          complete();
        }
      };

      timeout = setTimeout(() => {
        this.pc?.removeEventListener("icegatheringstatechange", checkState);
        complete();
      }, 3000);

      this.pc.addEventListener("icegatheringstatechange", checkState);
      checkState();
    });
  }
}
