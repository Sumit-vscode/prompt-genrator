
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ImageUploader } from './components/ImageUploader';
import { ImageView } from './components/ImageView';
import { Spinner } from './components/Spinner';
import { SparklesIcon } from './components/icons/SparklesIcon';
import { fileToBase64 } from './utils/fileUtils';
import { generatePromptFromImage, generateImageFromPrompt } from './services/geminiService';

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isGeneratingPrompt, setIsGeneratingPrompt] = useState<boolean>(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = useCallback(async (file: File) => {
    try {
      setError(null);
      setGeneratedImage(null);
      setPrompt('');
      setIsGeneratingPrompt(true);

      const base64Image = await fileToBase64(file);
      setUploadedImage(base64Image);

      const generatedPrompt = await generatePromptFromImage(base64Image);
      setPrompt(generatedPrompt);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during prompt generation.');
    } finally {
      setIsGeneratingPrompt(false);
    }
  }, []);

  const handleGenerateImage = useCallback(async () => {
    if (!prompt) {
      setError('A prompt is required to generate an image.');
      return;
    }
    try {
      setError(null);
      setGeneratedImage(null);
      setIsGeneratingImage(true);

      const newImageBase64 = await generateImageFromPrompt(prompt);
      setGeneratedImage(`data:image/png;base64,${newImageBase64}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during image generation.');
    } finally {
      setIsGeneratingImage(false);
    }
  }, [prompt]);

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-slate-100">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: Upload and Original Image */}
          <div className="flex flex-col gap-6 p-6 bg-slate-800/50 rounded-2xl shadow-lg border border-slate-700">
            <h2 className="text-2xl font-bold text-center text-brand-primary">1. Upload Your Image</h2>
            <ImageUploader onImageUpload={handleImageUpload} disabled={isGeneratingPrompt || isGeneratingImage} />
            {uploadedImage && <ImageView title="Original Image" imageUrl={uploadedImage} />}
          </div>

          {/* Right Column: Prompt and Generated Image */}
          <div className="flex flex-col gap-6 p-6 bg-slate-800/50 rounded-2xl shadow-lg border border-slate-700 min-h-[400px]">
            <h2 className="text-2xl font-bold text-center text-brand-secondary">2. Generate a New Image</h2>
            
            <div className="relative">
              <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">Generated Prompt:</label>
              <textarea
                id="prompt"
                rows={5}
                className="w-full p-3 bg-slate-900 border border-slate-600 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200 resize-none text-slate-200 disabled:opacity-50"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={isGeneratingPrompt ? "Analyzing your image..." : "Upload an image to generate a prompt."}
                disabled={isGeneratingPrompt || isGeneratingImage}
              />
              {isGeneratingPrompt && <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"><Spinner /></div>}
            </div>

            <button
              onClick={handleGenerateImage}
              disabled={!prompt || isGeneratingPrompt || isGeneratingImage}
              className="w-full flex justify-center items-center gap-2 bg-brand-primary hover:bg-blue-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-105"
            >
              <SparklesIcon />
              {isGeneratingImage ? 'Generating...' : 'Generate New Image'}
            </button>

            {error && <div className="text-red-400 bg-red-900/50 border border-red-700 p-3 rounded-lg text-center">{error}</div>}

            {isGeneratingImage && (
              <div className="flex flex-col items-center justify-center h-64 bg-slate-900 rounded-lg border-2 border-dashed border-slate-700">
                <Spinner />
                <p className="mt-4 text-slate-400">Conjuring up your new image...</p>
              </div>
            )}

            {generatedImage && <ImageView title="Generated Image" imageUrl={generatedImage} />}
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
