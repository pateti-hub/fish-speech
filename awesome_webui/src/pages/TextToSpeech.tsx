import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Download, Copy, Settings, Volume2, Zap } from 'lucide-react';
import AudioVisualizer from '../components/3d/AudioVisualizer';
import WaveformVisualizer from '../components/3d/WaveformVisualizer';
import '../styles/TextToSpeech.css';

interface VoiceSettings {
  voiceId: string;
  stability: number;
  similarity: number;
  style: string;
  speakerBoost: boolean;
}

const TextToSpeechPage: React.FC = () => {
  const [text, setText] = useState(
    'Welcome to our advanced text-to-speech platform. Powered by cutting-edge AI technology.'
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [voiceSettings, setVoiceSettings] = useState<VoiceSettings>({
    voiceId: 'default',
    stability: 0.5,
    similarity: 0.75,
    style: 'neutral',
    speakerBoost: false,
  });
  const [activeTab, setActiveTab] = useState<'voice' | 'advanced'>('voice');
  const audioRef = useRef<HTMLAudioElement>(null);
  const analyzerRef = useRef<AnalyserNode | null>(null);
  const [frequencyData, setFrequencyData] = useState<Uint8Array | undefined>();

  const voices = [
    { id: 'alloy', name: 'Alloy', description: 'Versatile voice' },
    { id: 'echo', name: 'Echo', description: 'Warm and engaging' },
    { id: 'fable', name: 'Fable', description: 'Narrative style' },
    { id: 'onyx', name: 'Onyx', description: 'Deep and professional' },
    { id: 'nova', name: 'Nova', description: 'Clear and energetic' },
    { id: 'shimmer', name: 'Shimmer', description: 'Bright and friendly' },
  ];

  const synthesize = async () => {
    if (!text.trim()) {
      alert('Please enter text to synthesize');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/v1/tts/synthesize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          voice_id: voiceSettings.voiceId,
          stability: voiceSettings.stability,
          similarity: voiceSettings.similarity,
          style: voiceSettings.style,
          speaker_boost: voiceSettings.speakerBoost,
        }),
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        setIsPlaying(true);
        
        // Play audio
        if (audioRef.current) {
          audioRef.current.src = url;
          audioRef.current.play();
        }
      } else {
        alert('Failed to synthesize speech');
      }
    } catch (error) {
      console.error('Error synthesizing speech:', error);
      alert('Error synthesizing speech: ' + (error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlayPause = () => {
    if (!audioRef.current || !audioUrl) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleDownload = () => {
    if (!audioUrl) return;
    const a = document.createElement('a');
    a.href = audioUrl;
    a.download = 'speech.mp3';
    a.click();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      alert('Text copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  useEffect(() => {
    if (!audioRef.current) return;

    // Setup Web Audio API for frequency visualization
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    analyserRef.current = analyser;

    const source = audioContext.createMediaElementAudioSource(audioRef.current);
    source.connect(analyser);
    analyser.connect(audioContext.destination);

    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    const updateFrequency = () => {
      if (isPlaying) {
        analyser.getByteFrequencyData(dataArray);
        setFrequencyData(new Uint8Array(dataArray));
        requestAnimationFrame(updateFrequency);
      }
    };

    if (isPlaying) {
      updateFrequency();
    }
  }, [isPlaying]);

  return (
    <div className="tts-page">
      {/* Hero Section with 3D */}
      <section className="tts-hero">
        <div className="hero-content">
          <h1 className="hero-title">Transform Text to Lifelike Speech</h1>
          <p className="hero-subtitle">
            Create natural-sounding voice-overs with our advanced AI-powered synthesis engine
          </p>
        </div>
        <div className="hero-visualizer">
          <AudioVisualizer isPlaying={isPlaying} audioData={frequencyData as any} />
        </div>
      </section>

      {/* Main Content */}
      <section className="tts-content">
        <div className="tts-container">
          {/* Left Panel - Text Input */}
          <div className="tts-panel input-panel">
            <div className="panel-header">
              <h2>Text Input</h2>
              <div className="panel-actions">
                <button 
                  className="action-btn" 
                  title="Copy text"
                  onClick={handleCopy}
                >
                  <Copy size={18} />
                </button>
              </div>
            </div>

            <textarea
              className="text-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text to synthesize..."
              maxLength={3000}
            />

            <div className="char-count">
              {text.length} / 3000 characters
            </div>

            {/* Voice Selection */}
            <div className="voice-section">
              <h3>Select Voice</h3>
              <div className="voice-grid">
                {voices.map((voice) => (
                  <div
                    key={voice.id}
                    className={`voice-card ${voiceSettings.voiceId === voice.id ? 'active' : ''}`}
                    onClick={() => setVoiceSettings({ ...voiceSettings, voiceId: voice.id })}
                  >
                    <div className="voice-icon">
                      <Volume2 size={24} />
                    </div>
                    <div className="voice-info">
                      <h4>{voice.name}</h4>
                      <p>{voice.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Settings Tabs */}
            <div className="settings-tabs">
              <button
                className={`tab ${activeTab === 'voice' ? 'active' : ''}`}
                onClick={() => setActiveTab('voice')}
              >
                Voice Settings
              </button>
              <button
                className={`tab ${activeTab === 'advanced' ? 'active' : ''}`}
                onClick={() => setActiveTab('advanced')}
              >
                Advanced
              </button>
            </div>

            {activeTab === 'voice' && (
              <div className="settings-panel">
                <div className="setting-item">
                  <label>Stability</label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={voiceSettings.stability}
                    onChange={(e) =>
                      setVoiceSettings({
                        ...voiceSettings,
                        stability: parseFloat(e.target.value),
                      })
                    }
                  />
                  <span>{(voiceSettings.stability * 100).toFixed(0)}%</span>
                </div>

                <div className="setting-item">
                  <label>Similarity Boost</label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={voiceSettings.similarity}
                    onChange={(e) =>
                      setVoiceSettings({
                        ...voiceSettings,
                        similarity: parseFloat(e.target.value),
                      })
                    }
                  />
                  <span>{(voiceSettings.similarity * 100).toFixed(0)}%</span>
                </div>

                <div className="setting-item">
                  <label>Style</label>
                  <select
                    value={voiceSettings.style}
                    onChange={(e) =>
                      setVoiceSettings({ ...voiceSettings, style: e.target.value })
                    }
                  >
                    <option value="neutral">Neutral</option>
                    <option value="formal">Formal</option>
                    <option value="casual">Casual</option>
                    <option value="energetic">Energetic</option>
                  </select>
                </div>

                <div className="setting-item checkbox">
                  <label>Speaker Boost</label>
                  <input
                    type="checkbox"
                    checked={voiceSettings.speakerBoost}
                    onChange={(e) =>
                      setVoiceSettings({
                        ...voiceSettings,
                        speakerBoost: e.target.checked,
                      })
                    }
                  />
                </div>
              </div>
            )}

            {activeTab === 'advanced' && (
              <div className="settings-panel">
                <div className="info-box">
                  <Zap size={18} />
                  <p>Advanced settings for fine-tuned audio control</p>
                </div>
              </div>
            )}

            {/* Generate Button */}
            <button
              className={`generate-btn ${isLoading ? 'loading' : ''}`}
              onClick={synthesize}
              disabled={isLoading || !text.trim()}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Generating...
                </>
              ) : (
                <>
                  <Zap size={20} />
                  Generate Speech
                </>
              )}
            </button>
          </div>

          {/* Right Panel - Playback */}
          <div className="tts-panel output-panel">
            <div className="panel-header">
              <h2>Playback</h2>
              {audioUrl && (
                <div className="panel-actions">
                  <button 
                    className="action-btn"
                    title="Download audio"
                    onClick={handleDownload}
                  >
                    <Download size={18} />
                  </button>
                </div>
              )}
            </div>

            {audioUrl ? (
              <>
                {/* Waveform Visualizer */}
                <div className="waveform-container">
                  <WaveformVisualizer
                    frequencyData={frequencyData}
                    isPlaying={isPlaying}
                    color="#0084ff"
                  />
                </div>

                {/* Audio Element */}
                <audio
                  ref={audioRef}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                />

                {/* Playback Controls */}
                <div className="playback-controls">
                  <button 
                    className="play-btn"
                    onClick={handlePlayPause}
                  >
                    {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                  </button>
                  <div className="playback-info">
                    <span className="status">
                      {isPlaying ? 'Playing...' : 'Ready'}
                    </span>
                  </div>
                </div>

                {/* Audio Stats */}
                <div className="audio-stats">
                  <div className="stat">
                    <span className="label">Format</span>
                    <span className="value">MP3</span>
                  </div>
                  <div className="stat">
                    <span className="label">Quality</span>
                    <span className="value">High</span>
                  </div>
                  <div className="stat">
                    <span className="label">Sample Rate</span>
                    <span className="value">44.1kHz</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <Volume2 size={48} />
                <h3>No audio generated yet</h3>
                <p>Synthesize text from the left panel to preview and download audio</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TextToSpeechPage;
