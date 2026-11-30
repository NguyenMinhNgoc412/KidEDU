import { File, Paths } from "expo-file-system";
import * as Sharing from "expo-sharing";
import { Platform } from "react-native";

import { useParentGateStore } from "./parentGate";
import type { Draft } from "./useCustomLibraryDrafts";

export async function exportCustomLibraryDraft(draft: Draft) {
  if (!useParentGateStore.getState().isUnlocked) throw new Error("PARENT_REQUIRED");
  const name = "kidedu-bo-hoc.json";
  const body = JSON.stringify(draft.document, null, 2);
  if (Platform.OS === "web") {
    const url = URL.createObjectURL(new Blob([body], { type: "application/json" }));
    try {
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = name;
      anchor.click();
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    return;
  }

  if (!(await Sharing.isAvailableAsync()) || !useParentGateStore.getState().isUnlocked)
    throw new Error("EXPORT_UNAVAILABLE");
  if (!/^[a-f0-9-]{36}$/i.test(draft.id)) throw new Error("INVALID_DRAFT");
  const file = new File(Paths.cache, `kidedu-bo-hoc-${draft.id}.json`);
  try {
    file.create({ overwrite: true });
    await file.write(body);
    await Sharing.shareAsync(file.uri, {
      mimeType: "application/json",
      dialogTitle: "Xuất bản nháp bộ học"
    });
  } finally {
    if (file.exists) file.delete();
  }
}
