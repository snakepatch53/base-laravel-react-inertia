import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';

export function FormContainer({ isShow = true, onSubmit = null, className = '', children, ...props }) {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit?.(e);
    };
    if (!isShow) return null;

    return (
        <AnimatePresence>
            <motion.form
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSubmit}
                className={cn('grid gap-5 md:grid-cols-2', className)}
                noValidate
                {...props}
            >
                {children}
            </motion.form>
        </AnimatePresence>
    );
}
