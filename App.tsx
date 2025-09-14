import React, { useState, useEffect, useCallback } from 'react';
import ImageUploader from './components/ImageUploader';
import ControlPanel from './components/ControlPanel';
import GeneratedImage from './components/GeneratedImage';
import { generateEditedImage } from './services/geminiService';
import type { AspectRatio, CameraPerspective, ImageFile, LightingStyle } from './types';
import { ASPECT_RATIOS, CAMERA_PERSPECTIVES, LIGHTING_STYLES } from './constants';

const App: React.FC = () => {
  const [productImage, setProductImage] = useState<ImageFile | null>(null);
  const [styleImage, setStyleImage] = useState<ImageFile | null>(null);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(ASPECT_RATIOS[0]);
  const [lightingStyle, setLightingStyle] = useState<LightingStyle>(LIGHTING_STYLES[0]);
  const [cameraPerspective, setCameraPerspective] = useState<CameraPerspective>(CAMERA_PERSPECTIVES[0]);
  
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [outputImage, setOutputImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const createPrompt = () => {
      let prompt = `Une photographie de produit professionnelle et de haute qualité du sujet dans l'image principale. L'éclairage doit être "${lightingStyle}". La perspective de la caméra est "${cameraPerspective}". L'image finale doit avoir un rapport d'aspect de ${aspectRatio}.`;
      
      if (styleImage) {
        prompt += ' Émulez l\'ambiance générale, la palette de couleurs et l\'esthétique de l\'image de référence de style fournie.';
      }
      
      prompt += ' Concentrez-vous sur la création d\'une image visuellement attrayante et commercialement viable, avec un arrière-plan propre et professionnel qui complète le produit.';
      
      setGeneratedPrompt(prompt);
    };

    createPrompt();
  }, [aspectRatio, lightingStyle, cameraPerspective, styleImage]);

  const handleGenerate = useCallback(async () => {
    if (!productImage) {
      setError('Veuillez d\'abord téléverser une image de produit.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setOutputImage(null);

    try {
      const resultImage = await generateEditedImage(productImage, generatedPrompt, styleImage);
      setOutputImage(resultImage);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur inconnue est survenue.');
    } finally {
      setIsLoading(false);
    }
  }, [productImage, styleImage, generatedPrompt]);

  const isGenerateDisabled = !productImage || isLoading;

  return (
    <div className="min-h-screen bg-base-200 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-content-100 sm:text-5xl">Studio Photo IA Nano Banana</h1>
          <p className="mt-3 text-lg text-content-200">Transformez vos photos de produits avec la puissance de l'IA générative</p>
        </header>
        
        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Inputs & Controls */}
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ImageUploader 
                title="1. Téléversez l'image du produit" 
                onImageUpload={setProductImage}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
              />
              <ImageUploader 
                title="2. Téléversez une référence de style (Optionnel)" 
                onImageUpload={setStyleImage}
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4l2 2h4a2 2 0 012 2v12a2 2 0 01-2 2h-4l-2-2H7z" /></svg>}
              />
            </div>
            <ControlPanel 
              aspectRatio={aspectRatio}
              setAspectRatio={setAspectRatio}
              lightingStyle={lightingStyle}
              setLightingStyle={setLightingStyle}
              cameraPerspective={cameraPerspective}
              setCameraPerspective={setCameraPerspective}
            />
            <div className="w-full bg-base-100 p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-content-100 mb-3">3. Prompt généré</h3>
              <textarea 
                value={generatedPrompt}
                onChange={(e) => setGeneratedPrompt(e.target.value)}
                rows={5}
                className="w-full p-2 border border-base-300 rounded-md focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition bg-base-100"
                placeholder="Le prompt sera généré ici..."
              />
            </div>
            <button
              onClick={handleGenerate}
              disabled={isGenerateDisabled}
              className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white ${
                isGenerateDisabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-brand-primary to-brand-secondary hover:from-brand-primary hover:to-brand-primary transition-all duration-300 transform hover:scale-105'
              }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Génération en cours...
                </>
              ) : (
                'Générer l\'image'
              )}
            </button>
          </div>

          {/* Right Column: Output */}
          <div className="h-[calc(100vh-10rem)] sticky top-8">
            <GeneratedImage image={outputImage} isLoading={isLoading} error={error} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;