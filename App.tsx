import React, { useState, useCallback } from 'react';
import { SearchForm } from './components/SearchForm';
import { ResultsList } from './components/ResultsList';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { fetchPlaces } from './services/geminiService';
import { Place, Language } from './types';
import { SparklesIcon } from './components/icons/SparklesIcon';
import { translations } from './translations';

const App: React.FC = () => {
  const [results, setResults] = useState<Place[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>('ja');

  const t = translations[language];

  const handleSearch = useCallback(async (region: string, placeType: string, keyword: string) => {
    if (!region || !placeType) {
      setError(t.errorRequirement);
      return;
    }
    setIsLoading(true);
    setError(null);
    setResults([]);

    try {
      const fetchedPlaces = await fetchPlaces(region, placeType, keyword, language);
      setResults(fetchedPlaces);
    } catch (e) {
      console.error(e);
      setError(t.errorMessageDefault);
    } finally {
      setIsLoading(false);
    }
  }, [language, t.errorRequirement, t.errorMessageDefault]);

  const languageOptions: { code: Language; label: string }[] = [
    { code: 'ja', label: '日本語' },
    { code: 'en', label: 'English' },
    { code: 'zh', label: '中文' },
    { code: 'ko', label: '한국어' },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <header className="w-full max-w-4xl text-center mb-8">
        <div className="flex justify-end mb-4">
            <div className="bg-slate-800/50 border border-slate-700 rounded-full p-1 flex space-x-1">
                {languageOptions.map(({ code, label }) => (
                <button
                    key={code}
                    onClick={() => setLanguage(code)}
                    aria-current={language === code}
                    className={`px-3 py-1 text-sm font-medium rounded-full transition-colors duration-200 ${
                    language === code
                        ? 'bg-sky-500 text-white'
                        : 'text-slate-400 hover:bg-slate-700'
                    }`}
                >
                    {label}
                </button>
                ))}
            </div>
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-500 mb-2">
          {t.title}
        </h1>
        <p className="text-slate-400 text-lg">
          {t.subtitle}
        </p>
      </header>

      <main className="w-full max-w-7xl flex-grow flex flex-col">
        <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-2xl shadow-sky-500/10 border border-slate-700 mb-8 sticky top-4 z-10 max-w-2xl mx-auto w-full">
          <SearchForm onSearch={handleSearch} isLoading={isLoading} translations={t} />
        </div>

        <div className="flex-grow w-full max-w-3xl mx-auto">
          {isLoading && <LoadingSpinner translations={t} />}
          {error && <ErrorMessage message={error} errorTitle={t.errorTitle} />}
          
          {!isLoading && !error && results.length > 0 && (
            <ResultsList places={results} />
          )}

          {!isLoading && !error && results.length === 0 && (
             <div className="text-center p-10 bg-slate-800/30 rounded-2xl border border-dashed border-slate-700 flex flex-col items-center">
                <SparklesIcon className="w-16 h-16 text-sky-500 mb-4" />
                <h2 className="text-2xl font-semibold text-slate-300 mb-2">{t.welcomeTitle}</h2>
                <p className="text-slate-400 max-w-md">
                    {t.welcomeMessage}
                </p>
            </div>
          )}
        </div>
      </main>

      <footer className="w-full max-w-4xl text-center mt-auto pt-12 pb-4 border-t border-slate-800">
        <p className="text-slate-500 text-sm">{t.poweredBy}</p>
      </footer>
    </div>
  );
};

export default App;