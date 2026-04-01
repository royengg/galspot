import { ScrollView } from 'react-native';

import { StoryBubble, XStack } from '@galspot/design-system';

const stories = [
  { id: 'story_1', label: 'Ria', active: true },
  { id: 'story_2', label: 'Sana', active: false },
  { id: 'story_3', label: 'Aisha', active: false },
  { id: 'story_4', label: 'Noor', active: false },
];

export function StoryBubbleRow() {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <XStack gap={12} paddingBottom={8}>
        {stories.map((story) => (
          <StoryBubble key={story.id} label={story.label} active={story.active} />
        ))}
      </XStack>
    </ScrollView>
  );
}
