import { useState, useCallback, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, X } from 'lucide-react';
import toast from 'react-hot-toast';

interface ImageUploaderProps {
  onImageSelected: (base64Image: string) => void;
  disabled?: boolean;
}

export function ImageUploader({ onImageSelected, disabled = false }: ImageUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file (JPEG, PNG, WEBP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      toast.error('File size must be under 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      setPreview(base64);
      onImageSelected(base64);
    };
    reader.readAsDataURL(file);
  };

  const onDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div
      className={`
        relative overflow-hidden rounded-2xl border-2 border-dashed transition-all duration-300
        ${dragActive ? 'border-primary bg-primary/5' : 'border-border bg-card hover:bg-muted/50'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        min-h-[300px] flex flex-col items-center justify-center
      `}
      onDragEnter={disabled ? undefined : onDrag}
      onDragLeave={disabled ? undefined : onDrag}
      onDragOver={disabled ? undefined : onDrag}
      onDrop={disabled ? undefined : onDrop}
      onClick={() => !disabled && inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg, image/png, image/webp"
        onChange={handleChange}
        className="hidden"
        disabled={disabled}
      />

      {preview ? (
        <div className="absolute inset-0 w-full h-full p-2">
          <div className="relative w-full h-full rounded-xl overflow-hidden bg-black/5">
            <img 
              src={preview} 
              alt="Preview" 
              className="w-full h-full object-contain"
            />
            {!disabled && (
              <button
                onClick={clearImage}
                className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur rounded-xl shadow-sm hover:bg-destructive hover:text-destructive-foreground transition-colors"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
          <div className={`p-4 rounded-xl ${dragActive ? 'bg-primary text-primary-foreground animate-bounce' : 'bg-muted text-muted-foreground'}`}>
            <UploadCloud size={32} />
          </div>
          <div>
            <p className="text-lg font-medium text-foreground mb-1">
              Drag & drop an image here
            </p>
            <p className="text-sm text-muted-foreground">
              or click to browse from your computer
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-xl mt-4">
            <ImageIcon size={14} />
            <span>Supports JPG, PNG, WEBP up to 5MB</span>
          </div>
        </div>
      )}
    </div>
  );
}
