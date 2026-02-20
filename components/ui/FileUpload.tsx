'use client';

import React, { useRef, useState } from 'react';
import { Upload, X, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatFileSize } from '@/lib/utils';

interface FileUploadProps {
  label?: string;
  error?: string;
  accept?: string;
  required?: boolean;
  onChange: (file: File | null) => void;
  maxSize?: number; 
  containerClassName?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  label,
  error,
  accept,
  required,
  onChange,
  maxSize = 5 * 1024 * 1024, 
  containerClassName
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const uploadId = React.useId();

  const handleFile = (selectedFile: File | null) => {
    if (!selectedFile) return;

    if (maxSize && selectedFile.size > maxSize) {
      alert(`Arquivo muito grande. Tamanho máximo: ${formatFileSize(maxSize)}`);
      return;
    }

    setFile(selectedFile);
    onChange(selectedFile);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleRemove = () => {
    setFile(null);
    onChange(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className={cn('mb-5', containerClassName)}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      
      {!file ? (
        <div
          className={cn(
            'relative border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer',
            dragActive 
              ? 'border-[#0070AD] bg-blue-50' 
              : error
                ? 'border-red-500 hover:border-red-600'
                : 'border-gray-300 hover:border-[#0070AD]',
            'group'
          )}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            id={uploadId}
            type="file"
            accept={accept}
            onChange={handleChange}
            className="hidden"
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? `${uploadId}-error` : undefined}
          />
          <Upload 
            className={cn(
              'mx-auto mb-3 transition-colors',
              dragActive 
                ? 'text-[#0070AD]' 
                : 'text-gray-400 group-hover:text-[#0070AD]'
            )} 
            size={32} 
          />
          <p className="text-sm text-gray-600 font-medium">
            Clique ou arraste o arquivo aqui
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {accept ? `Formatos aceitos: ${accept}` : 'Todos os formatos'}
          </p>
          <p className="text-xs text-gray-400">
            Tamanho máximo: {formatFileSize(maxSize)}
          </p>
        </div>
      ) : (
        <div className="flex items-center justify-between p-4 border border-gray-300 rounded-lg bg-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <FileText className="text-[#0070AD]" size={20} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{file.name}</p>
              <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
            aria-label="Remover arquivo"
          >
            <X className="text-gray-400 group-hover:text-red-500" size={20} />
          </button>
        </div>
      )}
      
      {error && (
        <p id={`${uploadId}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};
