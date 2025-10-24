
import React, { useState } from 'react';
import { generateImage } from '../services/geminiService';
import LoadingSpinner from './LoadingSpinner';
import { AspectRatio } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const ImageGenerator: React.FC = () => {
  const { translations } = useLanguage();
  const t = translations.imageGenerator;

  const [prompt, setPrompt] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [displayAspectRatio, setDisplayAspectRatio] = useState<AspectRatio>('16:9');

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError(t.errorPrompt);
      return;
    }
    setDisplayAspectRatio(aspectRatio);
    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const url = await generateImage(prompt, aspectRatio);
      setImageUrl(url);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const aspectRatioClasses: { [key in AspectRatio]: string } = {
    '16:9': 'aspect-video',
    '9:16': 'aspect-[9/16]',
    '1:1': 'aspect-square',
    '4:3': 'aspect-[4/3]',
    '3:4': 'aspect-[3/4]',
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg border border-slate-700">
        <h2 className="text-2xl font-bold text-cyan-400 mb-4">{t.title}</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={t.placeholder}
            className="flex-grow p-3 bg-slate-700 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition"
            disabled={isLoading}
          />
          <select
            value={aspectRatio}
            onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
            className="p-3 bg-slate-700 border border-slate-600 rounded-lg text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition"
            disabled={isLoading}
          >
            <option value="16:9">{t.aspectRatio.landscape}</option>
            <option value="9:16">{t.aspectRatio.portrait}</option>
            <option value="1:1">{t.aspectRatio.square}</option>
            <option value="4:3">{t.aspectRatio.photo}</option>
            <option value="3:4">{t.aspectRatio.tall}</option>
          </select>
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-teal-600 text-white font-bold py-3 px-6 rounded-lg hover:from-cyan-600 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-md"
          >
            {isLoading ? <><LoadingSpinner /> {t.buttonLoading}</> : t.button}
          </button>
        </div>
        {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
      </div>

      {(isLoading || imageUrl) && (
        <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg border border-slate-700">
          <h3 className="text-xl font-bold text-cyan-400 mb-4">{t.imageTitle}</h3>
          <div className={`${aspectRatioClasses[displayAspectRatio]} bg-slate-700 rounded-lg flex items-center justify-center transition-all duration-300`}>
            {isLoading && <LoadingSpinner className="w-12 h-12" />}
            {imageUrl && <img src={imageUrl} alt="Generated visual" className="w-full h-full object-contain rounded-lg" />}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageGenerator;
