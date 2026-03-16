import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { User } from 'lucide-react';

interface AiAvatarProps {
  seed: string;
  name: string;
  className?: string;
  size?: number;
  rounded?: boolean;
  aspectRatio?: "1:1" | "3:4" | "4:3" | "9:16" | "16:9";
}

const imageCache: Record<string, string> = {};

export const AiAvatar: React.FC<AiAvatarProps> = ({ 
  seed, 
  name, 
  className = "w-8 h-8", 
  size = 40,
  rounded = true,
  aspectRatio = "1:1"
}) => {
  const [imageUrl, setImageUrl] = useState<string | null>(imageCache[seed] || null);
  const [loading, setLoading] = useState(!imageCache[seed]);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (imageUrl) return;

    const generateImage = async () => {
      try {
        setLoading(true);
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
        
        const prompt = `A professional, high-quality studio headshot of a person named ${name}. The image should feature a clear, realistic human face, looking directly at the camera with a friendly expression. Professional business attire, neutral soft-focus background, studio lighting, sharp focus on facial features. No text, no logos, no abstract elements.`;
        
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: [{ parts: [{ text: prompt }] }],
          config: {
            imageConfig: {
              aspectRatio: aspectRatio,
            },
          },
        });

        let foundImage = false;
        for (const part of response.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            const base64Data = part.inlineData.data;
            const url = `data:image/png;base64,${base64Data}`;
            imageCache[seed] = url;
            setImageUrl(url);
            foundImage = true;
            break;
          }
        }

        if (!foundImage) {
          throw new Error("No image part found in response");
        }
      } catch (err) {
        console.error("Failed to generate AI image:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    generateImage();
  }, [seed, name, imageUrl, aspectRatio]);

  if (loading) {
    return (
      <div className={`${className} ${rounded ? 'rounded-full' : 'rounded-xl'} bg-slate-100 animate-pulse flex items-center justify-center border border-slate-200`}>
        <User size={size * 0.5} className="text-slate-300" />
      </div>
    );
  }

  if (error || !imageUrl) {
    return (
      <div className={`${className} ${rounded ? 'rounded-full' : 'rounded-xl'} bg-slate-100 flex items-center justify-center border border-slate-200 overflow-hidden`}>
        <img 
          src={`https://i.pravatar.cc/${size}?u=${seed}`} 
          alt={name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <img 
      src={imageUrl} 
      alt={name} 
      className={`${className} ${rounded ? 'rounded-full' : 'rounded-xl'} object-cover border border-slate-200`}
      referrerPolicy="no-referrer"
    />
  );
};
