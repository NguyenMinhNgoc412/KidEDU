import { useRouter } from "expo-router";
import { Archive, BookOpen, Gamepad2, Layers3, ShieldCheck } from "lucide-react-native";

import { AppText } from "@/components/AppText";
import { Card } from "@/components/Card";
import { KidButton } from "@/components/KidButton";
import { Screen } from "@/components/Screen";
import { SectionHeader } from "@/components/SectionHeader";
import { useAuth } from "@/features/auth/AuthProvider";
import { localFixtureEnabled } from "@/features/lessonRuntime/fixtureBoundary";
import { ParentMenuRow } from "@/features/parent/ParentMenuRow";
import { useParentGateStore } from "@/features/parent/parentGate";
import { useParentDashboard } from "@/features/parent/useParentDashboard";

const subscriptionLabels: Record<string, string> = {
  none: "Chưa có gói học",
  trial_active: "Đang dùng thử",
  active: "Gói đang hoạt động",
  grace_period: "Trong thời gian gia hạn",
  billing_retry: "Đang thử thanh toán lại",
  canceled_active: "Đã hủy, còn hiệu lực",
  expired: "Gói đã hết hạn",
  refunded: "Đã hoàn tiền",
  revoked: "Quyền đã thu hồi",
  account_hold: "Tài khoản đang tạm giữ"
};

export default function ParentPreferencesScreen() {
  const router = useRouter();
  const { signOut } = useAuth();
  const lock = useParentGateStore((state) => state.lock);
  const { subscription, error } = useParentDashboard();
  const fixture = localFixtureEnabled();

  return (
    <Screen>
      <SectionHeader
        title="Cài đặt"
        action={<KidButton label="Xong" variant="plain" onPress={() => router.back()} />}
      />
      <Card padding="lg" variant="surface">
        <AppText variant="cardTitle">Gói học</AppText>
        <AppText>
          {subscription
            ? (subscriptionLabels[subscription.state] ?? "Chưa rõ trạng thái")
            : error
              ? "Chưa tải được trạng thái gói học"
              : "Đang kiểm tra gói học…"}
        </AppText>
        {subscription?.accessUntil ? (
          <AppText color="muted" variant="caption">
            Hiệu lực đến {new Date(subscription.accessUntil).toLocaleDateString("vi-VN")}
          </AppText>
        ) : null}
      </Card>
      <Card padding="none" variant="input" style={{ overflow: "hidden" }}>
        <ParentMenuRow
          icon={BookOpen}
          label="Cài đặt học"
          onPress={() => router.push("/parent/settings")}
        />
        <ParentMenuRow
          icon={ShieldCheck}
          label="Quyền riêng tư & dữ liệu"
          onPress={() => router.push("/parent/privacy")}
        />
        <ParentMenuRow
          icon={Archive}
          label="Sao lưu và khôi phục"
          onPress={() => router.push("/parent/backup")}
        />
      </Card>
      {fixture || __DEV__ ? (
        <>
          <AppText variant="cardTitle">Công cụ kiểm thử</AppText>
          <Card padding="none" variant="input" style={{ overflow: "hidden" }}>
            {fixture ? (
              <ParentMenuRow
                icon={Gamepad2}
                label="Thử ba trò chơi"
                onPress={() => router.push("/parent/game-preview")}
              />
            ) : null}
            {__DEV__ ? (
              <ParentMenuRow
                icon={Layers3}
                label="Dữ liệu server local"
                onPress={() => router.push("/parent/local-api")}
              />
            ) : null}
          </Card>
        </>
      ) : null}
      <KidButton label="Đăng xuất tài khoản" onPress={() => void signOut()} variant="plain" />
      <KidButton
        label="Khóa khu phụ huynh"
        onPress={() => {
          lock();
          router.replace("/");
        }}
        variant="plain"
      />
    </Screen>
  );
}
