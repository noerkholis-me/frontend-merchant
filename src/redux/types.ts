export type ReduxStatus = "loading" | "error" | "success" | "empty";

export interface MetaProps {
    total: number;
    offset: number;
    limit: number;
}