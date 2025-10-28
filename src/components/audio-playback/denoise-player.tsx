'use client';
import { useState, useRef, useEffect } from 'react';
import { type DenoiseAudioPair } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Play, Loader2, ListMusic, AudioWaveform } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card } from '../ui/card';

function AudioRow({
  pair,
  isPlaying,
  isLoading,
  onPlay,
}: {
  pair: DenoiseAudioPair;
  isPlaying: boolean;
  isLoading: boolean;
  onPlay: () => void;
}) {
  const handleProcess = () => {
    onPlay();
  };

  return (
    <div
      className={cn(
        'flex items-center justify-between p-3 rounded-lg transition-colors',
        isPlaying ? 'bg-primary/20' : 'hover:bg-muted'
      )}
    >
      <div className="flex items-center gap-4">
        <AudioWaveform className="w-5 h-5 text-muted-foreground" />
        <div>
          <p className="font-semibold">{pair.title}</p>
          <p className="text-xs text-muted-foreground">Noisy Input Audio</p>
        </div>
      </div>
      <Button
        onClick={handleProcess}
        disabled={isLoading}
        variant={isPlaying ? 'secondary' : 'default'}
        size="sm"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Denoising...
          </>
        ) : isPlaying ? (
          'Playing...'
        ) : (
          'Start Denoising'
        )}
      </Button>
    </div>
  );
}

export function DenoisePlayer({ audioPairs }: { audioPairs: DenoiseAudioPair[] }) {
  const [activePairId, setActivePairId] = useState<string | null>(null);
  const [loadingPairId, setLoadingPairId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handlePlay = (pair: DenoiseAudioPair) => {
    if (loadingPairId) return;

    if (activePairId === pair.id && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setActivePairId(null);
        return;
    }

    setLoadingPairId(pair.id);
    setActivePairId(null);

    // Simulate processing time
    setTimeout(() => {
      setActivePairId(pair.id);
      setLoadingPairId(null);
    }, 2000); // 2-second loading simulation
  };

  useEffect(() => {
    if (activePairId && audioRef.current) {
        const activePair = audioPairs.find(p => p.id === activePairId);
        if (activePair) {
            audioRef.current.src = activePair.cleanUrl;
            audioRef.current.play().catch(e => console.error("Playback failed", e));
        }
    }
  }, [activePairId, audioPairs]);

  const handleAudioEnd = () => {
    setActivePairId(null);
  }

  return (
    <div className="space-y-2">
       <audio ref={audioRef} onEnded={handleAudioEnd} />
       <div className="border rounded-lg">
        {audioPairs.map((pair) => (
            <AudioRow
            key={pair.id}
            pair={pair}
            isPlaying={activePairId === pair.id}
            isLoading={loadingPairId === pair.id}
            onPlay={() => handlePlay(pair)}
            />
        ))}
      </div>
    </div>
  );
}
