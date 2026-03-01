'use client';

import { useState } from 'react';
import { CldUploadWidget } from 'next-cloudinary';
import { Camera, Loader2 } from 'lucide-react';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { saveGalleryPhotoAction } from '@/server/actions/gallery.actions';
import { toast } from 'sonner';

interface IUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UploadModal = ({ isOpen, onClose }: IUploadModalProps) => {
  const [photoData, setPhotoData] = useState<{ url: string; publicId: string } | null>(null);
  const [bodyWeight, setBodyWeight] = useState('');
  const [isPrivate, setIsPrivate] = useState(true);
  const [takenAt, setTakenAt] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [isSaving, setIsSaving] = useState(false);

  const resetState = () => {
    setPhotoData(null);
    setBodyWeight('');
    setIsPrivate(true);
    setTakenAt(new Date().toISOString().split('T')[0]);
    setIsSaving(false);
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoData) return;

    setIsSaving(true);
    try {
      const res = await saveGalleryPhotoAction({
        url: photoData.url,
        publicId: photoData.publicId,
        isPrivate,
        takenAt: new Date(takenAt),
        bodyWeight: bodyWeight ? parseFloat(bodyWeight) : undefined,
      });

      if (res.success) {
        toast.success('Photo saved to gallery!');
        handleClose();
      } else {
        toast.error(res.error || 'Failed to save photo');
      }
    } catch (error) {
      console.error(error);
      toast.error('An unexpected error occurred');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Upload Progress Photo</DialogTitle>
        </DialogHeader>

        {!photoData ? (
          <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-border rounded-xl bg-card/30">
            {process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ? (
              <CldUploadWidget
                signatureEndpoint="/api/cloudinary/sign"
                onSuccess={(result) => {
                  if (result.info && typeof result.info === 'object') {
                    setPhotoData({
                      url: result.info.secure_url,
                      publicId: result.info.public_id,
                    });
                  }
                }}
              >
                {({ open }) => (
                  <div className="flex flex-col items-center gap-4 text-center">
                    <div className="w-16 h-16 rounded-full bg-forge-orange/10 text-forge-orange flex items-center justify-center">
                      <Camera className="w-8 h-8" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="font-medium text-foreground">Add new photo</p>
                      <p className="text-sm text-muted-foreground">Select a photo from your device</p>
                    </div>
                    <Button onClick={() => open()} className="mt-2 text-white forge-gradient shadow-md">
                      Choose File
                    </Button>
                  </div>
                )}
              </CldUploadWidget>
            ) : (
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="w-16 h-16 rounded-full bg-destructive/10 text-destructive flex items-center justify-center">
                  <Camera className="w-8 h-8" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-medium text-foreground">Upload Unavailable</p>
                  <p className="text-sm text-muted-foreground">Gallery is not configured. Missing Cloudinary API key.</p>
                </div>
                <Button variant="outline" onClick={handleClose} className="mt-2">
                  Close
                </Button>
              </div>
            )}
          </div>
        ) : (
          <form onSubmit={handleSave} className="flex flex-col gap-5 mt-4">
            <div className="relative w-full h-48 rounded-lg overflow-hidden border border-border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photoData.url} alt="Preview" className="w-full h-full object-cover" />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="takenAt">Date Taken</Label>
              <Input
                id="takenAt"
                type="date"
                value={takenAt}
                onChange={(e) => setTakenAt(e.target.value)}
                required
                className="bg-background"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="weight">Body Weight (kg) - Optional</Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                placeholder="e.g. 75.5"
                value={bodyWeight}
                onChange={(e) => setBodyWeight(e.target.value)}
                className="bg-background"
              />
            </div>

            <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-card/30">
              <div className="flex flex-col gap-0.5">
                <Label htmlFor="private" className="text-base font-medium">Keep Private</Label>
                <p className="text-xs text-muted-foreground">Requires PIN to view</p>
              </div>
              <Switch
                id="private"
                checked={isPrivate}
                onCheckedChange={setIsPrivate}
              />
            </div>

            <Button type="submit" disabled={isSaving} className="w-full text-white forge-gradient mt-2">
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...
                </>
              ) : (
                'Save to Gallery'
              )}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
