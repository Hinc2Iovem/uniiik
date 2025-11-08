import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { TaskDTO, TaskStatusVariationTypes } from '../types/TaskTypes';


const schema = z.object({
title: z.string().min(1,'Title is required').max(120),
description: z.string().max(1000).optional().or(z.literal('')),
status: z.string().optional(),
});


export type TaskFormValues = z.infer<typeof schema>;


interface Props {
initial?: Partial<TaskDTO>;
onSubmit: (values: TaskFormValues) => void;
submitLabel?: string;
}


export default function TaskForm({ initial, onSubmit, submitLabel = 'Save' }: Props) {
const { register, handleSubmit, setValue, formState: { errors } } = useForm<TaskFormValues>({
resolver: zodResolver(schema),
defaultValues: {
title: initial?.title ?? '',
description: initial?.description ?? '',
status: initial?.status,
},
});


useEffect(() => {
if (!initial) return;
if (initial.title !== undefined) setValue('title', initial.title);
if (initial.description !== undefined) setValue('description', initial.description ?? '');
if (initial.status !== undefined) setValue('status', initial.status);
}, [initial, setValue]);


return (
<form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
<div className="grid gap-2">
<Label htmlFor="title">Title</Label>
<Input id="title" {...register('title')} placeholder="Set up Spring Boot project" />
{errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
</div>


<div className="grid gap-2">
<Label htmlFor="description">Description</Label>
<Textarea id="description" {...register('description')} placeholder="Initialize modules, add dependencies..." />
{errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
</div>


<div className="grid gap-2">
<Label>Status</Label>
<Select onValueChange={(v)=>setValue('status', v as TaskStatusVariationTypes)} defaultValue={initial?.status}>
<SelectTrigger>
<SelectValue placeholder="Default: TODO" />
</SelectTrigger>
<SelectContent>
<SelectItem value={'TODO'}>TODO</SelectItem>
<SelectItem value={'IN_PROGRESS'}>IN PROGRESS</SelectItem>
<SelectItem value={'DONE'}>DONE</SelectItem>
</SelectContent>
</Select>
</div>


<div className="pt-2">
<Button type="submit" className="w-full">{submitLabel}</Button>
</div>
</form>
);
}