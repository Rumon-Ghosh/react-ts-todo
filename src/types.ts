export type TodoStatus = 'pending' | 'completed';

export interface Todo {
    id: string;
    text: string;
    status: TodoStatus;
    createdAt: number;
}
