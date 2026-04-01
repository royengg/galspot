import type { PropsWithChildren } from 'react';
import { createFont, createTamagui, createTokens, Paragraph, Sheet, Text, XStack, YStack } from 'tamagui';

const headingFont = createFont({
  family: 'System',
  size: {
    1: 14,
    2: 16,
    3: 18,
    4: 22,
    5: 28,
    6: 36,
  },
  lineHeight: {
    1: 18,
    2: 20,
    3: 24,
    4: 30,
    5: 34,
    6: 42,
  },
  weight: {
    4: '500',
    6: '700',
  },
  letterSpacing: {
    4: 0,
    6: -1,
  },
});

const bodyFont = createFont({
  family: 'System',
  size: {
    1: 13,
    2: 15,
    3: 17,
    4: 20,
  },
  lineHeight: {
    1: 18,
    2: 22,
    3: 26,
    4: 30,
  },
  weight: {
    4: '400',
    6: '600',
  },
});

export const tokens = createTokens({
  color: {
    background: '#fbf7f4',
    surface: '#fffdfb',
    surfaceMuted: '#f2ebe5',
    text: '#1f1b18',
    textMuted: '#75675d',
    accent: '#c5574f',
    accentSoft: '#f7d9d5',
    border: '#e7d8ce',
    success: '#2b7a4b',
  },
  space: {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    7: 32,
    8: 40,
  },
  size: {
    0: 0,
    1: 14,
    2: 16,
    3: 18,
    4: 22,
    5: 28,
    6: 32,
    7: 40,
  },
  radius: {
    0: 0,
    1: 8,
    2: 12,
    3: 18,
    4: 24,
    5: 32,
  },
  zIndex: {
    0: 0,
    1: 10,
    2: 20,
    3: 30,
  },
});

const themes = {
  light: {
    background: '#fbf7f4',
    color: '#1f1b18',
    borderColor: '#e7d8ce',
    card: '#fffdfb',
    muted: '#75675d',
    accent: '#c5574f',
    accentSoft: '#f7d9d5',
  },
};

export const tamaguiConfig = createTamagui({
  tokens,
  themes,
  defaultTheme: 'light',
  themeClassNameOnRoot: true,
  fonts: {
    body: bodyFont,
    heading: headingFont,
  },
  shorthands: {
    p: 'padding',
    px: 'paddingHorizontal',
    py: 'paddingVertical',
    mx: 'marginHorizontal',
    my: 'marginVertical',
    bg: 'backgroundColor',
    br: 'borderRadius',
  },
  media: {
    xs: { maxWidth: 480 },
    sm: { maxWidth: 768 },
    gtSm: { minWidth: 769 },
  },
});

export type AppTamaguiConfig = typeof tamaguiConfig;

declare module 'tamagui' {
  interface TamaguiCustomConfig extends AppTamaguiConfig {}
}

export function ScreenFrame({ children }: PropsWithChildren) {
  return (
    <YStack flex={1} backgroundColor="#fbf7f4" paddingHorizontal={16} paddingVertical={24} gap={16}>
      {children}
    </YStack>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <YStack gap={8}>
      <Text color="#c5574f" fontSize={12} textTransform="uppercase">
        {eyebrow}
      </Text>
      <Text color="#1f1b18" fontSize={36} fontWeight="700" lineHeight={42}>
        {title}
      </Text>
      <Paragraph color="#75675d" fontSize={15}>
        {subtitle}
      </Paragraph>
    </YStack>
  );
}

export function StoryBubble({
  label,
  active = false,
}: {
  label: string;
  active?: boolean;
}) {
  return (
    <YStack
      width={76}
      height={92}
      alignItems="center"
      justifyContent="center"
      gap={8}
      backgroundColor={active ? '#f7d9d5' : '#fffdfb'}
      borderWidth={1}
      borderColor={active ? '#c5574f' : '#e7d8ce'}
      borderRadius={24}
      padding={12}
    >
      <YStack width={44} height={44} backgroundColor="#fbf7f4" borderRadius={32} />
      <Text color="#1f1b18" fontSize={12} numberOfLines={1}>
        {label}
      </Text>
    </YStack>
  );
}

export function TimelineCard({
  author,
  body,
  meta,
}: {
  author: string;
  body: string;
  meta: string;
}) {
  return (
    <YStack
      gap={12}
      backgroundColor="#fffdfb"
      borderWidth={1}
      borderColor="#e7d8ce"
      borderRadius={24}
      padding={16}
      shadowColor="#7b4b43"
      shadowOpacity={0.08}
      shadowRadius={18}
      shadowOffset={{ width: 0, height: 8 }}
    >
      <XStack alignItems="center" justifyContent="space-between">
        <Text color="#1f1b18" fontSize={18} fontWeight="700">
          {author}
        </Text>
        <Text color="#75675d" fontSize={12}>
          {meta}
        </Text>
      </XStack>
      <Paragraph color="#1f1b18" fontSize={15} lineHeight={24}>
        {body}
      </Paragraph>
    </YStack>
  );
}

export function AppSheet({
  open,
  onOpenChange,
  children,
}: PropsWithChildren<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
}>) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange} modal snapPointsMode="fit">
      <Sheet.Frame
        padding={16}
        gap={12}
        backgroundColor="#fffdfb"
        borderTopLeftRadius={32}
        borderTopRightRadius={32}
      >
        {children}
      </Sheet.Frame>
    </Sheet>
  );
}

export { Paragraph, Text, XStack, YStack };
export default tamaguiConfig;
