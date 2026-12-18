import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Box } from '../box'
import { Divider } from '../divider'
import { Flex } from '../layout'
import { Heading, Text } from '../typography'
import VoteInfo from './VoteInfo'
import type { VoteInfoProps } from './VoteInfo'

const meta: Meta = {
  title: 'Library/VoteInfo',
  component: VoteInfo,
  args: {},
  parameters: {
    controls: { expanded: true },
  },
}
export default meta

const StorySection: React.FC<{
  title: string
  children: React.ReactNode
}> = ({ title, children }) => (
  <Flex direction="column" gap="md" width="100%" align="center">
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

export const Default: StoryFn<VoteInfoProps> = ({ ...args }) => (
  <StoryContainer>
    <StorySection title="Default">
      <VoteInfo {...args}>
        <VoteInfo.Header infoLabel="Label d'info">
          <VoteInfo.Header.Label>À propos du vote</VoteInfo.Header.Label>
          <Heading>Votes minimum</Heading>
        </VoteInfo.Header>
        <VoteInfo.Body>
          <Text lineHeight="normal">
            Votez pour 3 propositions pour valider votre participation.
          </Text>
        </VoteInfo.Body>
        <VoteInfo.ProgressBar totalSteps={3} currentStep={1} />
      </VoteInfo>
    </StorySection>

    <StorySection title="Out of budget">
      <VoteInfo {...args}>
        <VoteInfo.Header infoLabel="Label d'info">
          <VoteInfo.Header.Label>À propos du vote</VoteInfo.Header.Label>
          <Heading>Hors budget 😱</Heading>
        </VoteInfo.Header>
        <VoteInfo.Body>
          <Text lineHeight="normal">
            Vous avez dépassé le budget maximum.{' '}
            <Box
              as="a"
              color="primary"
              sx={{ textDecoration: 'underline' }}
              href="#"
            >
              Supprimer un vote
            </Box>{' '}
            pour valider votre participation
          </Text>
        </VoteInfo.Body>
        <VoteInfo.ProgressBar totalSteps={1} currentStep={1} color="red.500" />
      </VoteInfo>
    </StorySection>
  </StoryContainer>
)
