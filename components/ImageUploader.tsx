import React, { useCallback, useRef } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  selectedImage: File | null;
  onImageSelect: (file: File | null) => void;
  isLoading: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ selectedImage, onImageSelect, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageSelect(e.target.files[0]);
    }
  };

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      if (isLoading) return;
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        const file = e.dataTransfer.files[0];
        if (file.type.startsWith('image/')) {
          onImageSelect(file);
        }
      }
    },
    [onImageSelect, isLoading]
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const triggerFileSelect = () => {
    if (!isLoading) {
      fileInputRef.current?.click();
    }
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    onImageSelect(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        onChange={handleFileChange}
      />
      
      {!selectedImage ? (
        <div
          onClick={triggerFileSelect}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className={`
            relative group cursor-pointer
            border-2 border-dashed border-neutral-700 hover:border-neon-glow
            rounded-2xl p-8 transition-all duration-300 ease-in-out
            bg-neon-card/50 hover:bg-neon-card
            flex flex-col items-center justify-center gap-4
            h-64
            ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <div className="p-4 rounded-full bg-neutral-900 group-hover:bg-neutral-800 transition-colors shadow-lg border border-white/5">
            <Upload className="w-8 h-8 text-neon-glow" />
          </div>
          <div className="text-center">
            <p className="text-lg font-medium text-white mb-1">Upload an image</p>
            <p className="text-sm text-gray-400">Click or drag & drop</p>
          </div>
        </div>
      ) : (
        <div className="relative group rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl">
           {/* Image Preview */}
          <div className="w-full aspect-square sm:aspect-video bg-black flex items-center justify-center relative">
              <img
                src={URL.createObjectURL(selectedImage)}
                alt="Preview"
                className="w-full h-full object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
          </div>
          
          {/* Controls Overlay */}
          <div className="absolute top-2 right-2 flex gap-2">
            {!isLoading && (
               <button
               onClick={clearImage}
               className="p-2 bg-black/60 backdrop-blur-md hover:bg-red-500/80 text-white rounded-full transition-all border border-white/10"
               aria-label="Remove image"
             >
               <X className="w-5 h-5" />
             </button>
            )}
           
          </div>

          <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
             <div className="flex items-center gap-2 text-white/80 text-sm bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full w-fit border border-white/5">
                <ImageIcon className="w-4 h-4" />
                <span className="truncate max-w-[200px]">{selectedImage.name}</span>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;