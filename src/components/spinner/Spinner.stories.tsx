import { Meta, StoryFn } from '@storybook/react-webpack5'
import React from 'react'

import { Divider } from '../divider'
import { CapUIIconSize } from '../icon'
import { Flex } from '../layout'
import type { SpinnerProps } from './'
import { Spinner } from './'

const sizes = Object.values(CapUIIconSize)

const meta: Meta<typeof Spinner> = {
  title: 'Library/Spinner',
  component: Spinner,
  args: {
    color: 'black',
  },
  parameters: {
    layout: 'centered',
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

export const Default: StoryFn<SpinnerProps> = ({ color }) => (
  <StoryContainer>
    <StorySection title="All sizes">
      <Flex align="center" gap={2} wrap="wrap">
        {sizes.map((size, i) => (
          <Spinner size={size} key={i} color={color} />
        ))}
      </Flex>
    </StorySection>

    <StorySection title="Within a container">
      <Flex
        width={100}
        height={100}
        align="center"
        justify="center"
        borderRadius="card"
        borderStyle="solid"
        borderColor="gray.150"
        bg="gray.100"
        borderWidth="1px"
      >
        <Spinner size={CapUIIconSize.Lg} color={color} />
      </Flex>
    </StorySection>
  </StoryContainer>
)

Default.argTypes = {
  size: {
    controls: { disable: true },
    table: { disable: true },
  },
}
