
import React, { useRef } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  disabled: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, disabled }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      onClick={handleClick}
      className={`relative block w-full border-2 border-dashed rounded-lg p-12 text-center transition-colors duration-300
        ${disabled ? 'border-slate-700 bg-slate-800 cursor-not-allowed' : 'border-slate-500 hover:border-brand-primary bg-slate-900/50 cursor-pointer'}
      `}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
        disabled={disabled}
      />
      <div className="flex flex-col items-center justify-center text-slate-400">
        <UploadIcon className={`w-12 h-12 mb-4 ${disabled ? 'text-slate-600' : 'text-slate-500 group-hover:text-brand-primary'}`} />
        <span className="block font-semibold">Click to upload an image</span>
        <span className="mt-1 block text-xs">PNG, JPG, or WEBP</span>
      </div>
    </div>
  );
};
