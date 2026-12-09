import useIntl from '@/hooks/common/use-intl';
import { asset, cn } from '@/lib/utils';
import type { GuestT, HistoryChatT, InfoT } from '@/types';
import { router, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Plus, SendIcon, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { toast } from 'react-toastify';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import { create } from 'zustand';

const useChatStore = create<{
    messages: HistoryChatT[];
    setMessages: (messages: HistoryChatT[]) => void;

    message: string;
    setMessage: (message: string) => void;

    progress: boolean;
    setProgress: (progress: boolean) => void;
}>((set) => ({
    messages: [],
    setMessages: (messages) => set({ messages }),

    message: '',
    setMessage: (message) => set({ message }),

    progress: false,
    setProgress: (progress) => set({ progress }),
}));

export default function FloatingChat() {
    const { guest } = usePage<{ guest: GuestT }>().props;
    const { setMessages } = useChatStore();
    useEffect(() => {
        if (!guest?.historyChats) return;
        setMessages(guest.historyChats);
    }, [guest.historyChats, setMessages]);
    const [open, setOpen] = useState<boolean>(false);
    const modalRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (!open) return;
        const handleClickOutside = (event: MouseEvent) => modalRef.current && !modalRef.current.contains(event.target as Node) && setOpen(false);
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [open]);
    const toggleOpen = () => setOpen((prev) => !prev);
    if (!guest?.isAvailable) return null;

    return (
        <div className="fixed right-5 bottom-5 z-20">
            <div className="relative">
                <AnimatePresence>
                    {open && (
                        <motion.div
                            ref={modalRef}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.3 }}
                            className="dark:bg-c3/50 absolute right-0 bottom-[calc(100%+1rem)] h-[calc(100dvh-11rem)] max-h-120 w-[calc(100dvw-3rem)] max-w-96 overflow-hidden rounded-xl border bg-white shadow-xl dark:border-white/10 dark:backdrop-blur-md"
                        >
                            <ChatContent open={open} setOpen={setOpen} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <button
                className="from-c1 to-c2 group relative flex size-14 items-center justify-center rounded-full bg-linear-to-br shadow-xl transition-all duration-300"
                onClick={toggleOpen}
            >
                <MessageCircle className="size-6 text-white" />
            </button>
        </div>
    );
}

export function ChatContent({ open = false, setOpen, className = '' }: { open: boolean; setOpen: (open: boolean) => void; className?: string }) {
    const { info } = usePage<{ info: InfoT }>().props;
    const { guest } = usePage<{ guest: GuestT }>().props;
    const { t } = useIntl();
    const { messages, setMessages, message, setMessage, progress, setProgress } = useChatStore();
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (open && messagesEndRef.current) messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }, [messages, progress, open]);
    useEffect(() => {
        if (!open) return;
        textareaRef?.current?.focus();
    }, [open]);

    const addNewMessage = (newMessage: HistoryChatT) => setMessages([...messages, newMessage]);
    const handleSend = () => {
        if (!message.trim()) return;
        setProgress(true);
        const randomId: number = Math.floor(Math.random() * 1000000);
        addNewMessage({ id: randomId, role: 'user', content: message } as HistoryChatT);
        setMessage('');
        router.post(
            route('web.chat-message.new'),
            { message, session_id: guest?.session_id },
            {
                preserveScroll: true,
                onSuccess: (res) => setMessages((res.props as unknown as { guest: GuestT })?.guest?.historyChats || []),
                onError: (err) => {
                    console.error(err);
                    toast.error(t('Error al enviar el mensaje', 'Error sending message'));
                },
                onFinish: () => {
                    setProgress(false);
                    setTimeout(() => textareaRef?.current?.focus(), 100);
                },
            },
        );
    };
    const handleNewChat = () => {
        setProgress(true);
        router.post(
            route('web.chat-message.delete'),
            { session_id: guest?.session_id },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setMessages([]);
                    setMessage('');
                    setProgress(false);
                    toast.success(t('Nuevo chat creado', 'New chat created'));
                },
                onError: (err) => {
                    console.error(err);
                    toast.error(t('Error al crear un nuevo chat', 'Error creating new chat'));
                },
            },
        );
    };
    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key !== 'Enter' || e.shiftKey) return;
        e.preventDefault();
        handleSend();
    };
    return (
        <div className={cn('flex h-full flex-col', className)}>
            <div className="from-c1 to-c2 flex items-center bg-linear-to-r px-2 py-2 text-sm text-white">
                <div className="grid flex-1 grid-cols-[auto_1fr] items-center gap-2">
                    <img src={info?.favicon} alt={info?.name} className="size-7 rounded-full bg-white" />
                    <span className="truncate">{info?.name}</span>
                </div>
                <ChatBtn icon={Plus} onClick={handleNewChat} tooltip={t('Nuevo Chat', 'New chat')} />
                <ChatBtn icon={X} onClick={() => setOpen(false)} tooltip={t('Cerrar Chat', 'Close chat')} />
            </div>
            <div className="scroll-style dark:bg-c3 flex flex-1 flex-col gap-5 overflow-y-auto bg-gray-100 p-2">
                <AnimatePresence>
                    {messages?.map((chat: HistoryChatT) => <ChatMessage key={chat.id} chat={chat} />)}
                    {progress && <ChatMessage chat={{ role: 'assistant' } as HistoryChatT} animating />}
                </AnimatePresence>
                <div ref={messagesEndRef} />
            </div>
            <label className={cn('flex cursor-text border-t p-5 dark:border-t-white/5', { 'dark:bg-c2 cursor-default bg-gray-100': progress })}>
                <textarea
                    ref={textareaRef}
                    className="field-sizing-content w-full resize-none rounded text-sm outline-0 disabled:cursor-default"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={t('Escribe tu mensaje...', 'Type your message...')}
                    disabled={progress}
                />
                <button onClick={handleSend} className="">
                    <SendIcon className="text-c1 size-5" />
                </button>
            </label>
        </div>
    );
}

function ChatMessage({ chat, animating = false }: { chat?: HistoryChatT; animating?: boolean }) {
    const { info } = usePage<{ info: InfoT }>().props;
    const isAssistant = chat?.role === 'assistant';

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className={cn('flex gap-2', { 'flex-row-reverse': !isAssistant })}
        >
            <img
                src={isAssistant ? info?.favicon : asset('img/statics/user.webp')}
                alt="User"
                className="from-c1 to-c2 dark:from-c1/30 dark:to-c2/30 size-8 max-w-8 flex-1 rounded-full bg-linear-to-br object-cover"
            />
            <div
                className={cn(
                    'prose dark:prose-invert prose-sm prose-img:rounded-xl! prose-img:w-full rounded-lg border border-transparent px-5 py-3 text-xs shadow',
                    {
                        'bg-white dark:border-white/5 dark:bg-white/5': isAssistant,
                        'from-c1 to-c2 dark:from-c1/50 dark:to-c2/50 bg-linear-to-br text-white': !isAssistant,
                    },
                )}
            >
                {chat && (
                    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
                        {chat.content}
                    </ReactMarkdown>
                )}
                {animating && (
                    <div className="flex h-3 items-center gap-1">
                        {[1, 2, 3].map((i) => (
                            <motion.span
                                key={i}
                                className="inline-block size-1.5 rounded-full bg-gray-400 dark:bg-white/50"
                                animate={{ scale: [1, 0.5, 1] }}
                                transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity, repeatType: 'reverse' }}
                                style={{ opacity: animating ? 1 : 0 }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </motion.div>
    );
}

function ChatBtn({ icon: Icon, onClick, tooltip }) {
    return (
        <button className="group/chatbtn relative p-2 opacity-70 hover:opacity-100" onClick={onClick}>
            <Icon className="size-5" />
            <span className="absolute top-full -right-1 mb-1 max-h-0 w-max overflow-hidden rounded bg-black/50 px-2 text-xs text-white opacity-0 backdrop-blur-md transition-all duration-200 group-hover/chatbtn:max-h-20 group-hover/chatbtn:py-1 group-hover/chatbtn:opacity-100">
                {tooltip}
            </span>
        </button>
    );
}
