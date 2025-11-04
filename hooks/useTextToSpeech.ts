import { useState, useRef, useCallback, useEffect } from 'react';

const useTextToSpeech = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

    const play = useCallback((text: string) => {
        if (!window.speechSynthesis) {
            setError("Sorry, your browser doesn't support text-to-speech.");
            return;
        }

        if (isPlaying) {
            window.speechSynthesis.cancel();
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onstart = () => {
            setIsPlaying(true);
            setError(null);
        };
        utterance.onend = () => {
            setIsPlaying(false);
            utteranceRef.current = null;
        };
        utterance.onerror = (event) => {
            console.error("SpeechSynthesis Error:", event.error);
            setError("Sorry, could not play audio.");
            setIsPlaying(false);
        };
        
        utteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);

    }, [isPlaying]);

    const stop = useCallback(() => {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
        setIsPlaying(false);
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);


    return { play, stop, isPlaying, error };
};

export default useTextToSpeech;
