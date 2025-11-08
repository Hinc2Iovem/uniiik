import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useCreateTask, useDeleteTask, usePatchTask, useTasks } from '@/features/Tasks/api/ApiTasks'
import type { TaskDTO, Task, TaskStatusVariationTypes } from '@/features/Tasks/types/TaskTypes'
import TaskCard from '@/features/Tasks/components/TaskCard'
import TaskForm from '@/features/Tasks/components/TaskForm'

export const Route = createFileRoute('/')({ 
  component: IndexPage,
})

type TabFilter = 'ALL' | TaskStatusVariationTypes 

export default function IndexPage() {
  const { data, isLoading, isError } = useTasks()
  const create = useCreateTask()
  const patch = usePatchTask()
  const del = useDeleteTask()

  const [openCreate, setOpenCreate] = useState(false)
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState<TabFilter>('ALL')

  const tasks: Task[] = Array.isArray(data) ? data : [] 

  const filtered = tasks.filter((t) => {
    const q = search.toLowerCase()
    const matchesSearch =
      t.title.toLowerCase().includes(q) ||
      (t.description ?? '').toLowerCase().includes(q)

    const matchesTab = tab === 'ALL' ? true : t.status === tab
    return matchesSearch && matchesTab
  })

  const onCreate = (dto: TaskDTO) =>
    create.mutate(dto, { onSuccess: () => setOpenCreate(false) })
  const onEdit = (id: number, dto: Partial<TaskDTO>) => patch.mutate({ id, dto })
  const onDelete = (id: number) => del.mutate(id)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="w-full sm:w-80"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => setOpenCreate(true)}>New Task</Button>
        </div>
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as TabFilter)} className="w-full">
        <TabsList className="flex flex-wrap gap-2">
          <TabsTrigger value="ALL">All</TabsTrigger>
          <TabsTrigger value="TODO">Todo</TabsTrigger>
          <TabsTrigger value="IN_PROGRESS">In Progress</TabsTrigger>
          <TabsTrigger value="DONE">Done</TabsTrigger>
        </TabsList>
      </Tabs>

      {isLoading && <p className="text-muted-foreground">Loading tasks…</p>}
      {isError && <p className="text-destructive">Failed to load tasks.</p>}

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((t) => (
          <TaskCard key={t.id} task={t} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>

      <Dialog open={openCreate} onOpenChange={setOpenCreate}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Task</DialogTitle>
          </DialogHeader>
          <TaskForm onSubmit={onCreate} submitLabel="Create" />
        </DialogContent>
      </Dialog>
    </div>
  )
}