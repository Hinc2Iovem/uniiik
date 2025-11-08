export type ID = number;

export type TaskStatusVariationTypes =
'TODO'|
 'IN_PROGRESS'|
'DONE'

export interface TaskDTO {
id?: ID;
title: string;
description?: string | null;
status?: TaskStatusVariationTypes;
}

export interface Task extends Required<Omit<TaskDTO, 'id'>> { id: ID }