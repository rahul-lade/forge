'use client';

import { useState } from 'react';
import { CldImage } from 'next-cloudinary';
import { format } from 'date-fns';
import { Lock } from 'lucide-react';

interface IPhoto {
  id: string;
  publicId: string;
  takenAt: Date;
  bodyWeight?: number | null;
  isPrivate: boolean;
}

interface IBeforeAfterCompareProps {
  photos: IPhoto[];
  isUnlocked: boolean;
}

export const BeforeAfterCompare = ({ photos, isUnlocked }: IBeforeAfterCompareProps) => {
  const availablePhotos = photos.filter(p => !p.isPrivate || isUnlocked).sort((a,b) => new Date(a.takenAt).getTime() - new Date(b.takenAt).getTime());
  
  const [beforePhotoId, setBeforePhotoId] = useState<string>(availablePhotos[0]?.id || '');
  const [afterPhotoId, setAfterPhotoId] = useState<string>(availablePhotos[availablePhotos.length - 1]?.id || '');

  if (photos.some(p => p.isPrivate) && !isUnlocked) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center h-64">
        <div className="w-16 h-16 mb-4 rounded-full bg-muted flex items-center justify-center">
          <Lock className="w-8 h-8 text-muted-foreground" />
        </div>
        <p className="text-lg font-medium">Gallery Locked</p>
        <p className="text-sm text-muted-foreground mt-1">Unlock the gallery to compare private photos.</p>
      </div>
    );
  }

  if (availablePhotos.length < 2) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center h-64 text-muted-foreground">
        Need at least 2 photos to compare.
      </div>
    );
  }

  const beforePhoto = availablePhotos.find(p => p.id === beforePhotoId);
  const afterPhoto = availablePhotos.find(p => p.id === afterPhotoId);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-center bg-card/50 p-4 border border-border rounded-xl">
        <div className="flex flex-col w-full md:w-1/2 gap-2">
          <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Before</label>
          <select 
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            value={beforePhotoId}
            onChange={(e) => setBeforePhotoId(e.target.value)}
          >
            {availablePhotos.map(p => (
              <option key={`before-${p.id}`} value={p.id}>
                {format(new Date(p.takenAt), 'MMM d, yyyy')} {p.bodyWeight ? `(${p.bodyWeight} kg)` : ''}
              </option>
            ))}
          </select>
        </div>
        <div className="hidden md:flex flex-col items-center justify-center w-8 text-muted-foreground pt-6">vs</div>
        <div className="flex flex-col w-full md:w-1/2 gap-2">
          <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">After</label>
          <select 
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            value={afterPhotoId}
            onChange={(e) => setAfterPhotoId(e.target.value)}
          >
            {availablePhotos.map(p => (
              <option key={`after-${p.id}`} value={p.id}>
                {format(new Date(p.takenAt), 'MMM d, yyyy')} {p.bodyWeight ? `(${p.bodyWeight} kg)` : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 rounded-xl overflow-hidden bg-muted aspect-[3/4] relative border border-border">
          {beforePhoto ? (
            <CldImage
              src={beforePhoto.publicId}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              alt="Before Photo"
              className="object-cover"
            />
          ) : (
             <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">Select a photo</div>
          )}
          {beforePhoto && (
            <div className="absolute top-2 left-2 px-3 py-1 bg-black/60 backdrop-blur-md rounded-md">
              <span className="text-white text-sm font-semibold tracking-wider">BEFORE</span>
            </div>
          )}
        </div>

        <div className="flex-1 rounded-xl overflow-hidden bg-muted aspect-[3/4] relative border border-border">
          {afterPhoto ? (
            <CldImage
              src={afterPhoto.publicId}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              alt="After Photo"
              className="object-cover"
            />
          ) : (
             <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">Select a photo</div>
          )}
          {afterPhoto && (
            <div className="absolute top-2 right-2 px-3 py-1 bg-forge-orange/80 backdrop-blur-md rounded-md">
              <span className="text-white text-sm font-semibold tracking-wider">AFTER</span>
            </div>
          )}
        </div>
      </div>

      {beforePhoto && afterPhoto && beforePhoto.bodyWeight && afterPhoto.bodyWeight && (
        <div className="flex justify-center mt-2">
          <div className="px-6 py-3 bg-card border border-border rounded-full flex gap-4 text-sm font-medium">
            <span>Weight Diff:</span>
            <span className={afterPhoto.bodyWeight < beforePhoto.bodyWeight ? 'text-green-500' : 'text-red-500'}>
              {(afterPhoto.bodyWeight - beforePhoto.bodyWeight).toFixed(1)} kg
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
