import { create } from 'zustand';

type ConfirmModalStoreT = {
    isLoading: boolean;
    setIsLoading: (isLoading: boolean) => void;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    title: string;
    setTitle: (title: string) => void;
    subtitle: string;
    setSubtitle: (subtitle: string) => void;
    onConfirm: () => void | Promise<void>;
    setOnConfirm: (onConfirm: () => void | Promise<void>) => void;
    onCancel?: () => void;
    setOnCancel: (onCancel: () => void) => void;
};
const useConfirmModalStore = create<ConfirmModalStoreT>((set) => ({
    isLoading: false,
    setIsLoading: (isLoading) => set({ isLoading }),
    isOpen: false,
    setIsOpen: (isOpen) => set({ isOpen }),
    title: '',
    setTitle: (title) => set({ title }),
    subtitle: '',
    setSubtitle: (subtitle) => set({ subtitle }),
    onConfirm: () => {},
    setOnConfirm: (onConfirm) => set({ onConfirm }),
    onCancel: () => {},
    setOnCancel: (onCancel) => set({ onCancel }),
}));

export default function useConfirmModal() {
    const { isLoading, setIsLoading, isOpen, title, subtitle, onConfirm, onCancel } = useConfirmModalStore();

    return {
        isLoading,
        isOpen,
        title,
        subtitle,
        onConfirm: async () => {
            setIsLoading(true);
            await onConfirm();
            setIsLoading(false);
            closeConfirmModal();
        },
        onCancel: () => {
            onCancel();
            closeConfirmModal();
        },
        open: openConfirmModal,
        close: closeConfirmModal,
    };
}

export function openConfirmModal(title: string, subtitle: string, onConfirm: () => void | Promise<void>, onCancel?: () => void) {
    const { setIsOpen, setTitle, setSubtitle, setOnConfirm, setOnCancel } = useConfirmModalStore.getState();
    setTitle(title);
    setSubtitle(subtitle);
    setOnConfirm(() => onConfirm());
    setOnCancel(() => onCancel?.());
    setIsOpen(true);
}

export function closeConfirmModal() {
    const { setIsOpen, setTitle, setSubtitle, setOnConfirm, setOnCancel } = useConfirmModalStore.getState();
    setTitle('');
    setSubtitle('');
    setOnConfirm(() => {});
    setOnCancel(() => {});
    setIsOpen(false);
}
