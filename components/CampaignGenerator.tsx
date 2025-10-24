
import React, { useState } from 'react';
import { generateCampaignContent, generateImage } from '../services/geminiService';
import { CampaignOutput } from '../types';
import LoadingSpinner from './LoadingSpinner';
import { Clipboard, Copy } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const CampaignGenerator: React.FC = () => {
  const { language, translations } = useLanguage();
  const t = translations.campaignGenerator;

  const [prompt, setPrompt] = useState<string>('');
  const [campaign, setCampaign] = useState<CampaignOutput | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedSubject, setCopiedSubject] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError(t.errorPrompt);
      return;
    }
    setIsLoading(true);
    setError(null);
    setCampaign(null);

    try {
      const content = await generateCampaignContent(prompt, language);
      const imageUrl = await generateImage(content.imagePrompt);
      setCampaign({
        subjects: content.subjects,
        body: content.body,
        image: imageUrl,
      });
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedSubject(index);
    setTimeout(() => setCopiedSubject(null), 2000);
  };

  return (
    <div className="w-full mx-auto space-y-8">
      <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg border border-slate-700">
        <h2 className="text-2xl font-bold text-cyan-400 mb-4">{t.title}</h2>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={t.placeholder}
          className="w-full h-28 p-3 bg-slate-700 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition"
          disabled={isLoading}
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="mt-4 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-teal-600 text-white font-bold py-3 px-6 rounded-lg hover:from-cyan-600 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-md"
        >
          {isLoading ? <><LoadingSpinner /> {t.buttonLoading}</> : t.button}
        </button>
        {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
      </div>

      {isLoading && (
         <div className="space-y-6 animate-pulse">
            <div className="bg-slate-800/50 p-6 rounded-2xl"><div className="h-8 bg-slate-700 rounded w-1/3"></div><div className="mt-4 space-y-2"><div className="h-4 bg-slate-700 rounded w-full"></div><div className="h-4 bg-slate-700 rounded w-5/6"></div></div></div>
            <div className="bg-slate-800/50 p-6 rounded-2xl"><div className="h-8 bg-slate-700 rounded w-1/4"></div><div className="mt-4 space-y-2"><div className="h-4 bg-slate-700 rounded"></div><div className="h-4 bg-slate-700 rounded"></div><div className="h-4 bg-slate-700 rounded"></div></div></div>
            <div className="bg-slate-800/50 p-6 rounded-2xl"><div className="h-8 bg-slate-700 rounded w-1/4"></div><div className="mt-4 aspect-video bg-slate-700 rounded-lg"></div></div>
         </div>
      )}

      {campaign && (
        <div className="space-y-6">
          <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg border border-slate-700">
            <h3 className="text-xl font-bold text-cyan-400 mb-4">{t.subjectsTitle}</h3>
            <ul className="space-y-3">
              {campaign.subjects.map((subject, index) => (
                <li key={index} className="flex items-center justify-between bg-slate-700 p-3 rounded-lg">
                  <span className="text-slate-200">{subject}</span>
                   <button onClick={() => handleCopy(subject, index)} className="text-slate-400 hover:text-cyan-400 transition">
                    {copiedSubject === index ? <Clipboard size={18} /> : <Copy size={18} />}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg border border-slate-700">
            <h3 className="text-xl font-bold text-cyan-400 mb-4">{t.bodyTitle}</h3>
            <p className="text-slate-300 whitespace-pre-wrap leading-relaxed">{campaign.body}</p>
          </div>
          <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg border border-slate-700">
            <h3 className="text-xl font-bold text-cyan-400 mb-4">{t.visualTitle}</h3>
            <img src={campaign.image} alt="Generated Campaign Visual" className="w-full rounded-lg mt-2 object-cover aspect-video" />
          </div>
        </div>
      )}
    </div>
  );
};


// Dummy export for lucide-react
const Clipboard = ({ size }: { size: number }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>;
const Copy = ({ size }: { size: number }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>;

export default CampaignGenerator;
