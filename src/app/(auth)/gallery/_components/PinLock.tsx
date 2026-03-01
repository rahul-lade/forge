'use client';

import { useState } from 'react';
import { Lock, Unlock, AlertCircle } from 'lucide-react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { verifyGalleryPinAction, setGalleryPinAction } from '@/server/actions/gallery.actions';
import { toast } from 'sonner';

interface IPinLockProps {
  isUnlocked: boolean;
  setIsUnlocked: (val: boolean) => void;
  hasPinSetup: boolean;
}

export const PinLock = ({ isUnlocked, setIsUnlocked, hasPinSetup }: IPinLockProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length < 4) {
      toast.error('PIN must be at least 4 characters');
      return;
    }
    
    setIsSubmitting(true);
    try {
      if (!hasPinSetup) {
        if (pin !== confirmPin) {
          toast.error('PINs do not match');
          return;
        }
        const res = await setGalleryPinAction(pin);
        if (res.success) {
          toast.success('Privacy PIN set up successfully!');
          setIsUnlocked(true);
          setIsOpen(false);
          // Small reload or state update logic to sync `hasPinSetup` can go here, but since it's just local session it's fine
        } else {
          toast.error(res.error || 'Failed to set PIN');
        }
      } else {
        const res = await verifyGalleryPinAction(pin);
        if (res.success) {
          toast.success('Gallery unlocked!');
          setIsUnlocked(true);
          setIsOpen(false);
        } else {
          toast.error(res.error || 'Incorrect PIN');
        }
      }
    } catch (error) {
      console.error(error);
      toast.error('An error occurred');
    } finally {
      setIsSubmitting(false);
      setPin('');
      setConfirmPin('');
    }
  };

  if (isUnlocked) {
    return (
      <Button 
        variant="outline" 
        size="sm" 
        className="flex items-center gap-2 text-green-500 border-green-500/20 bg-green-500/10 hover:bg-green-500/20"
        onClick={() => setIsUnlocked(false)}
      >
        <Unlock className="w-4 h-4" />
        <span className="hidden sm:inline">Unlocked</span>
      </Button>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className="flex items-center gap-2 text-muted-foreground border-border/50 bg-background hover:bg-muted"
        >
          <Lock className="w-4 h-4" />
          <span className="hidden sm:inline">Locked</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>{hasPinSetup ? 'Unlock Gallery' : 'Set Up Gallery PIN'}</DialogTitle>
          <DialogDescription>
            {hasPinSetup 
              ? 'Enter your PIN to view private photos.' 
              : 'Create a PIN to protect your private progress photos.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
          <div className="flex flex-col gap-1">
            <Input
              type="password"
              placeholder={hasPinSetup ? "Enter PIN" : "Create 4+ digit PIN"}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              maxLength={8}
              required
              className="text-center tracking-widest text-lg"
              autoFocus
            />
          </div>

          {!hasPinSetup ? (
            <div className="flex flex-col gap-1">
              <Input
                type="password"
                placeholder="Confirm PIN"
                value={confirmPin}
                onChange={(e) => setConfirmPin(e.target.value)}
                maxLength={8}
                required
                className="text-center tracking-widest text-lg"
              />
            </div>
          ) : null}

          {!hasPinSetup ? (
            <div className="flex items-start gap-2 text-xs text-muted-foreground bg-muted/50 p-3 rounded-lg mt-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-forge-orange" />
              <p>This PIN protects your private uploads. If you forget it, you won&apos;t be able to access private photos on this device.</p>
            </div>
          ) : null}

          <Button type="submit" className="w-full mt-2" disabled={isSubmitting}>
            {isSubmitting ? 'Verifying...' : hasPinSetup ? 'Unlock' : 'Set PIN'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
