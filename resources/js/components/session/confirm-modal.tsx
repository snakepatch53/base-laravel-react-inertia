import Button from '@/components/session/button';
import useConfirmModal from '@/hooks/session/use-confirm-modal';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export default function ConfirmModal() {
    const { isLoading, isOpen, title, subtitle, onConfirm, onCancel } = useConfirmModal();

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={cn(
                            'absolute inset-0 flex cursor-pointer items-center justify-center bg-white/20 backdrop-blur-sm dark:bg-black/20',
                            {
                                'z-11 cursor-not-allowed': isLoading,
                            },
                        )}
                        onClick={isLoading ? undefined : onCancel}
                    >
                        {isLoading && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} exit={{ opacity: 0 }} className="flex items-center gap-1">
                                <Loader2 className="size-4 animate-spin" />
                                Loading...
                            </motion.div>
                        )}
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="bg-background text-foreground relative z-10 w-96 rounded-lg p-6 shadow-lg"
                    >
                        <h2 className="text-lg font-semibold">{title}</h2>
                        <p className="mt-2 text-sm">{subtitle}</p>
                        <div className="mt-4 flex justify-end space-x-2">
                            <Button onClick={onCancel} label="Cancel" />
                            <Button variant="destructive" onClick={onConfirm} label="Confirm" />
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
