import { useState, useEffect } from 'react';
import { Play, Square, Headphones, Volume2, Crosshair, Sparkles, Footprints, Zap, ArrowRight } from 'lucide-react';
import { SOUND_DEMO_TRACKS } from '../data/productData';
import { audioEngine } from '../utils/audioSynthesizer';
import { SoundDemoTrack } from '../types';

interface AudioDemoProps {
  onOpenCheckout: () => void;
}

export function AudioDemo({ onOpenCheckout }: AudioDemoProps) {
  const [activeTrack, setActiveTrack] = useState<SoundDemoTrack>(SOUND_DEMO_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [is71Surround, setIs71Surround] = useState(true);
  const [soundAngle, setSoundAngle] = useState(0);
  const [radarStep, setRadarStep] = useState(0);

  useEffect(() => {
    return () => {
      audioEngine.stop();
    };
  }, []);

  const handleTogglePlay = (track: SoundDemoTrack) => {
    if (isPlaying && activeTrack.id === track.id) {
      audioEngine.stop();
      setIsPlaying(false);
    } else {
      setActiveTrack(track);
      setIsPlaying(true);
      audioEngine.playTrack(track.id, is71Surround, (angle, step) => {
        setSoundAngle(angle);
        setRadarStep(step);
      });
    }
  };

  const handleModeSwitch = (enable71: boolean) => {
    setIs71Surround(enable71);
    audioEngine.setSurroundMode(enable71);
  };

  const getTrackIcon = (iconName: string) => {
    switch (iconName) {
      case 'Footprints':
        return <Footprints className="w-5 h-5" />;
      case 'Crosshair':
        return <Crosshair className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  // Calculate coordinates for radar 3D sound dot
  const radarRad = (soundAngle * Math.PI) / 180;
  const radarRadius = 80;
  const dotX = 110 + radarRadius * Math.cos(radarRad);
  const dotY = 110 + radarRadius * Math.sin(radarRad);

  return (
    <section id="sound-demo" className="py-24 bg-[#080808] relative overflow-hidden border-y border-[#ff0000]/30">
      {/* Background Watermark & Halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-[#ff0000]/10 rounded-full pointer-events-none animate-pulse" />
      <div className="absolute top-0 right-0 pointer-events-none opacity-[0.03] select-none">
        <span className="text-[18rem] font-black italic uppercase text-white font-['Chakra_Petch'] leading-none">
          AUDIO
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 text-[#ff0000] text-xs font-bold font-['Chakra_Petch'] uppercase tracking-[0.4em]">
            <div className="w-2 h-2 bg-[#ff0000] rotate-45" />
            <span>Laboratório de Áudio Espacial 7.1</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white font-['Chakra_Petch']">
            PRECISÃO <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ff0000' }}>ACÚSTICA</span> TOTAL
          </h2>

          <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Coloque seus fones de ouvido e sinta a diferença instantânea entre o áudio stereo genérico e o motor posicional <strong className="text-white">Redragon 7.1 DSP</strong>.
          </p>
          
          <div className="inline-flex items-center gap-2 text-xs bg-black text-white px-4 py-2 border border-[#ff0000]/40 font-mono">
            <Headphones className="w-4 h-4 text-[#ff0000]" />
            <span>RECOMENDADO: <strong>USE QUALQUER FONE DE OUVIDO</strong> PARA OUVIR A SIMULAÇÃO 3D</span>
          </div>
        </div>

        {/* Interactive Audio Console Card */}
        <div className="bg-gradient-to-br from-[#141414] to-[#0a0a0a] border-l-4 border-[#ff0000] border-y border-r border-white/10 p-6 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side: Track Selector & DSP Mode Switcher */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Mode Comparison Switcher */}
              <div className="bg-black p-2 border border-white/15 flex flex-col sm:flex-row gap-2">
                <button
                  onClick={() => handleModeSwitch(true)}
                  id="sound-mode-71-btn"
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 font-black uppercase italic tracking-wider text-xs sm:text-sm transition-all cursor-pointer ${
                    is71Surround
                      ? 'bg-[#ff0000] text-white shadow-lg shadow-red-950'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>Modo Redragon 7.1 Virtual (DSP)</span>
                </button>

                <button
                  onClick={() => handleModeSwitch(false)}
                  id="sound-mode-stereo-btn"
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 font-black uppercase italic tracking-wider text-xs sm:text-sm transition-all cursor-pointer ${
                    !is71Surround
                      ? 'bg-white/15 text-white border border-white/30'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>Modo Stereo Convencional</span>
                </button>
              </div>

              {/* Status indicator */}
              <div className="flex items-center justify-between text-xs px-1">
                <span className="text-gray-400 font-mono text-[11px] uppercase tracking-wider">
                  Processamento DSP: <strong className={is71Surround ? 'text-[#ff0000] font-mono' : 'text-zinc-500 font-mono'}>
                    {is71Surround ? '✓ Palco 360° + Drivers 53mm Ativados' : '— Sem Espacialização (Stereo Comum)'}
                  </strong>
                </span>
                {isPlaying && (
                  <span className="flex items-center gap-1.5 text-[#ff0000] font-mono font-bold animate-pulse text-[11px]">
                    <span className="w-2 h-2 bg-[#ff0000] rotate-45" />
                    REPRODUZINDO SIMULAÇÃO
                  </span>
                )}
              </div>

              {/* Track Selection Cards */}
              <div className="space-y-3">
                {SOUND_DEMO_TRACKS.map((track) => {
                  const isCurrent = activeTrack.id === track.id;
                  const isCurrentPlaying = isCurrent && isPlaying;

                  return (
                    <div
                      key={track.id}
                      onClick={() => handleTogglePlay(track)}
                      id={`audio-track-${track.id}`}
                      className={`p-4 border transition-all cursor-pointer flex items-start sm:items-center justify-between gap-4 ${
                        isCurrentPlaying
                          ? 'bg-[#ff0000]/10 border-[#ff0000] border-l-4'
                          : 'bg-black/60 border-white/10 hover:border-white/30 hover:bg-black/80'
                      }`}
                    >
                      <div className="flex items-start sm:items-center gap-3.5">
                        <div
                          className={`w-11 h-11 flex items-center justify-center shrink-0 transition-all ${
                            isCurrentPlaying
                              ? 'bg-[#ff0000] text-white shadow-lg shadow-red-900'
                              : 'bg-white/5 text-gray-400 border border-white/10'
                          }`}
                        >
                          {isCurrentPlaying ? <Square className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm sm:text-base font-black text-white uppercase italic tracking-wider font-['Chakra_Petch']">
                              {track.title}
                            </h4>
                            <span className="text-[10px] px-2 py-0.5 bg-white/10 text-gray-300 font-mono uppercase tracking-wider">
                              {track.scenario}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400 mt-1 max-w-xl leading-relaxed">
                            {track.description}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-xs font-mono font-black text-[#ff0000] tracking-widest hidden sm:block">
                        {isCurrentPlaying ? 'PARAR' : 'TESTAR'}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Right side: 3D Sound Radar & Spectrum Visualizer */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-black border border-white/10 relative">
              
              <div className="text-xs font-mono uppercase tracking-widest text-[#ff0000] mb-5 flex items-center gap-2 font-bold">
                <Crosshair className="w-4 h-4 text-[#ff0000]" />
                <span>Radar Posicional 360°</span>
              </div>

              {/* 3D Sound Radar Canvas UI */}
              <div className="relative w-[220px] h-[220px] rounded-full border border-[#ff0000]/40 flex items-center justify-center bg-[#050505] shadow-inner shadow-black">
                
                {/* Concentric rings */}
                <div className="absolute w-[160px] h-[160px] rounded-full border border-[#ff0000]/20" />
                <div className="absolute w-[100px] h-[100px] rounded-full border border-[#ff0000]/20" />
                <div className="absolute w-full h-[1px] bg-[#ff0000]/20" />
                <div className="absolute h-full w-[1px] bg-[#ff0000]/20" />

                {/* Radar Sweep Line when playing */}
                {isPlaying && (
                  <div
                    className="absolute top-0 left-0 w-full h-full rounded-full origin-center pointer-events-none"
                    style={{
                      transform: `rotate(${soundAngle}deg)`,
                      background: 'conic-gradient(from 0deg, rgba(255,0,0,0.5) 0deg, transparent 60deg)',
                    }}
                  />
                )}

                {/* Player Center Avatar */}
                <div className="w-12 h-12 rotate-45 bg-[#ff0000] flex items-center justify-center z-10 text-white shadow-xl shadow-red-600/40">
                  <Headphones className="w-6 h-6 text-black -rotate-45" />
                </div>

                {/* Dynamic Sound Source Position Dot */}
                {isPlaying && (
                  <div
                    className="absolute w-4 h-4 -ml-2 -mt-2 rotate-45 bg-[#ff0000] shadow-[0_0_20px_#ff0000] z-20 flex items-center justify-center transition-all duration-75"
                    style={{
                      left: `${dotX}px`,
                      top: `${dotY}px`,
                    }}
                  >
                    <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                  </div>
                )}

                {/* Direction indicators */}
                <span className="absolute top-2 text-[9px] font-mono text-gray-500 font-bold tracking-widest">FRENTE</span>
                <span className="absolute bottom-2 text-[9px] font-mono text-gray-500 font-bold tracking-widest">ATRÁS</span>
                <span className="absolute left-2 text-[9px] font-mono text-gray-500 font-bold tracking-widest">ESQ</span>
                <span className="absolute right-2 text-[9px] font-mono text-gray-500 font-bold tracking-widest">DIR</span>
              </div>

              {/* Spectrum Equalizer Bars */}
              <div className="w-full mt-6 space-y-2">
                <div className="flex justify-between text-[10px] font-mono text-gray-500 uppercase tracking-wider">
                  <span>Sub-Graves</span>
                  <span>Voz ClearVoice</span>
                  <span>Agudos/Passos</span>
                </div>
                <div className="flex items-end justify-between gap-1 h-12 bg-[#050505] p-2 border border-white/10">
                  {[...Array(24)].map((_, i) => {
                    const heightPercent = isPlaying
                      ? Math.min(100, Math.max(15, Math.sin(radarStep * 0.5 + i * 0.4) * 40 + (is71Surround ? 55 : 30)))
                      : 10;
                    return (
                      <div
                        key={i}
                        className={`flex-1 transition-all duration-150 ${
                          is71Surround
                            ? 'bg-[#ff0000]'
                            : 'bg-zinc-700'
                        }`}
                        style={{ height: `${heightPercent}%` }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Direct Buy Trigger from demo */}
              <button
                onClick={onOpenCheckout}
                id="audio-demo-cta-btn"
                className="mt-6 w-full bg-[#ff0000] hover:bg-white hover:text-black text-white font-black uppercase italic tracking-widest py-4 px-4 text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-950 transition-all cursor-pointer"
              >
                <span>QUERO ESSA VANTAGEM NO MEU JOGO</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
