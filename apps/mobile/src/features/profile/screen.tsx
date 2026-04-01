import { Paragraph, ScreenFrame, SectionHeading, Text, XStack, YStack } from '@galspot/design-system';

export function ProfileScreen() {
  return (
    <ScreenFrame>
      <SectionHeading
        eyebrow="Profile"
        title="Private by default, polished by design."
        subtitle="Profile settings, trust state, and follower controls can all layer onto this shell."
      />

      <YStack
        backgroundColor="#fffdfb"
        borderWidth={1}
        borderColor="#e7d8ce"
        borderRadius={32}
        padding={20}
        gap={16}
      >
        <YStack gap={8}>
          <Text fontSize={28} fontWeight="700" color="#1f1b18">
            Ria Kapoor
          </Text>
          <Paragraph color="#75675d">
            Building a girls-only social circle that feels private, premium, and alive.
          </Paragraph>
        </YStack>

        <XStack justifyContent="space-between">
          <YStack>
            <Text fontSize={22} fontWeight="700">
              8.1k
            </Text>
            <Text color="#75675d">Followers</Text>
          </YStack>
          <YStack>
            <Text fontSize={22} fontWeight="700">
              312
            </Text>
            <Text color="#75675d">Following</Text>
          </YStack>
          <YStack>
            <Text fontSize={22} fontWeight="700">
              Verified
            </Text>
            <Text color="#75675d">Identity</Text>
          </YStack>
        </XStack>
      </YStack>
    </ScreenFrame>
  );
}
