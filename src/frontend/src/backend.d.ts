import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Message {
    content: string;
    role: string;
    timestamp: Time;
}
export interface BudgetSummary {
    totalIncome: number;
    totalExpenses: number;
}
export type Time = bigint;
export interface Tips {
    earning: Array<string>;
    saving: Array<string>;
    investing: Array<string>;
    budgeting: Array<string>;
}
export interface BudgetEntry {
    entryType: string;
    category: string;
    amount: number;
}
export interface backendInterface {
    addBudgetEntry(userId: string, entry: BudgetEntry): Promise<void>;
    addTip(category: string, tip: string): Promise<void>;
    getBudgetSummary(userId: string): Promise<BudgetSummary>;
    getMessages(sessionId: string): Promise<Array<Message>>;
    getTips(): Promise<Tips>;
    saveMessage(sessionId: string, message: Message): Promise<void>;
}
