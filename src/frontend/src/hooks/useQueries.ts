import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { BudgetEntry, Message } from "../backend.d";
import { useActor } from "./useActor";

const SESSION_ID = "money-ai-session";
const USER_ID = "money-ai-user";

export function useGetMessages() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["messages", SESSION_ID],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMessages(SESSION_ID);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (message: Message) => {
      if (!actor) return;
      await actor.saveMessage(SESSION_ID, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages", SESSION_ID] });
    },
  });
}

export function useGetBudgetSummary() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["budget", USER_ID],
    queryFn: async () => {
      if (!actor) return { totalIncome: 0, totalExpenses: 0 };
      return actor.getBudgetSummary(USER_ID);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddBudgetEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (entry: BudgetEntry) => {
      if (!actor) return;
      await actor.addBudgetEntry(USER_ID, entry);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["budget", USER_ID] });
    },
  });
}

export function useGetTips() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["tips"],
    queryFn: async () => {
      if (!actor)
        return { earning: [], saving: [], investing: [], budgeting: [] };
      return actor.getTips();
    },
    enabled: !!actor && !isFetching,
  });
}
