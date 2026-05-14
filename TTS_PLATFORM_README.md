# 🎙️ SpeechAI - Advanced Text-to-Speech Platform

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-brightgreen)](https://nodejs.org/)
[![Python](https://img.shields.io/badge/Python-3.10%2B-blue)](https://www.python.org/)

A modern, full-stack Text-to-Speech (TTS) platform inspired by ElevenLabs, featuring advanced 3D visualizations with Three.js, real-time audio processing, and seamless integration with Fish-Speech models.

## ✨ Features

### Frontend
- **Modern React Interface** - Built with React 19, Vite, and TypeScript
- **3D Audio Visualizations** - Real-time particle effects and waveform visualizations using Three.js
- **50+ AI Voices** - Wide selection of natural-sounding voices with fine-tuned controls
- **Advanced Voice Controls**
  - Stability and similarity boost sliders
  - Emotional style selection
  - Speaker boost enhancement
- **Multiple Export Formats** - MP3, WAV, and more
- **Voice Library** - Browse, preview, and favorite voices
- **User Dashboard** - Track usage statistics and synthesis history
- **Responsive Design** - Optimized for desktop, tablet, and mobile
- **Dark Theme** - Eye-friendly interface with gradient accents

### Backend
- **FastAPI Server** - High-performance Python REST API
- **Fish-Speech Integration** - Leverages state-of-the-art TTS models
- **Batch Processing** - Synthesize multiple texts efficiently
- **Real-time Streaming** - Stream audio directly or download files
- **Auto Documentation** - OpenAPI/Swagger docs at `/docs`
- **CORS Enabled** - Ready for cross-origin requests

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- Python 3.10+
- 2GB+ RAM
- CUDA 11.8+ (optional, for GPU acceleration)

### Frontend Setup

```bash
cd awesome_webui

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173`

### Backend Setup

```bash
cd tools/server/tts_api

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start API server
python main.py
```

API Documentation: `http://localhost:8000/docs`

## 📁 Project Structure

```
fish-speech/
├── awesome_webui/                 # React Frontend
│   ├── src/
│   │   ├── pages/                # Page components
│   │   │   ├── Hero.tsx         # Landing page
│   │   │   ├── TextToSpeech.tsx # Main TTS interface
│   │   │   ├── VoiceLibrary.tsx # Voice browser
│   │   │   ├── Pricing.tsx      # Pricing page
│   │   │   └── Dashboard.tsx    # User dashboard
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Navbar.css
│   │   │   └── 3d/              # Three.js components
│   │   │       ├── AudioVisualizer.tsx
│   │   │       └── WaveformVisualizer.tsx
│   │   ├── styles/              # Component CSS
│   │   ├── App.tsx              # Main app with routing
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── .env.example
│
├── tools/server/tts_api/          # FastAPI Backend
│   ├── main.py                   # API server
│   ├── requirements.txt          # Python dependencies
│   └── .env.example
│
├── SETUP_GUIDE.md                 # Detailed setup guide
└── README.md                      # This file
```

## 🎨 UI Pages

### 1. **Home** (`/`)
Landing page with:
- Hero section with features
- Use cases showcase
- Pricing overview
- Call-to-action buttons

### 2. **Text-to-Speech** (`/text-to-speech`)
Main interface with:
- Rich text editor
- Voice selection grid
- Advanced voice controls
- Real-time waveform visualization
- Audio playback and download

### 3. **Voice Library** (`/voices`)
Browse voices with:
- Filter by gender, language, emotion
- Voice preview
- Favorite system
- Detailed voice information

### 4. **Pricing** (`/pricing`)
Subscription management:
- Three-tier pricing model
- Detailed feature comparison
- FAQ section
- Flexible billing (monthly/yearly)

### 5. **Dashboard** (`/dashboard`)
User analytics:
- Monthly usage statistics
- Weekly usage chart
- Voice usage analytics
- Recent syntheses history
- Account settings

## 🔌 API Endpoints

### Health & Info
```
GET /api/v1/health
GET /
```

### Voices
```
GET /api/v1/voices
GET /api/v1/voices/{voice_id}
```

### Text-to-Speech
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

### Batch Processing
```
POST /api/v1/tts/synthesize-batch
Content-Type: application/json

[
  {"text": "First", "voice_id": "nova"},
  {"text": "Second", "voice_id": "echo"}
]
```

## 🎤 Available Voices

| Voice | Gender | Tone | Language |
|-------|--------|------|----------|
| **Alloy** | Neutral | Professional | English |
| **Echo** | Male | Warm | English |
| **Fable** | Male | Narrative | English |
| **Onyx** | Male | Deep | English |
| **Nova** | Female | Energetic | English |
| **Shimmer** | Female | Bright | English |

## ⚙️ Configuration

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000
VITE_DEBUG_MODE=false
VITE_ENABLE_3D_VISUALIZATION=true
```

### Backend (.env)
```env
FISH_SPEECH_MODEL_PATH=/path/to/models
CUDA_VISIBLE_DEVICES=0
LOG_LEVEL=INFO
```

## 📦 Dependencies

### Frontend
- react@19.2.0
- three@r128
- react-router-dom@6.20.0
- vite@7.3.1
- tailwindcss@4.2.1
- lucide-react@0.577.0

### Backend
- fastapi@0.104.1
- uvicorn@0.24.0
- torch@2.1.0
- numpy@1.24.3
- scipy@1.11.4
- soundfile@0.12.1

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

### Running with Docker

**Frontend:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY awesome_webui .
RUN npm install && npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

**Backend:**
```dockerfile
FROM python:3.10-slim
WORKDIR /app
COPY tools/server/tts_api .
RUN pip install -r requirements.txt
EXPOSE 8000
CMD ["python", "main.py"]
```

## 🎨 Design Highlights

### 3D Visualizations
- **AudioVisualizer**: Particle-based real-time audio response
- **WaveformVisualizer**: Smooth frequency domain visualization
- GPU-accelerated rendering with WebGL

### UI/UX
- Modern gradient color scheme (Blue-Purple)
- Smooth animations and transitions
- Responsive grid layouts
- Accessibility-first design

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| CORS errors | Check CORS config in backend `main.py` |
| Audio not playing | Check browser permissions and audio format support |
| 3D visualization not rendering | Update WebGL drivers, clear browser cache |
| Model not loading | Verify model paths in environment variables |
| High latency | Enable GPU acceleration, reduce batch size |

## 📊 Performance Optimization

### Frontend
- Lazy load 3D components
- Code splitting with React Router
- Memoization of heavy components
- Image optimization

### Backend
- GPU inference for faster synthesis
- Response caching with Redis (optional)
- Batch processing optimization
- Connection pooling

## 🚀 Deployment

### Frontend Options
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

### Backend Options
- AWS EC2
- Google Cloud Run
- Azure App Service
- DigitalOcean App Platform
- Railway.app

## 📝 License

This project is part of Fish-Speech and follows the same license.

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📧 Support

- Documentation: [SETUP_GUIDE.md](SETUP_GUIDE.md)
- Issues: GitHub Issues
- Discussions: GitHub Discussions

## 🎯 Roadmap

- [ ] Multi-language support
- [ ] Advanced voice cloning
- [ ] Real-time synthesis streaming
- [ ] Analytics dashboard improvements
- [ ] Mobile app
- [ ] Desktop client
- [ ] Plugin ecosystem

## 📚 References

- [Fish-Speech](https://github.com/fishaudio/fish-speech)
- [Three.js Documentation](https://threejs.org/docs/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)

---

**Version:** 1.0.0  
**Last Updated:** May 2026  
**Maintained by:** Development Team
