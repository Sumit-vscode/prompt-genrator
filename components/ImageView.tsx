
import React from 'react';

interface ImageViewProps {
  title: string;
  imageUrl: string;
}

export const ImageView: React.FC<ImageViewProps> = ({ title, imageUrl }) => {
  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-slate-300 mb-2">{title}</h3>
      <div className="aspect-square w-full bg-slate-900 rounded-lg overflow-hidden border border-slate-700 shadow-inner">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
};
