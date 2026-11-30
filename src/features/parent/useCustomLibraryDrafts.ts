import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { components } from "@/api/generated";
import { createLocalApiClient } from "@/api/localClient";
import { useAuth } from "@/features/auth/AuthProvider";
import { useParentGateStore } from "./parentGate";

export type Draft = components["schemas"]["CustomLibraryDraft"];
export type DraftDocument = components["schemas"]["CustomLibraryDraftDocument"];

type SaveDraft = {
  id: string;
  revision?: number;
  document: DraftDocument;
};

export function useCustomLibraryFamilies(enabled: boolean) {
  const { session, accessTokenValid } = useAuth();
  const baseUrl = process.env.EXPO_PUBLIC_API_BASE_URL ?? "http://localhost:3000";
  const token = accessTokenValid ? session?.accessToken : undefined;
  return useQuery({
    queryKey: ["custom-library-families", baseUrl, session?.accountId],
    enabled: enabled && Boolean(token),
    queryFn: () => {
      if (!token) throw new Error("AUTH_REQUIRED");
      return createLocalApiClient(baseUrl, token).listFamilies();
    }
  });
}

export function useCustomLibraryDrafts(familyId: string, draftId?: string) {
  const { session, accessTokenValid } = useAuth();
  const baseUrl = process.env.EXPO_PUBLIC_API_BASE_URL ?? "http://localhost:3000";
  const client =
    session && accessTokenValid ? createLocalApiClient(baseUrl, session.accessToken) : null;
  const key = ["custom-library-drafts", session?.accountId, familyId];
  const cache = useQueryClient();

  function requireClient() {
    if (!client || !useParentGateStore.getState().isUnlocked) throw new Error("PARENT_REQUIRED");
    return client;
  }

  const list = useQuery({
    queryKey: key,
    enabled: Boolean(client),
    queryFn: () => requireClient().listCustomLibraryDrafts(familyId)
  });
  const detail = useQuery({
    queryKey: [...key, draftId],
    enabled: Boolean(client && draftId),
    queryFn: () => {
      if (!draftId) throw new Error("DRAFT_REQUIRED");
      return requireClient().readCustomLibraryDraft(familyId, draftId);
    }
  });

  const save = useMutation({
    mutationFn: ({ id, revision, document }: SaveDraft) =>
      revision === undefined
        ? requireClient().createCustomLibraryDraft(familyId, id, document)
        : requireClient().editCustomLibraryDraft(familyId, id, revision, document),
    onSuccess: (draft) => {
      cache.setQueryData([...key, draft.id], draft);
      void cache.invalidateQueries({ queryKey: key });
    }
  });

  const remove = useMutation({
    mutationFn: ({ id, revision }: { id: string; revision: number }) =>
      requireClient().deleteCustomLibraryDraft(familyId, id, revision),
    onSuccess: (_, { id }) => {
      cache.removeQueries({ queryKey: [...key, id], exact: true });
      void cache.invalidateQueries({ queryKey: key });
    }
  });

  return { list, detail, save, remove };
}
