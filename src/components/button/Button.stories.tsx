import { Meta, StoryFn } from '@storybook/react-webpack5'
import React from 'react'

import { SPACING } from '../../styles/theme'
import { Box } from '../box'
import { Divider } from '../divider'
import { CapUIIcon } from '../icon'
import { Flex } from '../layout/Flex'
import Button, { ButtonProps } from './Button'

const ICONS = Object.values(CapUIIcon).sort()

const meta: Meta = {
  title: 'Library/Button',
  component: Button,
  args: {
    children: 'Action',
  },
  argTypes: {
    leftIcon: {
      options: ICONS,
    },
    rightIcon: {
      options: ICONS,
    },
    onClick: {
      action: 'clicked',
      description: 'onClick',
    },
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
  <Flex direction="column" gap="md" flex="1" minWidth="200px">
    <Divider width="100%">{title}</Divider>
    {children}
  </Flex>
)

const StoryContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Flex gap="md" wrap="wrap">
    {children}
  </Flex>
)

const ButtonVariant = ({
  wrapperBackgroundColor = 'neutral-gray.lighter',
  ...args
}: ButtonProps & { wrapperBackgroundColor?: string }) => (
  <Box
    backgroundColor={wrapperBackgroundColor}
    width="100%"
    p={'5%'}
    display={'flex'}
    flexDirection={'column'}
    justifyContent={'center'}
    alignItems={'center'}
    gap={SPACING.md}
  >
    <Button {...args} variantSize="small" variantColor="primary" />
    <Button {...args} variantSize="medium" variantColor="primary" />
    <Button {...args} variantSize="big" variantColor="primary" />

    <Button {...args} variantSize="small" variantColor="danger" />
    <Button {...args} variantSize="medium" variantColor="danger" />
    <Button {...args} variantSize="big" variantColor="danger" />

    <Button {...args} variantSize="small" variantColor="hierarchy" />
    <Button {...args} variantSize="medium" variantColor="hierarchy" />
    <Button {...args} variantSize="big" variantColor="hierarchy" />

    <Button {...args} leftIcon={CapUIIcon.Add} variantColor="primary" />
    <Button {...args} rightIcon={CapUIIcon.Add} variantColor="danger" />
  </Box>
)

export const Default: StoryFn<ButtonProps> = args => (
  <StoryContainer>
    <StorySection title="Primary">
      <ButtonVariant {...args} variant="primary" />
    </StorySection>

    <StorySection title="Secondary">
      <ButtonVariant {...args} variant="secondary" />
    </StorySection>

    <StorySection title="Tertiary">
      <ButtonVariant {...args} variant="tertiary" />
    </StorySection>

    <StorySection title="Link">
      <ButtonVariant {...args} variant="link" />
    </StorySection>

    <StorySection title="Loading">
      <ButtonVariant {...args} isLoading wrapperBackgroundColor="white" />
    </StorySection>
  </StoryContainer>
)
