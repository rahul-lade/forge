'use client';

import { useState, useEffect, useRef } from 'react';
import { Send, Plus, MessageSquare, Bot, User, Menu } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { getChatMessagesAction, sendMessageAction } from '@/server/actions/ai.actions';
import { type AiChat, type AiMessage } from '@/generated/prisma/client/client';

interface IPageClientProps {
    initialChats: Array<AiChat>;
    userId: string;
}

const PageClient = ({ initialChats, userId }: IPageClientProps) => {
    const [chats, setChats] = useState<Array<AiChat>>(initialChats);
    const [activeChatId, setActiveChatId] = useState<string | null>(null);
    const [messages, setMessages] = useState<Array<AiMessage>>([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Load messages when active chat changes
    useEffect(() => {
        if (!activeChatId) {
            setMessages([]);
            return;
        }

        const fetchMessages = async () => {
            try {
                const data = await getChatMessagesAction(activeChatId);
                setMessages(data);
            } catch (error) {
                toast.error('Failed to load chat history');
            }
        };

        fetchMessages();
    }, [activeChatId]);

    // Scroll to bottom on new message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const handleSendMessage = async (e?: React.FormEvent) => {
        e?.preventDefault();
        
        if (!inputValue.trim()) return;

        const currentInput = inputValue.trim();
        setInputValue('');
        setIsLoading(true);

        // Optimistic update for UI
        const tempUserMsg: AiMessage = {
            id: `temp-${Date.now()}`,
            chatId: activeChatId || 'temp-chat',
            role: 'user',
            content: currentInput,
            createdAt: new Date(),
        };

        setMessages((prev) => [...prev, tempUserMsg]);

        try {
            const result = await sendMessageAction(activeChatId, currentInput);
            
            if (!result.success || !result.message) {
                throw new Error(result.error || 'Failed to send message');
            }

            // If it was a new chat, update the active chat and the chat list
            if (!activeChatId && result.chatId) {
                setActiveChatId(result.chatId);
                
                // Fetch updated chat list to get the new title
                // We're doing a simplified local update here to avoid an extra network call
                const newChat: AiChat = {
                    id: result.chatId,
                    userId,
                    title: currentInput.length > 30 ? currentInput.substring(0, 30) + '...' : currentInput,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                };
                setChats((prev) => [newChat, ...prev]);
            }

            // Add the AI response
            setMessages((prev) => [...prev, result.message as AiMessage]);

        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Something went wrong');
            // Remove the optimistic message on failure
            setMessages((prev) => prev.filter((msg) => msg.id !== tempUserMsg.id));
        } finally {
            setIsLoading(false);
        }
    };

    const handleNewChat = () => {
        setActiveChatId(null);
        setMessages([]);
    };

    // --- Components ---

    const ChatList = () => (
        <div className="flex flex-col gap-2 p-4 h-full">
            <Button
                onClick={handleNewChat}
                variant="default"
                className="w-full justify-start gap-2 mb-4"
            >
                <Plus className="h-4 w-4" />
                New Conversation
            </Button>
            
            <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 px-2">
                Recent Chats
            </div>
            
            <ScrollArea className="flex-1 -mx-2">
                <div className="flex flex-col gap-1 px-2">
                    {chats.map((chat) => (
                        <button
                            key={chat.id}
                            onClick={() => setActiveChatId(chat.id)}
                            className={cn(
                                "flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-left transition-colors",
                                activeChatId === chat.id 
                                    ? "bg-zinc-800 text-forge-orange" 
                                    : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
                            )}
                        >
                            <MessageSquare className="h-4 w-4 shrink-0" />
                            <span className="truncate">{chat.title || 'New Chat'}</span>
                        </button>
                    ))}
                    {chats.length === 0 && (
                        <div className="text-sm text-zinc-500 text-center py-4 px-2">
                            No recent conversations.
                        </div>
                    )}
                </div>
            </ScrollArea>
        </div>
    );

    return (
        <div className="flex h-[calc(100vh-4rem)] bg-zinc-950 overflow-hidden">
            {/* Desktop Sidebar */}
            <div className="w-80 border-r border-zinc-800 hidden md:block bg-zinc-950/50">
                <ChatList />
            </div>

            {/* Mobile Sidebar (Sheet) */}
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="md:hidden absolute top-4 left-4 z-10">
                        <Menu className="h-5 w-5" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 p-0 border-r border-zinc-800 bg-zinc-950">
                    <ChatList />
                </SheetContent>
            </Sheet>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col relative w-full max-w-4xl mx-auto">
                {/* Header (Mobile only spacing) */}
                <div className="h-14 md:hidden" />

                {/* Messages Area */}
                <ScrollArea className="flex-1 p-4 md:p-6">
                    <div className="flex flex-col gap-6 pb-4">
                        {messages.length === 0 && !isLoading && (
                            <div className="flex flex-col items-center justify-center h-full min-h-[50vh] text-center gap-4 text-zinc-500">
                                <div className="h-16 w-16 rounded-full bg-forge-orange/10 flex items-center justify-center">
                                    <Bot className="h-8 w-8 text-forge-orange" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-zinc-300 mb-2">Forge AI Coach</h2>
                                    <p className="max-w-sm">
                                        Ask me anything about your workouts, nutrition, or general fitness goals. 
                                        I can see your recent activity to give you personalized advice!
                                    </p>
                                </div>
                            </div>
                        )}

                        {messages.map((msg) => (
                            <div 
                                key={msg.id} 
                                className={cn(
                                    "flex gap-4 max-w-[85%]",
                                    msg.role === 'user' ? "self-end flex-row-reverse" : "self-start"
                                )}
                            >
                                <div className={cn(
                                    "flex items-center justify-center h-8 w-8 rounded-full shrink-0",
                                    msg.role === 'user' ? "bg-zinc-800" : "bg-forge-orange text-black"
                                )}>
                                    {msg.role === 'user' ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
                                </div>
                                <div className={cn(
                                    "px-4 py-3 rounded-2xl text-sm whitespace-pre-wrap leading-relaxed",
                                    msg.role === 'user' 
                                        ? "bg-zinc-800 text-zinc-100 rounded-tr-sm" 
                                        : "bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-tl-sm"
                                )}>
                                    {msg.content}
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div className="flex gap-4 max-w-[85%] self-start">
                                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-forge-orange text-black shrink-0">
                                    <Bot className="h-5 w-5" />
                                </div>
                                <div className="px-5 py-4 rounded-2xl bg-zinc-900 border border-zinc-800 rounded-tl-sm flex items-center gap-1.5">
                                    <div className="w-2 h-2 rounded-full bg-zinc-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <div className="w-2 h-2 rounded-full bg-zinc-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <div className="w-2 h-2 rounded-full bg-zinc-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </ScrollArea>

                {/* Input Area */}
                <div className="p-4 bg-zinc-950/80 backdrop-blur-md border-t border-zinc-900 mt-auto">
                    <form 
                        onSubmit={handleSendMessage}
                        className="flex items-center gap-3 relative max-w-3xl mx-auto"
                    >
                        <Input
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Ask your AI coach..."
                            className="flex-1 bg-zinc-900/50 border-zinc-800 focus-visible:ring-forge-orange/50 h-12 rounded-xl pr-12"
                            disabled={isLoading}
                        />
                        <Button 
                            type="submit" 
                            size="icon" 
                            disabled={!inputValue.trim() || isLoading}
                            className="absolute right-1.5 top-1.5 h-9 w-9 bg-forge-orange hover:bg-forge-orange/90 text-black rounded-lg transition-all"
                        >
                            <Send className="h-4 w-4 ml-0.5" />
                            <span className="sr-only">Send message</span>
                        </Button>
                    </form>
                    <div className="text-center mt-2 text-[10px] text-zinc-600">
                        Forge AI can make mistakes. Consider verifying important fitness advice.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PageClient;
