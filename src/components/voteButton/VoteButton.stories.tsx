import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { CapUIFontSize, CapUIFontWeight } from '../../styles'
import { Divider } from '../divider'
import { Flex } from '../layout'
import { Text } from '../typography'
import VoteButton, { VoteButtonProps } from './VoteButton'

const meta: Meta = {
  title: 'Library/VoteButton',
  component: VoteButton,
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

const DefaultVoteButton: React.FC = () => {
  const [votes, setVotes] = React.useState(101)
  return (
    <VoteButton
      onClick={() => {
        setVotes(votes + 1)
      }}
    >
      <Flex direction="column" align="flex-start">
        <Text fontWeight={CapUIFontWeight.Semibold}>{votes} Votes</Text>
      </Flex>
    </VoteButton>
  )
}

const VoteButtonWithThreshold: React.FC<VoteButtonProps> = props => {
  const [votes, setVotes] = React.useState(101)
  const maxVotes = 200
  return (
    <VoteButton
      threshold={Math.floor((votes / maxVotes) * 100)}
      onClick={() => {
        setVotes(votes + 1)
      }}
      {...props}
    >
      <Flex direction="column" align="flex-start">
        <Text
          fontWeight={CapUIFontWeight.Semibold}
          style={{ whiteSpace: 'nowrap' }}
        >
          {votes} Votes
        </Text>
        <Text fontSize={CapUIFontSize.Caption} style={{ whiteSpace: 'nowrap' }}>
          {Math.floor((votes / maxVotes) * 100)} % de l’objectif
        </Text>
      </Flex>
    </VoteButton>
  )
}

export const Default: StoryFn<VoteButtonProps> = args => (
  <StoryContainer>
    <StorySection title="Default">
      <DefaultVoteButton />
    </StorySection>

    <StorySection title="Active">
      <VoteButton active>
        <Flex direction="column" align="flex-start">
          <Text fontWeight={CapUIFontWeight.Semibold}>101 Votes</Text>
          <Text fontSize={CapUIFontSize.Caption}>70 % de l’objectif</Text>
        </Flex>
      </VoteButton>
    </StorySection>

    <StorySection title="Disabled">
      <VoteButton disabled {...args}>
        <Flex direction="column" align="flex-start">
          <Text
            fontWeight={CapUIFontWeight.Semibold}
            style={{ whiteSpace: 'nowrap' }}
          >
            101 Votes
          </Text>
          <Text
            fontSize={CapUIFontSize.Caption}
            style={{ whiteSpace: 'nowrap' }}
          >
            70 % de l’objectif
          </Text>
        </Flex>
      </VoteButton>
    </StorySection>

    <StorySection title="Avec seuil">
      <VoteButtonWithThreshold {...args} />
    </StorySection>
  </StoryContainer>
)
