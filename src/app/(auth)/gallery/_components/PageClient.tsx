'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { PinLock } from './PinLock';
import { UploadModal } from './UploadModal';
import { PhotoGrid } from './PhotoGrid';
import { BeforeAfterCompare } from './BeforeAfterCompare';
import { ProgressTimeline } from './ProgressTimeline';

export interface IGalleryPhoto {
  id: string;
  url: string;
  publicId: string;
  isPrivate: boolean;
  takenAt: Date;
  bodyWeight?: number | null;
}

interface IPageClientProps {
  initialPhotos: IGalleryPhoto[];
  hasPinSetup: boolean;
}

const PageClient = ({ initialPhotos, hasPinSetup }: IPageClientProps) => {
  const [photos] = useState(initialPhotos);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  return (
    <div className="flex flex-col gap-6 p-6 max-w-6xl mx-auto h-full min-h-[80vh]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gym Gallery</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Track your physical progress visually and keep it private.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <PinLock 
            isUnlocked={isUnlocked} 
            setIsUnlocked={setIsUnlocked} 
            hasPinSetup={hasPinSetup} 
          />
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white transition-opacity rounded-lg shadow-sm hover:opacity-90 forge-gradient"
            onClick={() => setShowUploadModal(true)}
          >
            Upload Photo
          </button>
        </div>
      </div>

      <Tabs defaultValue="grid" className="w-full flex-1 flex flex-col mt-4">
        <TabsList className="self-start mb-6">
          <TabsTrigger value="grid">Grid View</TabsTrigger>
          <TabsTrigger value="compare">Compare</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>
        
        <div className="flex-1 w-full bg-card/30 border border-border/50 rounded-xl p-4 md:p-6 shadow-sm backdrop-blur-md">
          <TabsContent value="grid" className="m-0 h-full data-[state=inactive]:hidden outline-none">
            <PhotoGrid photos={photos} isUnlocked={isUnlocked} />
          </TabsContent>
          
          <TabsContent value="compare" className="m-0 h-full data-[state=inactive]:hidden outline-none">
            <BeforeAfterCompare photos={photos} isUnlocked={isUnlocked} />
          </TabsContent>
          
          <TabsContent value="timeline" className="m-0 h-full data-[state=inactive]:hidden outline-none">
            <ProgressTimeline photos={photos} />
          </TabsContent>
        </div>
      </Tabs>

      <UploadModal 
        isOpen={showUploadModal} 
        onClose={() => setShowUploadModal(false)} 
      />
    </div>
  );
};

export default PageClient;
