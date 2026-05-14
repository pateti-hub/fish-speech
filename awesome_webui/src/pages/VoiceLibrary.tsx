import React, { useState } from 'react';
import { Volume2, Play, Download, Heart } from 'lucide-react';
import '../styles/VoiceLibrary.css';

interface Voice {
  id: string;
  name: string;
  description: string;
  gender: string;
  age: string;
  language: string;
  emotion: string;
  preview: string;
  accent: string;
  rating: number;
  samples: number;
}

const VoiceLibrary: React.FC = () => {
  const [selectedVoice, setSelectedVoice] = useState<Voice | null>(null);
  const [filterGender, setFilterGender] = useState<string>('all');
  const [filterLanguage, setFilterLanguage] = useState<string>('all');
  const [filterEmotion, setFilterEmotion] = useState<string>('all');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const voices: Voice[] = [
    {
      id: 'alloy',
      name: 'Alloy',
      description: 'Versatile and professional',
      gender: 'neutral',
      age: 'adult',
      language: 'en',
      emotion: 'neutral',
      preview: '/audio/alloy.mp3',
      accent: 'neutral',
      rating: 4.8,
      samples: 1250,
    },
    {
      id: 'echo',
      name: 'Echo',
      description: 'Warm and engaging',
      gender: 'male',
      age: 'adult',
      language: 'en',
      emotion: 'warm',
      preview: '/audio/echo.mp3',
      accent: 'american',
      rating: 4.9,
      samples: 1100,
    },
    {
      id: 'fable',
      name: 'Fable',
      description: 'Narrative storyteller',
      gender: 'male',
      age: 'adult',
      language: 'en',
      emotion: 'storytelling',
      preview: '/audio/fable.mp3',
      accent: 'british',
      rating: 4.7,
      samples: 980,
    },
    {
      id: 'onyx',
      name: 'Onyx',
      description: 'Deep and professional',
      gender: 'male',
      age: 'adult',
      language: 'en',
      emotion: 'professional',
      preview: '/audio/onyx.mp3',
      accent: 'neutral',
      rating: 4.8,
      samples: 1420,
    },
    {
      id: 'nova',
      name: 'Nova',
      description: 'Clear and energetic',
      gender: 'female',
      age: 'adult',
      language: 'en',
      emotion: 'energetic',
      preview: '/audio/nova.mp3',
      accent: 'american',
      rating: 4.9,
      samples: 1580,
    },
    {
      id: 'shimmer',
      name: 'Shimmer',
      description: 'Bright and friendly',
      gender: 'female',
      age: 'adult',
      language: 'en',
      emotion: 'friendly',
      preview: '/audio/shimmer.mp3',
      accent: 'neutral',
      rating: 4.8,
      samples: 1330,
    },
  ];

  const filteredVoices = voices.filter((voice) => {
    if (filterGender !== 'all' && voice.gender !== filterGender) return false;
    if (filterLanguage !== 'all' && voice.language !== filterLanguage) return false;
    if (filterEmotion !== 'all' && voice.emotion !== filterEmotion) return false;
    return true;
  });

  const toggleFavorite = (voiceId: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(voiceId)) {
      newFavorites.delete(voiceId);
    } else {
      newFavorites.add(voiceId);
    }
    setFavorites(newFavorites);
  };

  return (
    <div className="voice-library">
      {/* Header */}
      <section className="library-header">
        <div className="header-content">
          <h1>Voice Library</h1>
          <p>Explore our collection of high-quality AI voices</p>
        </div>
      </section>

      {/* Content */}
      <section className="library-content">
        <div className="library-container">
          {/* Sidebar Filters */}
          <aside className="filters-sidebar">
            <div className="filter-section">
              <h3>Filters</h3>

              <div className="filter-group">
                <label>Gender</label>
                <select
                  value={filterGender}
                  onChange={(e) => setFilterGender(e.target.value)}
                >
                  <option value="all">All</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="neutral">Neutral</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Language</label>
                <select
                  value={filterLanguage}
                  onChange={(e) => setFilterLanguage(e.target.value)}
                >
                  <option value="all">All</option>
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="zh">Chinese</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Emotion/Style</label>
                <select
                  value={filterEmotion}
                  onChange={(e) => setFilterEmotion(e.target.value)}
                >
                  <option value="all">All</option>
                  <option value="neutral">Neutral</option>
                  <option value="warm">Warm</option>
                  <option value="energetic">Energetic</option>
                  <option value="professional">Professional</option>
                  <option value="storytelling">Storytelling</option>
                  <option value="friendly">Friendly</option>
                </select>
              </div>
            </div>

            {/* Stats */}
            <div className="stats-box">
              <div className="stat">
                <span className="label">Voices</span>
                <span className="value">{filteredVoices.length}</span>
              </div>
              <div className="stat">
                <span className="label">Languages</span>
                <span className="value">50+</span>
              </div>
              <div className="stat">
                <span className="label">Accents</span>
                <span className="value">100+</span>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="library-main">
            {/* Voices Grid */}
            <div className="voices-grid">
              {filteredVoices.map((voice) => (
                <VoiceCard
                  key={voice.id}
                  voice={voice}
                  isSelected={selectedVoice?.id === voice.id}
                  isFavorite={favorites.has(voice.id)}
                  onSelect={setSelectedVoice}
                  onFavorite={toggleFavorite}
                />
              ))}
            </div>

            {/* Voice Details Panel */}
            {selectedVoice && (
              <div className="voice-details">
                <div className="details-header">
                  <h2>{selectedVoice.name}</h2>
                  <button
                    className={`favorite-btn ${favorites.has(selectedVoice.id) ? 'favorited' : ''}`}
                    onClick={() => toggleFavorite(selectedVoice.id)}
                  >
                    <Heart size={20} fill={favorites.has(selectedVoice.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <p className="voice-description">{selectedVoice.description}</p>

                <div className="details-grid">
                  <div className="detail-item">
                    <span className="label">Gender</span>
                    <span className="value">{selectedVoice.gender}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Age</span>
                    <span className="value">{selectedVoice.age}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Language</span>
                    <span className="value">{selectedVoice.language}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Accent</span>
                    <span className="value">{selectedVoice.accent}</span>
                  </div>
                </div>

                <div className="rating-section">
                  <div className="rating">
                    <span className="stars">⭐ {selectedVoice.rating}</span>
                    <span className="samples">{selectedVoice.samples} samples</span>
                  </div>
                </div>

                <div className="actions">
                  <button className="action-btn primary">
                    <Play size={18} />
                    Play Sample
                  </button>
                  <button className="action-btn secondary">
                    <Download size={18} />
                    Use Voice
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </section>
    </div>
  );
};

interface VoiceCardProps {
  voice: Voice;
  isSelected: boolean;
  isFavorite: boolean;
  onSelect: (voice: Voice) => void;
  onFavorite: (voiceId: string) => void;
}

const VoiceCard: React.FC<VoiceCardProps> = ({ voice, isSelected, isFavorite, onSelect, onFavorite }) => (
  <div
    className={`voice-card ${isSelected ? 'selected' : ''}`}
    onClick={() => onSelect(voice)}
  >
    <div className="card-header">
      <div className="voice-icon">
        <Volume2 size={24} />
      </div>
      <button
        className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onFavorite(voice.id);
        }}
      >
        <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>
    </div>

    <h3 className="voice-name">{voice.name}</h3>
    <p className="voice-desc-short">{voice.description}</p>

    <div className="card-meta">
      <span className="badge">{voice.gender}</span>
      <span className="badge">{voice.emotion}</span>
    </div>

    <div className="card-footer">
      <span className="rating">⭐ {voice.rating}</span>
      <button className="play-btn">
        <Play size={16} />
      </button>
    </div>
  </div>
);

export default VoiceLibrary;
