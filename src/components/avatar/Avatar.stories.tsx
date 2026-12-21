import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Divider } from '../divider'
import { Flex } from '../layout'
import Avatar, { AvatarProps } from './Avatar'

const meta: Meta = {
  title: 'Library/Avatar',
  component: Avatar,
  args: {
    name: 'Dan Abramov',
    src: 'https://bit.ly/dan-abramov',
  },
  parameters: {
    controls: { expanded: true },
  },
}

export default meta

const StorySection: React.FC<{
  title: string
  children: React.ReactNode
}> = ({ title, children }) => (
  <Flex direction="column" gap="md" width="100%" align="flex-start">
    <Divider width="100%">{title}</Divider>
    {children}
  </Flex>
)

const StoryContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Flex direction="column" gap="xl" maxWidth="600px">
    {children}
  </Flex>
)

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export const Default: StoryFn<AvatarProps> = args => (
  <StoryContainer>
    <StorySection title="Default">
      <Avatar {...args} />
    </StorySection>

    <StorySection title="All sizes">
      <Flex>
        {SIZES.map(size => (
          <Avatar
            key={size}
            name="Mikasa Ackerman"
            src="https://risibank.fr/cache/stickers/d1261/126102-full.png"
            size={size}
          />
        ))}
      </Flex>
    </StorySection>
  </StoryContainer>
)
