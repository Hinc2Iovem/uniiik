import { Badge } from "@/components/ui/badge";
import type { TaskStatusVariationTypes } from "../types/TaskTypes";

type Props = { status?: TaskStatusVariationTypes };


export function StatusBadge({ status = "TODO" }: Props) {
const map = {
'TODO': 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200',
'IN_PROGRESS': 'bg-amber-200 text-amber-900 dark:bg-amber-900 dark:text-amber-100',
'DONE': 'bg-emerald-200 text-emerald-900 dark:bg-emerald-900 dark:text-emerald-100',
} as const;
return <Badge className={`${map[status]} capitalize`}>{status.replace('_',' ').toLowerCase()}</Badge>;
}