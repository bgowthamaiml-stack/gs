import React, { useState } from 'react';
import { Mic, MicOff, Volume2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';
import { DEMO_SERVICES } from '../data/mockData';
import type { ServiceItem } from '../types';

interface TeluguVoiceAssistantProps {
  onSelectService: (service: ServiceItem) => void;
}

const SAMPLE_COMMANDS = [
  { te: 'నాకు ఎలక్ట్రీషియన్ కావాలి.', serviceId: 's1', label: 'Electrician' },
  { te: 'మా ఇంటికి ప్లంబర్ కావాలి.', serviceId: 's2', label: 'Plumber' },
  { te: 'నా పొలానికి ట్రాక్టర్ కావాలి.', serviceId: 's9', label: 'Tractor' },
  { te: 'మా ఊరిలో ఏసీ రిపేర్ కావాలి.', serviceId: 's5', label: 'AC Repair' },
];

export const TeluguVoiceAssistant: React.FC<TeluguVoiceAssistantProps> = ({
  onSelectService,
}) => {
  const { language } = useApp();
  const t = translations[language];
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [matchedService, setMatchedService] = useState<ServiceItem | null>(null);
  const [speechError, setSpeechError] = useState('');

  const matchCommand = (text: string) => {
    const lower = text.toLowerCase();
    if (lower.includes('ఎలక్ట్రీషియన్') || lower.includes('electric')) {
      return DEMO_SERVICES.find((s) => s.id === 's1') || null;
    }
    if (lower.includes('ప్లంబర్') || lower.includes('plumb')) {
      return DEMO_SERVICES.find((s) => s.id === 's2') || null;
    }
    if (lower.includes('ట్రాక్టర్') || lower.includes('tractor')) {
      return DEMO_SERVICES.find((s) => s.id === 's9') || null;
    }
    if (lower.includes('ఏసీ') || lower.includes('ac')) {
      return DEMO_SERVICES.find((s) => s.id === 's5') || null;
    }
    return DEMO_SERVICES[0];
  };

  const startListening = () => {
    setSpeechError('');
    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechError('Browser speech recognition not supported. Tap a Telugu command below.');
      return;
    }

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const recognition = new (SpeechRecognition as any)();
      recognition.lang = 'te-IN';
      recognition.interimResults = false;
      setListening(true);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (event: any) => {
        const text = event.results[0][0].transcript;
        setTranscript(text);
        setMatchedService(matchCommand(text));
        setListening(false);
      };
      recognition.onerror = () => {
        setSpeechError('Could not capture voice. Please tap a sample command or search manually.');
        setListening(false);
      };
      recognition.onend = () => setListening(false);
      recognition.start();
    } catch {
      setSpeechError('Microphone unavailable. Use quick Telugu commands below.');
      setListening(false);
    }
  };

  const handleSampleClick = (te: string, serviceId: string) => {
    setTranscript(te);
    setSpeechError('');
    const svc = DEMO_SERVICES.find((s) => s.id === serviceId) || null;
    setMatchedService(svc);
  };

  return (
    <div className="bg-gradient-to-br from-emerald-900 to-emerald-800 text-white rounded-2xl p-4 shadow-md space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-sm sm:text-base flex items-center gap-1.5">
            <Volume2 className="w-4 h-4 text-amber-300" />
            {t.voiceAssistant}
          </h3>
          <p className="text-xs text-emerald-200">{t.voiceHint}</p>
        </div>
        <button
          onClick={startListening}
          className={`p-3.5 rounded-full shadow-lg transition shrink-0 ${
            listening
              ? 'bg-red-500 animate-pulse text-white'
              : 'bg-amber-400 hover:bg-amber-300 text-emerald-950'
          }`}
          aria-label="Start Telugu Voice Assistant"
        >
          {listening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>
      </div>

      {/* Quick Telugu Command Chips */}
      <div className="flex flex-wrap gap-1.5">
        {SAMPLE_COMMANDS.map((cmd) => (
          <button
            key={cmd.serviceId}
            onClick={() => handleSampleClick(cmd.te, cmd.serviceId)}
            className="text-[11px] bg-emerald-950/50 hover:bg-emerald-950/80 border border-emerald-700/70 px-2.5 py-1 rounded-full text-emerald-100 transition"
          >
            "{cmd.te}"
          </button>
        ))}
      </div>

      {speechError && <p className="text-xs text-amber-200">{speechError}</p>}

      {transcript && matchedService && (
        <div className="bg-white text-stone-900 rounded-xl p-3 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] text-stone-500 truncate">Heard: "{transcript}"</p>
            <p className="text-xs font-bold text-emerald-900">
              Matched: {language === 'te' ? matchedService.nameTe : matchedService.name} (₹
              {matchedService.basePrice})
            </p>
          </div>
          <button
            onClick={() => onSelectService(matchedService)}
            className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1 shrink-0"
          >
            Book <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
