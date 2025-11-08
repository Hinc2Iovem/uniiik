import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { ReactNode } from 'react';


interface Props {
open: boolean;
title: string;
description?: string;
onClose: () => void;
onConfirm: () => void;
confirmText?: string;
danger?: boolean;
children?: ReactNode;
}


export default function ConfirmDialog({ open, title, description, onClose, onConfirm, confirmText = 'Confirm', danger, children }: Props) {
return (
<Dialog open={open} onOpenChange={(v)=>!v && onClose()}>
<DialogContent>
<DialogHeader>
<DialogTitle>{title}</DialogTitle>
{description && <DialogDescription>{description}</DialogDescription>}
</DialogHeader>
{children}
<DialogFooter>
<Button variant="ghost" onClick={onClose}>Cancel</Button>
<Button variant={danger ? 'destructive' : 'default'} onClick={onConfirm}>{confirmText}</Button>
</DialogFooter>
</DialogContent>
</Dialog>
);
}