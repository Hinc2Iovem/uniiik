import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { EllipsisVertical, Pencil, Trash2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { StatusBadge } from './StatusBadge';
import TaskForm, { type TaskFormValues } from './TaskForm';
import type { Task, TaskDTO } from '../types/TaskTypes';
import ConfirmDialog from './ConfirmDialog';


interface Props {
task: Task;
onEdit: (id: number, patch: Partial<TaskDTO>) => void;
onDelete: (id: number) => void;
}


export default function TaskCard({ task, onEdit, onDelete }: Props) {
const [editing, setEditing] = useState(false);
const [confirmDel, setConfirmDel] = useState(false);


const submit = (v: TaskFormValues) => {
onEdit(task.id, v);
setEditing(false);
};


return (
<Card className="group transition hover:shadow-lg">
<CardHeader className="flex-row items-start justify-between space-y-0">
<div className="space-y-1">
<CardTitle className="text-lg flex items-center gap-2">
{task.title}
<StatusBadge status={task.status} />
</CardTitle>
{task.description && <CardDescription className="whitespace-pre-wrap">{task.description}</CardDescription>}
</div>
<DropdownMenu>
<DropdownMenuTrigger asChild>
<Button variant="ghost" size="icon" className="opacity-70 group-hover:opacity-100"><EllipsisVertical /></Button>
</DropdownMenuTrigger>
<DropdownMenuContent align="end">
<DropdownMenuItem onClick={()=>setEditing(true)} className="gap-2"><Pencil className="h-4 w-4"/> Edit</DropdownMenuItem>
<DropdownMenuItem onClick={()=>setConfirmDel(true)} className="text-destructive gap-2"><Trash2 className="h-4 w-4"/> Delete</DropdownMenuItem>
</DropdownMenuContent>
</DropdownMenu>
</CardHeader>
{editing && (
<CardContent>
<TaskForm initial={task} onSubmit={submit} submitLabel="Update" />
</CardContent>
)}


<ConfirmDialog
open={confirmDel}
onClose={()=>setConfirmDel(false)}
onConfirm={()=>onDelete(task.id)}
title="Delete task?"
description="This action cannot be undone."
confirmText="Delete"
danger
/>
</Card>
);
}