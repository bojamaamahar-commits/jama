
import React, { useState, useEffect } from 'react';
import CampaignGenerator from './components/CampaignGenerator';
import ImageGenerator from './components/ImageGenerator';
import ChatBot from './components/ChatBot';
import Header from './components/Header';
import TabButton from './components/TabButton';
import { AppTab } from './types';
import { Bot, Image, Mail } from 'lucide-react';
import { useLanguage } from './contexts/LanguageContext';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.Campaign);
  const { language, setLanguage, translations } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const LanguageSwitcher = () => (
    <div className="flex justify-center items-center gap-4 my-4">
       <span className="text-sm text-slate-400">{translations.languageSwitcher.label}</span>
       <div className="flex gap-2">
         <button 
           onClick={() => setLanguage('en')} 
           className={`px-3 py-1 text-sm rounded-md transition ${language === 'en' ? 'bg-cyan-500 text-white' : 'bg-slate-700 hover:bg-slate-600'}`}
           aria-pressed={language === 'en'}
         >
           English
         </button>
         <button 
           onClick={() => setLanguage('ar')} 
           className={`px-3 py-1 text-sm rounded-md transition ${language === 'ar' ? 'bg-cyan-500 text-white' : 'bg-slate-700 hover:bg-slate-600'}`}
           aria-pressed={language === 'ar'}
         >
           العربية
         </button>
       </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.Campaign:
        return <CampaignGenerator />;
      case AppTab.Image:
        return <ImageGenerator />;
      case AppTab.Chat:
        return <ChatBot />;
      default:
        return <CampaignGenerator />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl">
        <Header />
        <LanguageSwitcher />
        <div className="flex justify-center space-x-2 sm:space-x-4 my-6 sm:my-8 backdrop-blur-sm bg-slate-800/50 p-2 rounded-xl w-full max-w-md mx-auto rtl:space-x-reverse">
          <TabButton
            icon={<Mail size={20} />}
            label={translations.tabs.campaign}
            isActive={activeTab === AppTab.Campaign}
            onClick={() => setActiveTab(AppTab.Campaign)}
          />
          <TabButton
            icon={<Image size={20} />}
            label={translations.tabs.image}
            isActive={activeTab === AppTab.Image}
            onClick={() => setActiveTab(AppTab.Image)}
          />
          <TabButton
            icon={<Bot size={20} />}
            label={translations.tabs.chat}
            isActive={activeTab === AppTab.Chat}
            onClick={() => setActiveTab(AppTab.Chat)}
          />
        </div>
        <main className="w-full">{renderContent()}</main>
      </div>
    </div>
  );
};

export default App;
