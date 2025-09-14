import React, { useState, useRef } from 'react';
import type { ImageFile } from '../types';

interface ImageUploaderProps {
  title: string;
  onImageUpload: (imageFile: ImageFile | null) => void;
  icon: JSX.Element;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ title, onImageUpload, icon }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { 
        alert("Le fichier est trop volumineux. Veuillez sélectionner un fichier de moins de 4 Mo.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setPreview(reader.result as string);
        onImageUpload({ base64: base64String, mimeType: file.type });
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
      onImageUpload(null);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    onImageUpload(null);
    if(fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-content-200 mb-2">{title}</label>
      <div 
        onClick={handleClick}
        className="relative group w-full h-64 border-2 border-dashed border-base-300 rounded-lg flex flex-col justify-center items-center text-content-200 cursor-pointer hover:border-brand-primary transition-all duration-300 bg-base-100 overflow-hidden"
      >
        <input
          type="file"
          accept="image/png, image/jpeg, image/webp"
          onChange={handleFileChange}
          className="hidden"
          ref={fileInputRef}
        />
        {preview ? (
          <>
            <img src={preview} alt="Aperçu" className="w-full h-full object-contain" />
            <button 
              onClick={handleRemove}
              className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Supprimer l'image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </>
        ) : (
          <div className="text-center">
            <div className="mx-auto h-12 w-12 text-content-200 group-hover:text-brand-primary transition-colors">{icon}</div>
            <p className="mt-2 text-sm">Cliquez pour téléverser ou glissez-déposez</p>
            <p className="text-xs text-content-200">PNG, JPG, WEBP jusqu'à 4 Mo</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;