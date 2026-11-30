import { Redirect, useRouter } from "expo-router";
import { useState } from "react";

import { AppText } from "@/components/AppText";
import { KidButton } from "@/components/KidButton";
import { Screen } from "@/components/Screen";
import { useAuth } from "@/features/auth/AuthProvider";
import { subscriptionAllowsLearning } from "@/features/entitlement/subscriptionAllowsLearning";
import { localFixtureEnabled } from "@/features/lessonRuntime/fixtureBoundary";
import { CustomLibraryDraftsScreen } from "@/features/parent/CustomLibraryDraftsScreen";
import { useCustomLibraryFamilies } from "@/features/parent/useCustomLibraryDrafts";
import { useParentDashboard } from "@/features/parent/useParentDashboard";

export default function CustomLibraryRoute() {
  const router = useRouter();
  const { session, accessTokenValid } = useAuth();
  const dashboard = useParentDashboard();
  const local = localFixtureEnabled();
  const families = useCustomLibraryFamilies(local);
  const [choice, setChoice] = useState<string>();
  if (!local) return <Redirect href="/parent" />;

  const selected = families.data?.find(({ id }) => id === choice);
  const profileFamily = families.data?.find(({ id }) => id === dashboard.selected?.familyId);
  const familyId = (selected ?? profileFamily ?? families.data?.[0])?.id;
  const subscription = dashboard.subscription;
  const canWrite =
    subscription !== null &&
    subscription.state !== "trial_active" &&
    subscriptionAllowsLearning(subscription);

  return (
    <Screen>
      <KidButton label="Về Phụ huynh" variant="plain" onPress={() => router.replace("/parent")} />
      <AppText variant="screenTitle">Bộ học của gia đình</AppText>
      {families.isError ? (
        <KidButton label="Tải lại danh sách gia đình" onPress={() => void families.refetch()} />
      ) : null}
      {families.data && families.data.length > 1
        ? families.data.map(({ id }, index) => (
            <KidButton
              key={id}
              label={`Gia đình ${index + 1}`}
              selected={familyId === id}
              variant="plain"
              onPress={() => setChoice(id)}
            />
          ))
        : null}
      {session && accessTokenValid && familyId ? (
        <CustomLibraryDraftsScreen
          key={`${session.accountId}:${familyId}`}
          familyId={familyId}
          canWrite={canWrite}
        />
      ) : (
        <AppText color="muted">
          {families.isPending ? "Đang tải gia đình…" : "Chưa có gia đình để quản lý bộ học."}
        </AppText>
      )}
    </Screen>
  );
}
