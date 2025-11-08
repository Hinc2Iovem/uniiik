import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { Task, TaskDTO, ID } from '@/features/Tasks/types/TaskTypes'
import { customAxios } from '@/api/axios'

const fetchTasks = async (): Promise<Task[]> => {
  const { data } = await customAxios.get<Task[]>('/tasks')
  return data // <-- return the array
}

export const useTasks = () =>
  useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
  })

const createTask = async (dto: TaskDTO): Promise<Task> => {
  const { data } = await customAxios.post<Task>('/tasks', dto)
  return data
}

const patchTask = async (id: ID, dto: Partial<TaskDTO>): Promise<Task> => {
  const { data } = await customAxios.patch<Task>(`/tasks/${id}`, dto)
  return data
}

const deleteTask = async (id: ID): Promise<void> => {
  await customAxios.delete(`/tasks/${id}`)
}

export const useCreateTask = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createTask,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tasks'] }),
  })
}

export const usePatchTask = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, dto }: { id: ID; dto: Partial<TaskDTO> }) => patchTask(id, dto),
    onMutate: async ({ id, dto }) => {
      await qc.cancelQueries({ queryKey: ['tasks'] })
      const prev = qc.getQueryData<Task[]>(['tasks'])
      if (prev) qc.setQueryData<Task[]>(['tasks'], prev.map(t => t.id === id ? { ...t, ...dto } as Task : t))
      return { prev }
    },
    onError: (_e, _v, ctx) => ctx?.prev && qc.setQueryData(['tasks'], ctx.prev),
    onSettled: () => qc.invalidateQueries({ queryKey: ['tasks'] }),
  })
}

export const useDeleteTask = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteTask,
    onMutate: async (id: ID) => {
      await qc.cancelQueries({ queryKey: ['tasks'] })
      const prev = qc.getQueryData<Task[]>(['tasks'])
      if (prev) qc.setQueryData<Task[]>(['tasks'], prev.filter(t => t.id !== id))
      return { prev }
    },
    onError: (_e, _v, ctx) => ctx?.prev && qc.setQueryData(['tasks'], ctx.prev),
    onSettled: () => qc.invalidateQueries({ queryKey: ['tasks'] }),
  })
}