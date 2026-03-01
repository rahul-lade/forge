'use client';

import { Dumbbell, LayoutTemplate, Plus } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { type ITemplateData } from '@/interfaces/workout';

interface ITemplateSelectorProps {
  templates: Array<ITemplateData>;
  onSelect: (templateId: string | null) => void;
}

const TemplateSelector = ({ templates, onSelect }: ITemplateSelectorProps) => {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight text-white">Choose a Template</h2>
        <p className="text-muted-foreground">Select a pre-built workout template or start fresh.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Blank Workout Card */}
        <Card 
          onClick={() => onSelect(null)}
          className="flex flex-col items-center justify-center min-h-[160px] gap-3 p-6 cursor-pointer border-dashed border-2 border-white/10 hover:border-forge-orange/50 hover:bg-forge-orange/5 transition-all bg-transparent group"
        >
          <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-forge-orange/20 transition-colors">
            <Plus className="h-6 w-6 text-white group-hover:text-forge-orange" />
          </div>
          <h3 className="font-semibold text-lg text-white">Blank Workout</h3>
        </Card>

        {/* Template Cards */}
        {templates.map((template) => (
          <Card 
            key={template.id}
            onClick={() => onSelect(template.id)}
            className="flex flex-col gap-3 p-5 cursor-pointer bg-black/40 border-white/5 hover:border-forge-orange/50 transition-colors backdrop-blur-sm h-full"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg text-white line-clamp-1 flex-1 pr-2">{template.name}</h3>
              <div className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                <LayoutTemplate className="h-4 w-4 text-forge-orange" />
              </div>
            </div>
            
            {template.description ? (
              <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{template.description}</p>
            ) : null}

            <div className="flex flex-col mt-auto pt-4 gap-3">
              <div className="flex items-center gap-1.5 text-sm text-white/80">
                <Dumbbell className="h-4 w-4 text-forge-orange" />
                <span className="font-medium">{template.exercises.length} Exercises</span>
              </div>
              
              <div className="flex gap-1.5 flex-wrap">
                {template.muscleGroups.map((mg) => (
                  <Badge key={mg} variant="outline" className="text-[10px] px-2 py-0 h-5 border-white/10 uppercase font-medium tracking-wider">
                    {mg.replace('_', ' ')}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;
