import { useRouter } from "expo-router";
import { Image, Layers3 } from "lucide-react-native";

import { Card } from "@/components/Card";
import { KidButton } from "@/components/KidButton";
import { Screen } from "@/components/Screen";
import { SectionHeader } from "@/components/SectionHeader";
import { localFixtureEnabled } from "@/features/lessonRuntime/fixtureBoundary";
import { ParentMenuRow } from "@/features/parent/ParentMenuRow";

export default function ParentFamilyContentScreen() {
  const router = useRouter();

  return (
    <Screen>
      <SectionHeader
        title="Nội dung gia đình"
        action={<KidButton label="Xong" variant="plain" onPress={() => router.back()} />}
      />
      <Card padding="none" variant="input" style={{ overflow: "hidden" }}>
        <ParentMenuRow
          icon={Image}
          label="Ảnh, âm thanh và video của gia đình"
          onPress={() => router.push("/parent/items")}
        />
        {localFixtureEnabled() ? (
          <ParentMenuRow
            icon={Layers3}
            label="Bộ học của gia đình"
            onPress={() => router.push("/parent/custom-library")}
          />
        ) : null}
        <ParentMenuRow
          icon={Layers3}
          label="Bộ luyện cũ trên thiết bị"
          onPress={() => router.push("/parent/decks")}
        />
      </Card>
    </Screen>
  );
}
