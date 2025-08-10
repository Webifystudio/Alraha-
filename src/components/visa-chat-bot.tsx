
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { continueVisaApplication, VisaApplicationState } from '@/actions/visa-actions';
import { Send, Bot, User, CornerDownLeft, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Part } from 'genkit';

type ChatMessage = VisaApplicationState['messages'][number];

const initialMessages: ChatMessage[] = [
    {
        role: 'model',
        content: [{ text: "Hello! I'm Al Raha AI, your personal assistant for visa applications. Are you ready to begin your Family Visa application process?" }],
    }
];

function getMessageText(message: ChatMessage): string {
    return message.content
        .map(part => part.text)
        .filter(Boolean)
        .join('\n');
}

export const VisaChatBot = () => {
  const [state, setState] = useState<VisaApplicationState>({
    messages: initialMessages,
    status: 'initial',
  });
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
     setTimeout(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'smooth',
            });
        }
    }, 100);
  };
  
  useEffect(scrollToBottom, [state.messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    
    // Create a history with the new user message
    const newHistory: ChatMessage[] = [...state.messages, { role: 'user', content: [{ text: input }] }];
    setState(prevState => ({ ...prevState, messages: newHistory }));

    const currentInput = input;
    setInput('');

    const newState = await continueVisaApplication({ ...state, messages: state.messages }, currentInput);
    setState(newState);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-background rounded-lg border shadow-lg">
      <div className="p-4 border-b flex items-center gap-3">
        <Bot className="h-8 w-8 text-primary" />
        <div>
            <h2 className="text-lg font-bold">Al Raha AI Assistant</h2>
            <p className="text-sm text-muted-foreground">Visa Application</p>
        </div>
      </div>
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {state.messages.filter(msg => msg.role !== 'tool').map((msg, index) => {
             const textContent = getMessageText(msg);
             if (!textContent) return null;

             return (
                <div
                key={index}
                className={cn(
                    'flex items-end gap-2',
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                )}
                >
                    {msg.role === 'model' && <Bot className="h-6 w-6 text-primary shrink-0" />}
                    <div
                        className={cn(
                        'p-3 rounded-lg max-w-xs md:max-w-md break-words',
                        msg.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        )}
                    >
                        {textContent}
                </div>
                {msg.role === 'user' && <User className="h-6 w-6 text-muted-foreground shrink-0" />}
                </div>
             )
          })}
           {isLoading && (
              <div className="flex items-end gap-2 justify-start">
                  <Bot className="h-6 w-6 text-primary shrink-0" />
                  <div className="p-3 rounded-lg bg-muted flex items-center justify-center">
                     <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                  </div>
              </div>
            )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            autoComplete="off"
            disabled={isLoading}
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            <Send className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </div>
    </div>
  );
};
