import { Skeleton } from '@/components/ui/skeleton';

const Loading = () => {
    return (
        <div className="flex h-[calc(100vh-4rem)] bg-zinc-950">
           {/* Sidebar Skeleton */}
           <div className="w-80 border-r border-zinc-800 p-4 hidden md:flex flex-col gap-4">
             <Skeleton className="h-10 w-full" />
             <Skeleton className="h-16 w-full" />
             <Skeleton className="h-16 w-full" />
             <Skeleton className="h-16 w-full" />
           </div>

           {/* Main Chat Area Skeleton */}
           <div className="flex-1 flex flex-col p-4 w-full relative">
               <div className="flex-1 flex flex-col gap-6 p-4">
                    <Skeleton className="h-12 w-3/4 self-end" />
                    <Skeleton className="h-24 w-3/4 self-start" />
                    <Skeleton className="h-12 w-1/2 self-end" />
                    <Skeleton className="h-48 w-3/4 self-start" />
               </div>
               <div className="p-4 bg-zinc-950/80 backdrop-blur-sm border-t border-zinc-900">
                    <Skeleton className="h-14 w-full" />
               </div>
           </div>
        </div>
    );
}

export default Loading;
