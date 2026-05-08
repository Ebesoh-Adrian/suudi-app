import { useState, useEffect, useRef, useCallback } from 'react';
import { Audio } from 'expo-av';

export const useAudioPlayer = () => {
  const sound   = useRef<Audio.Sound | null>(null);
  const [isPlaying,  setIsPlaying]  = useState(false);
  const [duration,   setDuration]   = useState(0);
  const [position,   setPosition]   = useState(0);
  const [isLoaded,   setIsLoaded]   = useState(false);

  useEffect(() => {
    Audio.setAudioModeAsync({ playsInSilentModeIOS: true, staysActiveInBackground: false });
    return () => { sound.current?.unloadAsync(); };
  }, []);

  const load = useCallback(async (source: any) => {
    if (sound.current) await sound.current.unloadAsync();
    const { sound: s, status } = await Audio.Sound.createAsync(source, { shouldPlay: false }, (st) => {
      if (st.isLoaded) {
        setPosition(st.positionMillis);
        setDuration(st.durationMillis ?? 0);
        setIsPlaying(st.isPlaying);
        if (st.didJustFinish) setIsPlaying(false);
      }
    });
    sound.current = s;
    setIsLoaded(true);
    if (status.isLoaded) setDuration(status.durationMillis ?? 0);
  }, []);

  const play  = useCallback(async () => { await sound.current?.playAsync(); },  []);
  const pause = useCallback(async () => { await sound.current?.pauseAsync(); }, []);
  const toggle = useCallback(async () => { isPlaying ? await pause() : await play(); }, [isPlaying, play, pause]);
  const stop  = useCallback(async () => { await sound.current?.stopAsync(); setPosition(0); }, []);

  return { load, play, pause, toggle, stop, isPlaying, duration, position, isLoaded };
};
