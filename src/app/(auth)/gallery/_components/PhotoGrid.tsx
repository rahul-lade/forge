'use client';

import { useState } from 'react';
import { CldImage } from 'next-cloudinary';
import { format } from 'date-fns';
import { Trash2, Lock, Sparkles } from 'lucide-react';

import { deleteGalleryPhotoAction } from '@/server/actions/gallery.actions';
import { toast } from 'sonner';

import type { IGalleryPhoto } from './PageClient';

interface IPhotoGridProps {
  photos: IGalleryPhoto[];
  isUnlocked: boolean;
}

export const PhotoGrid = ({ photos, isUnlocked }: IPhotoGridProps) => {
  const [enhancedPhotos, setEnhancedPhotos] = useState<Record<string, boolean>>({});

  const handleDelete = async (id: string, publicId: string) => {
    if (!window.confirm('Are you sure you want to delete this photo?')) return;
    
    const res = await deleteGalleryPhotoAction(id, publicId);
    if (res.success) {
      toast.success('Photo deleted');
      // In a real app we'd optimistically update UI or fully rely on revalidatePath
    } else {
      toast.error('Failed to delete photo');
    }
  };

  const toggleEnhance = (id: string) => {
    setEnhancedPhotos((prev) => {
      const isAlreadyEnhanced = !!prev[id];
      if (!isAlreadyEnhanced) {
        toast.success('AI enhancement applied');
      } else {
        toast.info('AI enhancement removed');
      }
      return { ...prev, [id]: !isAlreadyEnhanced };
    });
  };

  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center h-64">
        <div className="w-16 h-16 mb-4 rounded-full bg-muted flex items-center justify-center">
          <Lock className="w-8 h-8 text-muted-foreground" />
        </div>
        <p className="text-lg font-medium">No photos yet</p>
        <p className="text-sm text-muted-foreground mt-1">Upload your first progress photo to start tracking.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {photos.map((photo) => {
        const isHidden = photo.isPrivate && !isUnlocked;
        const isEnhanced = !!enhancedPhotos[photo.id];
        
        return (
          <div key={photo.id} className="relative group rounded-xl overflow-hidden aspect-[3/4] bg-card border border-border">
            {isHidden ? (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-background/80 backdrop-blur-xl">
                <Lock className="w-8 h-8 text-muted-foreground mb-2" />
                <span className="text-sm font-medium text-foreground">Private Photo</span>
                <span className="text-xs text-muted-foreground mx-4 text-center mt-1">Unlock gallery to view</span>
              </div>
            ) : null}
            
            {!isHidden && (
              <CldImage
                src={photo.publicId}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                alt="Progress Photo"
                className={`object-cover transition-transform duration-500 group-hover:scale-105 ${isHidden ? 'blur-2xl' : ''}`}
                crop="fill"
                gravity="auto"
                enhance={isEnhanced}
              />
            )}
            {isHidden && (
               // If it is hidden, we keep the original rendering without enhancement for privacy/performance
               <CldImage
                src={photo.publicId}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                alt="Progress Photo"
                className={`object-cover transition-transform duration-500 group-hover:scale-105 blur-2xl`}
                crop="fill"
                gravity="auto"
              />
            )}
            
            {/* Overlay Info */}
            <div className={`absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity ${isHidden ? 'opacity-0' : 'opacity-100 group-hover:opacity-100'}`}>
              <p className="text-white text-sm font-medium">
                {format(new Date(photo.takenAt), 'MMM d, yyyy')}
              </p>
              {photo.bodyWeight ? (
                <p className="text-white/80 text-xs mt-0.5">
                  Weight: {photo.bodyWeight} kg
                </p>
              ) : null}
            </div>

            {/* Actions */}
            {!isHidden ? (
              <>
                <button
                  onClick={() => toggleEnhance(photo.id)}
                  className={`absolute top-2 right-12 p-2 rounded-lg bg-black/50 transition-all opacity-0 group-hover:opacity-100 ${isEnhanced ? 'text-forge-orange hover:bg-black/80' : 'text-white/70 hover:text-white hover:bg-black/80'}`}
                  title="AI Enhance Image"
                >
                  <Sparkles className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(photo.id, photo.publicId)}
                  className="absolute top-2 right-2 p-2 rounded-lg bg-black/50 text-white/70 hover:text-red-400 hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100"
                  title="Delete Photo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
