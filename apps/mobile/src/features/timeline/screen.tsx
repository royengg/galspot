import { useState } from 'react';

import { FlashList } from '@shopify/flash-list';
import { PenSquare } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import {
  AppSheet,
  Paragraph,
  ScreenFrame,
  SectionHeading,
  Text,
  TimelineCard,
  XStack,
  YStack,
} from '@galspot/design-system';

import { StoryBubbleRow } from '@/components/story-bubble-row';

import { timelinePosts } from './data';

export function TimelineScreen() {
  const [composeOpen, setComposeOpen] = useState(false);

  return (
    <>
      <ScreenFrame>
        <SectionHeading
          eyebrow="Members Timeline"
          title="Girls-only, public inside the circle."
          subtitle="Timeline first, visual feed second. The opening experience stays conversational and premium."
        />

        <XStack
          alignItems="center"
          justifyContent="space-between"
          backgroundColor="#fffdfb"
          borderWidth={1}
          borderColor="#e7d8ce"
          borderRadius={24}
          padding={12}
        >
          <YStack gap={4} flex={1}>
            <Text fontSize={18} fontWeight="700" color="#1f1b18">
              Daily pulse
            </Text>
            <Paragraph color="#75675d" fontSize={15}>
              Stories, campus gossip, late-night rants, and trusted chatter.
            </Paragraph>
          </YStack>
          <Pressable onPress={() => setComposeOpen(true)}>
            <XStack
              alignItems="center"
              gap={8}
              backgroundColor="#c5574f"
              paddingVertical={8}
              paddingHorizontal={12}
              borderRadius={32}
            >
              <PenSquare color="#fffdfb" size={16} />
              <Text color="#fffdfb" fontSize={15}>
                Compose
              </Text>
            </XStack>
          </Pressable>
        </XStack>

        <StoryBubbleRow />

        <View style={{ flex: 1 }}>
          <FlashList
            data={timelinePosts}
            contentContainerStyle={{ paddingBottom: 72 }}
            renderItem={({ item, index }) => (
              <Animated.View entering={FadeInDown.delay(index * 90).springify()}>
                <TimelineCard author={item.author} body={item.body} meta={item.meta} />
              </Animated.View>
            )}
            ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </ScreenFrame>

      <AppSheet open={composeOpen} onOpenChange={setComposeOpen}>
        <Text fontSize={22} fontWeight="700" color="#1f1b18">
          Start a timeline post
        </Text>
        <Paragraph color="#75675d">
          This starter repo only includes the shell. Post creation, moderation, and media uploads land next.
        </Paragraph>
        <YStack backgroundColor="#f7d9d5" borderRadius={24} padding={12}>
          <Text color="#c5574f" fontSize={15}>
            Suggested starter
          </Text>
          <Paragraph color="#1f1b18" fontSize={15}>
            What is one thing Indian girls should be able to say online without being judged?
          </Paragraph>
        </YStack>
      </AppSheet>
    </>
  );
}
