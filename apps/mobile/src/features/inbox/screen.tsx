import { Paragraph, ScreenFrame, SectionHeading, Text, YStack } from '@galspot/design-system';

const conversations = [
  {
    id: 'conversation_1',
    name: 'Sana Mir',
    preview: 'Reached home? Call me when free.',
  },
  {
    id: 'conversation_2',
    name: 'Aisha Khan',
    preview: 'Sending you the venue details now.',
  },
];

export function InboxScreen() {
  return (
    <ScreenFrame>
      <SectionHeading
        eyebrow="Inbox"
        title="Private conversation, not noisy chat."
        subtitle="Realtime DMs stay focused and calm in the first release."
      />

      <YStack gap={12}>
        {conversations.map((conversation) => (
          <YStack
            key={conversation.id}
            backgroundColor="#fffdfb"
            borderWidth={1}
            borderColor="#e7d8ce"
            borderRadius={24}
            padding={16}
            gap={8}
          >
            <Text fontSize={18} fontWeight="700" color="#1f1b18">
              {conversation.name}
            </Text>
            <Paragraph color="#75675d" fontSize={15}>
              {conversation.preview}
            </Paragraph>
          </YStack>
        ))}
      </YStack>
    </ScreenFrame>
  );
}
