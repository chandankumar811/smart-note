export interface Note {
    id: number;
    title: string;
    content: string;
    category: 'work' | 'personal' | 'learning';
    tags: string[];
    date: string;
    createdAt?: string;
    upadatedAt?: string;
}