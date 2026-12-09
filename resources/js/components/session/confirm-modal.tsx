import { Button } from '@/components/common/ui/button';
import { Modal } from '@/components/common/ui/modal';
import useConfirmModal from '@/hooks/session/use-confirm-modal';

export default function ConfirmModal() {
    const { isOpen, title, subtitle, onConfirm, onCancel, isLoading } = useConfirmModal();

    return (
        <Modal
            open={isOpen}
            onClose={() => !isLoading && onCancel()}
            title={title}
            description={subtitle}
            size="sm"
            footer={
                <>
                    <Button variant="outline" label="Cancelar" onClick={() => !isLoading && onCancel()} disabled={isLoading} />
                    <Button variant="danger" label="Confirmar" onClick={() => onConfirm()} loading={isLoading} />
                </>
            }
        >
            <p className="text-foreground-muted text-sm leading-relaxed dark:text-white/50">
                Revisá la información antes de continuar. Esta acción se registra en el panel.
            </p>
        </Modal>
    );
}
