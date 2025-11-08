import HeaderBar from '@/features/Tasks/components/HeaderBar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Outlet, createRootRoute } from '@tanstack/react-router';


const qc = new QueryClient();


export const Route = createRootRoute({
component: Root,
});


export default function Root() {
    
return (
<QueryClientProvider client={qc}>
<div className="min-h-dvh bg-background text-foreground">
<HeaderBar id={2} />
<main className="mx-auto max-w-5xl px-4 py-6">
<Outlet />
</main>
</div>
</QueryClientProvider>
);
}