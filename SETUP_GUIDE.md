# SpeechAI - Full Stack TTS Platform Setup Guide

## 🎯 Project Overview

SpeechAI is an advanced, full-stack Text-to-Speech (TTS) platform with an ElevenLabs-like interface featuring:
- 3D audio visualizations using Three.js
- Real-time waveform visualization
- Multiple AI voices with fine controls
- Modern React frontend with Vite
- FastAPI backend for TTS synthesis
- Integration with Fish-Speech models

## 📋 Prerequisites

- Node.js 18+ 
- Python 3.10+
- npm or yarn
- CUDA 11.8+ (optional, for GPU acceleration)

## 🚀 Quick Start

### Frontend Setup

```bash
cd awesome_webui

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Backend Setup

```bash
cd tools/server/tts_api

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start API server
python main.py
```

The backend API will be available at `http://localhost:8000`
API documentation: `http://localhost:8000/docs`

## 📁 Project Structure

```
fish-speech/
├── awesome_webui/              # React frontend
│   ├── src/
│   │   ├── pages/             # Page components
│   │   │   ├── Hero.tsx       # Landing page
│   │   │   ├── TextToSpeech.tsx
│   │   │   └── VoiceLibrary.tsx
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   └── 3d/            # Three.js components
│   │   │       ├── AudioVisualizer.tsx
│   │   │       └── WaveformVisualizer.tsx
│   │   ├── styles/            # CSS files
│   │   └── App.tsx            # Main app with routing
│   ├── package.json
│   └── vite.config.ts
├── tools/
│   └── server/
│       └── tts_api/          # FastAPI backend
│           ├── main.py
│           └── requirements.txt
```

## 🎨 Frontend Features

### Pages

1. **Hero Page** (`/`)
   - Landing page with feature showcase
   - Pricing tiers
   - Use cases
   - Call-to-action

2. **Text-to-Speech** (`/text-to-speech`)
   - Main TTS interface
   - Voice selection
   - Advanced controls
   - Real-time waveform visualization
   - Audio playback and download

3. **Voice Library** (`/voices`)
   - Browse all available voices
   - Filter by gender, language, emotion
   - Voice preview
   - Favorite system

4. **Dashboard** (`/dashboard`)
   - User profile
   - Usage statistics
   - History

### 3D Components

#### AudioVisualizer
Particle-based 3D audio visualization using Three.js
- Real-time audio response
- Animated particles
- Lighting effects

#### WaveformVisualizer
Line-based waveform display
- Frequency data visualization
- Smooth animation
- Color customization

## 🔌 Backend API

### Endpoints

#### Health Check
```
GET /api/v1/health
```

#### Get Voices
```
GET /api/v1/voices
```

#### Synthesize Speech
```
POST /api/v1/tts/synthesize
Content-Type: application/json

{
  "text": "Hello world",
  "voice_id": "nova",
  "stability": 0.5,
  "similarity": 0.75,
  "style": "neutral",
  "speaker_boost": false,
  "output_format": "mp3"
}
```

Response: Audio file stream

#### Batch Synthesis
```
POST /api/v1/tts/synthesize-batch
Content-Type: application/json

[
  { "text": "First text", "voice_id": "nova" },
  { "text": "Second text", "voice_id": "echo" }
]
```

## 🎛️ Configuration

### Frontend Environment Variables
Create `.env` file in `awesome_webui/`:

```
VITE_API_URL=http://localhost:8000
VITE_API_KEY=your_api_key_here
```

### Backend Environment Variables
Create `.env` file in `tools/server/tts_api/`:

```
FISH_SPEECH_MODEL_PATH=/path/to/models
CUDA_VISIBLE_DEVICES=0
LOG_LEVEL=INFO
```

## 🎤 Available Voices

1. **Alloy** - Versatile and professional
2. **Echo** - Warm and engaging  
3. **Fable** - Narrative storyteller
4. **Onyx** - Deep and professional
5. **Nova** - Clear and energetic
6. **Shimmer** - Bright and friendly

## ⚙️ Advanced Configuration

### Voice Settings

**Stability (0.0 - 1.0)**
- Lower = More variability and emotion
- Higher = More consistent and stable

**Similarity Boost (0.0 - 1.0)**
- Controls how close the voice matches the reference

**Style**
- `neutral` - Standard speaking
- `formal` - Professional tone
- `casual` - Relaxed tone
- `energetic` - Excited tone

**Speaker Boost**
- Enhances voice prominence

## 🔧 Development

### Building for Production

**Frontend:**
```bash
cd awesome_webui
npm run build
```

Output: `dist/` folder

**Backend:**
```bash
cd tools/server/tts_api
pip install gunicorn
gunicorn -w 4 -u uvicorn.workers.UvicornWorker main:app
```

### Docker Deployment

**Frontend Dockerfile:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY awesome_webui .
RUN npm install && npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

**Backend Dockerfile:**
```dockerfile
FROM python:3.10-slim
WORKDIR /app
COPY tools/server/tts_api .
RUN pip install -r requirements.txt
EXPOSE 8000
CMD ["python", "main.py"]
```

## 📊 Performance Optimization

### Frontend
- Lazy load 3D components
- Memoize heavy components
- Code splitting with React Router
- Image optimization

### Backend
- GPU inference for faster synthesis
- Response caching
- Batch processing optimization
- Rate limiting

## 🐛 Troubleshooting

### CORS Issues
If frontend can't reach backend, ensure CORS is configured in `main.py`

### Audio Not Playing
- Check browser audio permissions
- Verify audio format support
- Check browser console for errors

### 3D Visualizer Not Rendering
- Update WebGL drivers
- Clear browser cache
- Check Three.js console errors

### Model Loading Issues
- Verify model paths in `.env`
- Check CUDA installation
- Ensure sufficient disk space

## 📚 Dependencies

### Frontend
- React 19.2.0
- Three.js r128
- React Router DOM 6.20.0
- Vite 7.3.1
- Tailwind CSS 4.2.1
- Lucide React 0.577.0

### Backend
- FastAPI 0.104.1
- Uvicorn 0.24.0
- PyTorch 2.1.0
- NumPy 1.24.3
- SoundFile 0.12.1
- SciPy 1.11.4

## 🚀 Deployment Options

### Frontend
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

### Backend
- AWS EC2
- Google Cloud Run
- Azure App Service
- DigitalOcean
- Heroku

## 📝 License

This project is part of Fish-Speech and follows the same license.

## 🤝 Contributing

Contributions welcome! Please follow the existing code style and include tests.

## 📧 Support

For issues and questions, please refer to the Fish-Speech repository.

---

**Last Updated:** May 2026
**Version:** 1.0.0
