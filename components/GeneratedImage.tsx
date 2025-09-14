import React from 'react';

interface GeneratedImageProps {
  image: string | null;
  isLoading: boolean;
  error: string | null;
}

const GeneratedImage: React.FC<GeneratedImageProps> = ({ image, isLoading, error }) => {
  return (
    <div className="w-full h-full bg-base-100 rounded-lg shadow-md flex justify-center items-center p-4">
      <div className="w-full h-full border-2 border-dashed border-base-300 rounded-lg flex flex-col justify-center items-center text-center p-4 relative">
        {isLoading ? (
          <div className="flex flex-col items-center">
            <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-brand-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="mt-4 text-lg font-medium text-content-100">Création de votre chef-d'œuvre...</p>
            <p className="text-sm text-content-200">L'IA s'échauffe. Cela peut prendre un moment.</p>
          </div>
        ) : error ? (
          <div className="text-red-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="mt-4 font-semibold">Une erreur est survenue</p>
            <p className="text-sm">{error}</p>
          </div>
        ) : image ? (
          <>
            <img src={image} alt="Résultat généré" className="max-w-full max-h-full object-contain rounded-md" />
            <a
              href={image}
              download="photo-produit-generee.png"
              className="absolute bottom-6 bg-gradient-to-r from-brand-primary to-brand-secondary hover:from-brand-primary hover:to-brand-primary text-white font-semibold py-2 px-5 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
              aria-label="Télécharger l'image générée"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              Télécharger
            </a>
          </>
        ) : (
          <div className="text-content-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="mt-4 font-medium text-lg">Votre image générée apparaîtra ici</p>
            <p className="text-sm">Configurez vos paramètres et cliquez sur "Générer"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GeneratedImage;