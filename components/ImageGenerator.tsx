
import React, { useState } from 'react';
import { generateAiImage } from '../services/geminiService';
import Spinner from './Spinner';
import { XIcon } from './Icons';

interface ImageGeneratorProps {
    onClose: () => void;
}

const ImageGenerator: React.FC<ImageGeneratorProps> = ({ onClose }) => {
    const [prompt, setPrompt] = useState('');
    const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '9:16' | '4:3' | '3:4'>('1:1');
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || isLoading) return;

        setIsLoading(true);
        setError('');
        setGeneratedImage(null);

        try {
            const imageUrl = await generateAiImage(prompt, aspectRatio);
            setGeneratedImage(imageUrl);
        } catch (err) {
            console.error("Error generating image:", err);
            setError("Sorry, I couldn't create the image. Please try a different prompt.");
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 animate-fade-in" onClick={handleBackdropClick}>
            <div className="bg-white rounded-lg shadow-2xl max-w-xl w-full p-6 transform transition-all animate-fade-in-up">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-primary">Wellness Image Generator</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
                       <XIcon className="h-6 w-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="img-prompt" className="block font-semibold text-text-secondary mb-1">Prompt</label>
                        <input
                            id="img-prompt"
                            type="text"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g., a serene garden with fresh vegetables"
                            className="w-full p-2 bg-base-200 text-text-primary border border-base-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            disabled={isLoading}
                        />
                    </div>
                     <div>
                        <label htmlFor="aspect-ratio" className="block font-semibold text-text-secondary mb-1">Aspect Ratio</label>
                        <select 
                            id="aspect-ratio"
                            value={aspectRatio} 
                            onChange={(e) => setAspectRatio(e.target.value as any)} 
                            className="w-full p-2 bg-base-200 text-text-primary border border-base-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            disabled={isLoading}
                        >
                            <option value="1:1">Square (1:1)</option>
                            <option value="16:9">Landscape (16:9)</option>
                            <option value="9:16">Portrait (9:16)</option>
                            <option value="4:3">Standard (4:3)</option>
                            <option value="3:4">Tall (3:4)</option>
                        </select>
                    </div>
                    <button type="submit" className="w-full bg-primary hover:bg-primary-focus text-white font-bold py-2 px-4 rounded-lg" disabled={isLoading}>
                        {isLoading ? 'Generating...' : 'Generate Image'}
                    </button>
                </form>

                <div className="mt-6">
                    {isLoading && <Spinner />}
                    {error && <p className="text-red-500 text-center">{error}</p>}
                    {generatedImage && (
                        <div className="animate-fade-in">
                            <img src={generatedImage} alt={prompt} className="rounded-lg max-w-full h-auto mx-auto shadow-lg" />
                            <a 
                                href={generatedImage} 
                                download={`wellness-image-${Date.now()}.jpeg`}
                                className="block text-center mt-2 text-primary hover:underline text-sm"
                            >
                                Download Image
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ImageGenerator;