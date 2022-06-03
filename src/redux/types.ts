export type ReduxStatus = "loading" | "error" | "success" | "empty";

export interface MetaProps {
    total: number;
    offset: number;
    limit: number;
}

export interface PaginationProps {
    offset?: number;
    limit?: number;
    filter?: string;
    status?: string;
}