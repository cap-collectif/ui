import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Divider } from '../divider'
import { Flex } from '../layout'
import ProgressBar from './ProgressBar'

type Args = {
  totalSteps: number
  currentStep: number
  color: string
}

const meta: Meta = {
  title: 'Library/ProgressBar',
  component: ProgressBar,
  args: {
    totalSteps: 5,
    currentStep: 2,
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

export const Default: StoryFn<Args> = ({ ...args }) => (
  <StoryContainer>
    <StorySection title="Default">
      <Flex width="200px">
        <ProgressBar {...args} />
      </Flex>
    </StorySection>

    <StorySection title="One step">
      <Flex width="200px">
        <ProgressBar totalSteps={1} currentStep={0} color="red.500" />
      </Flex>
    </StorySection>
  </StoryContainer>
)
