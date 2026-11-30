import { useState } from "react";
import { View } from "react-native";

import { ApiRequestError } from "@/api/localClient";
import { AppText } from "@/components/AppText";
import { Card } from "@/components/Card";
import { TextField } from "@/components/Input";
import { KidButton } from "@/components/KidButton";
import { spacing } from "@/theme";
import { exportCustomLibraryDraft } from "./exportCustomLibraryDraft";
import { useCustomLibraryDrafts, type Draft, type DraftDocument } from "./useCustomLibraryDrafts";

type Selection = { id: string; isNew: boolean };
type Save = (input: { id: string; revision?: number; document: DraftDocument }) => Promise<Draft>;

function newDraftId() {
  // A local idempotency identifier. Server authorization uses the account and family.
  return (
    globalThis.crypto?.randomUUID?.() ??
    "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (character) => {
      const digit = Math.floor(Math.random() * 16);
      return (character === "x" ? digit : (digit & 3) | 8).toString(16);
    })
  );
}

function DraftEditor({
  selection,
  current,
  canWrite,
  save,
  remove,
  reload,
  close
}: {
  selection: Selection;
  current?: Draft;
  canWrite: boolean;
  save: Save;
  remove: (input: { id: string; revision: number }) => Promise<void>;
  reload: () => Promise<boolean>;
  close: () => void;
}) {
  const [title, setTitle] = useState(current?.document.title ?? "");
  const [targets, setTargets] = useState(current?.document.targets ?? []);
  const [savedDraft] = useState(current);
  const revision = savedDraft?.revision;
  const [working, setWorking] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [failure, setFailure] = useState<"conflict" | "access" | "network" | "export" | "delete">();
  const editable = canWrite && !working;
  const valid = Boolean(title.trim()) && targets.every(({ text }) => Boolean(text.trim()));

  async function saveDraft() {
    setWorking(true);
    setFailure(undefined);
    try {
      await save({
        id: selection.id,
        revision,
        document: {
          schemaVersion: 1,
          title: title.trim(),
          targets: targets.map(({ text, context }) => ({
            text: text.trim(),
            ...(context?.trim() ? { context: context.trim() } : {})
          }))
        }
      });
      close();
    } catch (error) {
      setFailure(
        error instanceof ApiRequestError && error.status === 409
          ? "conflict"
          : error instanceof ApiRequestError && error.status === 403
            ? "access"
            : "network"
      );
    } finally {
      setWorking(false);
    }
  }

  async function exportSaved() {
    if (!savedDraft) return;
    setWorking(true);
    setFailure(undefined);
    try {
      await exportCustomLibraryDraft(savedDraft);
    } catch {
      setFailure("export");
    } finally {
      setWorking(false);
    }
  }

  async function deleteSaved() {
    if (revision === undefined) return;
    setWorking(true);
    setFailure(undefined);
    try {
      await remove({ id: selection.id, revision });
      close();
    } catch (error) {
      setFailure(error instanceof ApiRequestError && error.status === 409 ? "conflict" : "delete");
      setConfirmDelete(false);
    } finally {
      setWorking(false);
    }
  }

  return (
    <Card padding="lg">
      <View style={{ gap: spacing[12] }}>
        <AppText variant="cardTitle">{selection.isNew ? "Tạo bản nháp" : "Bản nháp"}</AppText>
        <TextField
          accessibilityLabel="Tên bộ học"
          label="Tên bộ học"
          value={title}
          onChangeText={setTitle}
          maxLength={120}
          editable={editable}
        />
        {targets.map(({ text, context }, index) => (
          <View key={index} style={{ gap: spacing[6] }}>
            <TextField
              accessibilityLabel={`Từ hoặc câu ${index + 1}`}
              label={`Từ hoặc câu ${index + 1}`}
              value={text}
              maxLength={120}
              editable={editable}
              onChangeText={(value) =>
                setTargets((items) =>
                  items.map((item, position) =>
                    position === index ? { ...item, text: value } : item
                  )
                )
              }
            />
            {editable || context ? (
              <TextField
                accessibilityLabel={`Ngữ cảnh ${index + 1}`}
                label="Ngữ cảnh"
                value={context ?? ""}
                maxLength={500}
                editable={editable}
                onChangeText={(value) =>
                  setTargets((items) =>
                    items.map((item, position) =>
                      position === index ? { ...item, context: value } : item
                    )
                  )
                }
              />
            ) : null}
            {canWrite ? (
              <KidButton
                label={`Bỏ mục ${index + 1}`}
                variant="plain"
                disabled={working}
                onPress={() =>
                  setTargets((items) => items.filter((_, position) => position !== index))
                }
              />
            ) : null}
          </View>
        ))}
        {canWrite ? (
          <>
            <KidButton
              label="Thêm từ hoặc câu"
              variant="secondary"
              disabled={working || targets.length >= 50}
              onPress={() => setTargets((items) => [...items, { text: "" }])}
            />
            <KidButton label="Lưu bản nháp" disabled={!valid || !editable} onPress={saveDraft} />
          </>
        ) : null}
        {failure ? (
          <AppText accessibilityRole="alert">
            {failure === "conflict"
              ? "Bản nháp đã thay đổi. Nội dung đang nhập vẫn còn."
              : failure === "access"
                ? "Quyền chỉnh sửa đã hết. Nội dung đang nhập vẫn còn."
                : failure === "export"
                  ? "Chưa xuất được tệp. Hãy thử lại."
                  : failure === "delete"
                    ? "Chưa xóa được bản nháp. Hãy thử lại."
                    : "Chưa lưu được bản nháp. Hãy thử lại."}
          </AppText>
        ) : null}
        {savedDraft ? (
          <>
            <KidButton
              label="Xuất bản đã lưu"
              variant="plain"
              disabled={working}
              onPress={exportSaved}
            />
            {confirmDelete ? (
              <>
                <AppText>Xóa vĩnh viễn bản nháp này khỏi gia đình?</AppText>
                <KidButton
                  label="Xác nhận xóa bản nháp"
                  variant="danger"
                  disabled={working}
                  onPress={deleteSaved}
                />
                <KidButton
                  label="Giữ bản nháp"
                  variant="plain"
                  disabled={working}
                  onPress={() => setConfirmDelete(false)}
                />
              </>
            ) : (
              <KidButton
                label="Xóa bản nháp"
                variant="plain"
                disabled={working}
                onPress={() => setConfirmDelete(true)}
              />
            )}
          </>
        ) : null}
        {failure === "conflict" && !selection.isNew ? (
          <KidButton
            label="Bỏ thay đổi và tải bản đã lưu"
            variant="plain"
            disabled={working}
            onPress={async () => {
              setWorking(true);
              if (!(await reload())) {
                setFailure("network");
                setWorking(false);
              }
            }}
          />
        ) : null}
        <KidButton label="Về danh sách" variant="plain" disabled={working} onPress={close} />
      </View>
    </Card>
  );
}

export function CustomLibraryDraftsScreen({
  familyId,
  canWrite
}: {
  familyId: string;
  canWrite: boolean;
}) {
  const [selection, select] = useState<Selection>();
  const [editorVersion, setEditorVersion] = useState(0);
  const { list, detail, save, remove } = useCustomLibraryDrafts(
    familyId,
    selection?.isNew ? undefined : selection?.id
  );

  if (selection && (selection.isNew || detail.data)) {
    return (
      <DraftEditor
        key={`${selection.id}:${editorVersion}`}
        selection={selection}
        current={selection.isNew ? undefined : detail.data}
        canWrite={canWrite}
        save={save.mutateAsync}
        remove={remove.mutateAsync}
        close={() => select(undefined)}
        reload={async () => {
          const result = await detail.refetch();
          if (!result.isSuccess) return false;
          setEditorVersion((version) => version + 1);
          return true;
        }}
      />
    );
  }

  if (selection) {
    return (
      <View style={{ gap: spacing[12] }}>
        <AppText>{detail.isError ? "Chưa mở được bản nháp." : "Đang mở bản nháp…"}</AppText>
        {detail.isError ? (
          <KidButton label="Tải lại" onPress={() => void detail.refetch()} />
        ) : null}
        <KidButton label="Về danh sách" variant="plain" onPress={() => select(undefined)} />
      </View>
    );
  }

  return (
    <View style={{ gap: spacing[12] }}>
      {canWrite ? (
        <KidButton label="Tạo bản nháp" onPress={() => select({ id: newDraftId(), isNew: true })} />
      ) : (
        <AppText color="muted">Gói trả phí còn hiệu lực được tạo và chỉnh sửa bản nháp.</AppText>
      )}
      {list.isPending ? <AppText>Đang tải bộ học…</AppText> : null}
      {list.isError ? (
        <Card padding="lg">
          <AppText>Chưa tải được bản nháp.</AppText>
          <KidButton label="Tải lại" variant="plain" onPress={() => void list.refetch()} />
        </Card>
      ) : null}
      {list.isSuccess && list.data.length === 0 ? <AppText>Chưa có bản nháp.</AppText> : null}
      {list.data?.map(({ id, title }) => (
        <KidButton
          key={id}
          label={title}
          variant="secondary"
          onPress={() => select({ id, isNew: false })}
        />
      ))}
    </View>
  );
}
