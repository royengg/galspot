import { describe, expect, it, jest } from '@jest/globals';
import { render } from '@testing-library/react-native';

import TabsLayout from '../../app/(tabs)/_layout';

jest.mock('expo-router', () => {
  const React = require('react');
  const { Text, View } = require('react-native');

  const Tabs = ({ children }: { children: React.ReactNode }) => <View>{children}</View>;
  Tabs.Screen = ({ name }: { name: string }) => <Text>{name}</Text>;

  const Stack = ({ children }: { children: React.ReactNode }) => <View>{children}</View>;
  Stack.Screen = ({ name }: { name: string }) => <Text>{name}</Text>;

  return {
    Tabs,
    Stack,
  };
});

describe('mobile tabs scaffold', () => {
  it('renders the root tab names', () => {
    const screen = render(<TabsLayout />);

    expect(screen.getByText('index')).toBeTruthy();
    expect(screen.getByText('feed')).toBeTruthy();
    expect(screen.getByText('inbox')).toBeTruthy();
    expect(screen.getByText('profile')).toBeTruthy();
  });
});
