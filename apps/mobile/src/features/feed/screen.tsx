import { ImageBackground } from 'react-native';

import { Paragraph, ScreenFrame, SectionHeading, Text, XStack, YStack } from '@galspot/design-system';

const feedCards = [
  {
    id: 'feed_1',
    label: 'Weekend dump',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'feed_2',
    label: 'Mirror check',
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
  },
];

export function FeedScreen() {
  return (
    <ScreenFrame>
      <SectionHeading
        eyebrow="Following Feed"
        title="Visual posts stay polished and intimate."
        subtitle="The following feed is for people you trust, not the entire member network."
      />

      <YStack gap={16}>
        {feedCards.map((card) => (
          <ImageBackground
            key={card.id}
            source={{ uri: card.image }}
            imageStyle={{ borderRadius: 24 }}
            style={{ minHeight: 260, overflow: 'hidden', borderRadius: 24 }}
          >
            <YStack flex={1} justifyContent="space-between" padding={16}>
              <XStack justifyContent="space-between">
                <Text color="#fffdfb" fontSize={18} fontWeight="700">
                  {card.label}
                </Text>
                <Text color="#fffdfb">Photo post</Text>
              </XStack>
              <Paragraph color="#fffdfb">
                Premium visual surface placeholder with space for comments, saves, and reactions later.
              </Paragraph>
            </YStack>
          </ImageBackground>
        ))}
      </YStack>
    </ScreenFrame>
  );
}
