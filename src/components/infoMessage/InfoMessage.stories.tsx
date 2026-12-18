import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Divider } from '../divider'
import { Flex } from '../layout/Flex'
import { Tag } from '../tag'
import { Text } from '../typography'
import { InfoMessage, InfoMessageProps } from './'

const meta: Meta<InfoMessageProps> = {
  title: 'Library/InfoMessage',
  component: InfoMessage,
  args: {
    variant: 'info',
  },
}

export default meta

const StorySection: React.FC<{
  title: string
  children: React.ReactNode
}> = ({ title, children }) => (
  <Flex direction="column" gap="md" width="100%">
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

export const Default: StoryFn<InfoMessageProps> = args => (
  <StoryContainer>
    <StorySection title="Default">
      <InfoMessage {...args}>
        <InfoMessage.Title>Ceci est un titre</InfoMessage.Title>
        <InfoMessage.Content>Hello</InfoMessage.Content>
      </InfoMessage>
    </StorySection>

    <StorySection title="With icon">
      <InfoMessage {...args}>
        <InfoMessage.Title withIcon>Ceci est un titre</InfoMessage.Title>
      </InfoMessage>
    </StorySection>

    <StorySection title="With HTML in title">
      <InfoMessage {...args}>
        <InfoMessage.Title gap={3}>
          <Tag variantColor="info">
            <Tag.Label>Bonjour</Tag.Label>
          </Tag>
          <Tag variantColor="danger">
            <Tag.Label>CouCou</Tag.Label>
          </Tag>
        </InfoMessage.Title>
        <InfoMessage.Content>
          <Text>Hello</Text>
          <Text>World</Text>
        </InfoMessage.Content>
      </InfoMessage>
    </StorySection>
  </StoryContainer>
)
