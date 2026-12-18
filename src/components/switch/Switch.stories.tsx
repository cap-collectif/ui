import type { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Divider } from '../divider'
import { Flex } from '../layout/Flex'
import { Switch, SwitchProps } from './Switch'

const meta: Meta<SwitchProps> = {
  title: 'Library/Switch',
  component: Switch,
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

export const Default: StoryFn = args => (
  <StoryContainer>
    <StorySection title="Default">
      <Switch {...args} id="switch-default" />
    </StorySection>

    <StorySection title="Checked">
      <Switch {...args} id="switch-checked" checked />
    </StorySection>

    <StorySection title="With label">
      <Switch {...args} id="switch-label">
        Toggle
      </Switch>
    </StorySection>

    <StorySection title="With label left">
      <Switch {...args} id="switch-label-left" direction="row-reverse">
        Toggle
      </Switch>
    </StorySection>

    <StorySection title="Disabled">
      <Switch isDisabled id="switch-disabled">
        Toggle
      </Switch>
    </StorySection>

    <StorySection title="Disabled, checked">
      <Switch isDisabled id="switch-disabled-checked" checked />
    </StorySection>
  </StoryContainer>
)
