
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChatMessage } from '../types';
import { generateChatResponse, analyzeMealImage } from '../services/geminiService';
import useLocalStorage from '../hooks/useLocalStorage';
import { marked } from 'marked';
import { SparklesIcon, CameraIcon, PhotoIcon, SpeakerWaveIcon, StopCircleIcon } from './Icons';
import Spinner from './Spinner';
import ImageGenerator from './ImageGenerator';
import useTextToSpeech from '../hooks/useTextToSpeech';

const GeminiAssistant: React.FC = () => {
    const [history, setHistory] = useLocalStorage<ChatMessage[]>('chatHistory', []);
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [model, setModel] = useLocalStorage<'gemini-2.5-flash-lite' | 'gemini-2.5-flash' | 'gemini-2.5-pro'>('gemini-model', 'gemini-2.5-flash');
    const [grounding, setGrounding] = useLocalStorage<'search' | 'maps' | undefined>('grounding-option', undefined);
    const [showImageGenerator, setShowImageGenerator] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const chatEndRef = useRef<HTMLDivElement>(null);

    const { play, stop, isPlaying } = useTextToSpeech();

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [history, isLoading]);

    const handleSubmit = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!prompt.trim() || isLoading) return;

        const userMessage: ChatMessage = { role: 'user', parts: [{ text: prompt }] };
        setHistory(prev => [...prev, userMessage]);
        setIsLoading(true);
        setError('');
        const currentPrompt = prompt;
        setPrompt('');

        try {
            const { text, grounding: groundingData } = await generateChatResponse(history, currentPrompt, model, grounding);
            const modelMessage: ChatMessage = { role: 'model', parts: [{ text }], grounding: groundingData };
            setHistory(prev => [...prev, modelMessage]);
        } catch (err) {
            console.error("Error generating chat response:", err);
            setError("Sorry, I'm having trouble connecting. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsLoading(true);
        setError('');
        
        const reader = new FileReader();
        reader.onloadend = async () => {
            const base64String = (reader.result as string).split(',')[1];
            const mimeType = file.type;
            const userMessage: ChatMessage = { role: 'user', parts: [{ text: `[Image Uploaded: ${file.name}]` }] };
            setHistory(prev => [...prev, userMessage]);

            try {
                const analysis = await analyzeMealImage(base64String, mimeType);
                const modelMessage: ChatMessage = { role: 'model', parts: [{ text: analysis }] };
                setHistory(prev => [...prev, modelMessage]);
            } catch (err) {
                console.error("Error analyzing image:", err);
                setError("Sorry, I couldn't analyze the image. Please try again.");
            } finally {
                setIsLoading(false);
            }
        };
        reader.readAsDataURL(file);
    };

    const renderMessageContent = useCallback((message: ChatMessage) => {
        const htmlContent = marked.parse(message.parts[0].text);
        const handlePlay = (e: React.MouseEvent) => {
            e.stopPropagation();
            if (isPlaying) {
                stop();
            } else {
                play(message.parts[0].text);
            }
        };

        return (
            <div className={`prose prose-sm max-w-none ${message.role === 'model' ? 'text-text-primary' : ''}`}>
                <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
                {message.grounding && message.grounding.length > 0 && (
                    <div className="mt-4 border-t pt-2">
                        <h4 className="font-semibold text-xs text-text-secondary">Sources:</h4>
                        <ul className="list-disc list-inside text-xs">
                            {message.grounding.map((g, i) => (
                                <li key={i}><a href={g.uri} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{g.title}</a></li>
                            ))}
                        </ul>
                    </div>
                )}
                {message.role === 'model' && (
                    <button onClick={handlePlay} className="text-text-secondary hover:text-primary mt-2">
                        {isPlaying ? <StopCircleIcon className="h-5 w-5" /> : <SpeakerWaveIcon className="h-5 w-5" />}
                    </button>
                )}
            </div>
        );
    }, [isPlaying, play, stop]);

    return (
        <div className="h-full flex flex-col p-4 md:p-6">
             <div className="text-center mb-4">
                <h2 className="text-3xl font-bold text-text-primary">AI Wellness Assistant</h2>
                <p className="text-text-secondary mt-1">Your personal guide for diet and health questions.</p>
            </div>

            {showImageGenerator && <ImageGenerator onClose={() => setShowImageGenerator(false)} />}
            
            <div className="flex-grow overflow-y-auto mb-4 p-4 bg-base-200 rounded-lg shadow-inner space-y-4">
                {history.map((msg, index) => (
                    <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-lg max-w-lg ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-base-300'}`}>
                            {renderMessageContent(msg)}
                        </div>
                    </div>
                ))}
                {isLoading && <div className="flex justify-start"><div className="p-3 rounded-lg bg-base-300"><Spinner/></div></div>}
                {error && <div className="text-red-500 text-sm text-center">{error}</div>}
                <div ref={chatEndRef} />
            </div>

            <div className="mt-auto">
                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                        accept="image/*"
                        className="hidden"
                    />
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="p-2 text-text-secondary hover:text-primary" title="Analyze Meal Image">
                        <CameraIcon className="h-6 w-6" />
                    </button>
                     <button type="button" onClick={() => setShowImageGenerator(true)} className="p-2 text-text-secondary hover:text-primary" title="Generate Wellness Image">
                        <PhotoIcon className="h-6 w-6" />
                    </button>
                    <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Ask a question..."
                        className="flex-grow p-3 bg-base-200 text-text-primary border border-base-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        disabled={isLoading}
                    />
                    <button type="submit" className="bg-primary text-white p-3 rounded-lg hover:bg-primary-focus disabled:bg-gray-400" disabled={isLoading || !prompt.trim()}>
                        <SparklesIcon className="h-6 w-6" />
                    </button>
                </form>
                <div className="text-xs text-text-secondary mt-2 flex justify-center items-center gap-4">
                    <select value={model} onChange={e => setModel(e.target.value as any)} className="p-1 bg-base-200 text-text-primary border border-base-300 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-primary">
                        <option value="gemini-2.5-flash-lite">Fast</option>
                        <option value="gemini-2.5-flash">Balanced</option>
                        <option value="gemini-2.5-pro">Advanced</option>
                    </select>
                    <select value={grounding || 'none'} onChange={e => setGrounding(e.target.value === 'none' ? undefined : e.target.value as any)} className="p-1 bg-base-200 text-text-primary border border-base-300 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-primary">
                        <option value="none">No Grounding</option>
                        <option value="search">Web Search</option>
                        <option value="maps">Local Search</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default GeminiAssistant;