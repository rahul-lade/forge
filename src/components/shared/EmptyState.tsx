import { type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface IEmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

const EmptyState = ({ icon: Icon, title, description, action }: IEmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-black/40 border border-white/5 rounded-xl backdrop-blur-sm shadow-xl max-w-lg mx-auto mt-12">
      <div className="h-16 w-16 bg-white/5 text-forge-orange rounded-full flex items-center justify-center mb-4">
        <Icon className="h-8 w-8" />
      </div>
      <h3 className="text-xl font-bold tracking-tight text-white mb-2">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-sm">{description}</p>
      
      {action ? (
        <Button onClick={action.onClick} className="bg-white text-black hover:bg-white/90">
          {action.label}
        </Button>
      ) : null}
    </div>
  );
};

export default EmptyState;
