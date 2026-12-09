import Button from '@/components/session/button';
import { Table, Td, TdActions, Th } from '@/components/session/table';
import useDate from '@/hooks/common/use-date';
import useCrud from '@/hooks/session/use-crud';
import AppLayout from '@/layouts/session/app-layout';
import type { MailT } from '@/types';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';

export default function Mails({ mails }: { mails: MailT[] }) {
    const { setDeleteMode } = useCrud('auth.mails');
    const [selectedMail, setSelectedMail] = useState<MailT | null>(null);
    const { getDateStr, getTime } = useDate();

    return (
        <AppLayout title="Mails" breadcrumbs={[{ title: 'Mails', href: route('auth.mails.index') }]}>
            <section className="flex h-full flex-1 flex-col gap-4 rounded-xl p-5">
                <div className="container mx-auto">
                    <Table
                        childrenTitles={
                            <>
                                <Th label="ID" className="w-0" />
                                <Th label="Name" />
                                <Th label="Date" />
                                <Th label="Actions" className="w-0" />
                            </>
                        }
                        data={mails}
                        onRow={(item) => (
                            <>
                                <Td label={String(item.id)} />
                                <Td>
                                    <span>{item.name}</span>
                                    {[
                                        { label: item.email, href: `mailto:${item.email}` },
                                        { label: item.phone, href: `tel:${item.phone}` },
                                    ].map((item) => (
                                        <a key={item.label} href={item.href} className="block text-xs opacity-60 hover:underline">
                                            {item.label}
                                        </a>
                                    ))}
                                </Td>
                                <Td label={`${getDateStr(item.created_at)} - ${getTime(item.created_at)}`} className="capitalize" />
                                <TdActions>
                                    <Button variant="secondary" label="View" onClick={() => setSelectedMail(item)} />
                                    <Button label="Delete" variant="destructive" onClick={setDeleteMode(item)} />
                                </TdActions>
                            </>
                        )}
                    />
                    <ModalMessage mail={selectedMail} onClose={() => setSelectedMail(null)} />
                </div>
            </section>
        </AppLayout>
    );
}

function ModalMessage({ mail, onClose }: { mail: MailT | null; onClose: () => void }) {
    return (
        <AnimatePresence>
            {mail && (
                <div className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-white/5 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 cursor-pointer bg-white/5 backdrop-blur-sm"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="bg-background text-foreground relative w-full max-w-md cursor-default rounded-lg p-6 shadow-lg"
                    >
                        <button
                            className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
                            onClick={onClose}
                            aria-label="Close"
                        >
                            <X />
                        </button>
                        <h2 className="mb-4 text-xl font-bold text-gray-800 dark:text-gray-100">Mail Details</h2>
                        <div className="space-y-3">
                            {Object.keys(mail)
                                .filter((key) => !['id', 'created_at', 'updated_at', 'message'].includes(key))
                                .map((key) => (
                                    <div key={key}>
                                        <span className="font-semibold dark:text-gray-200">{key}:</span>{' '}
                                        <span className="dark:text-gray-300">{mail[key]}</span>
                                    </div>
                                ))}
                            {mail.message && (
                                <div>
                                    <span className="font-semibold dark:text-gray-200">Message:</span>
                                    <div className="mt-1 rounded border-l-4 border-l-gray-500 bg-black/3 p-2 whitespace-pre-line text-gray-800 dark:bg-white/3 dark:text-gray-100">
                                        {mail.message}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="mt-6 flex justify-end">
                            <Button onClick={onClose} label="Close" />
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
