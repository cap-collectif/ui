import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'
import { fn } from 'storybook/test'

import { Divider } from '../divider'
import { Flex } from '../layout/Flex'
import RankButton, { RankButtonProps } from './RankButton'

const meta: Meta = {
  title: 'Library/RankButton',
  component: RankButton,
  args: {
    label: '+3 Points',
    onLeftIconClick: fn(),
    onRightIconClick: fn(),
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

const RankButtonWithPoints: React.FC<RankButtonProps> = props => {
  const [points, setPoints] = React.useState(3)

  return (
    <RankButton
      {...props}
      label={`+${points} Points`}
      onLeftIconClick={() => {
        setPoints(points + 1)
      }}
      onRightIconClick={() => {
        setPoints(points - 1)
      }}
    />
  )
}

export const Default: StoryFn<RankButtonProps> = args => (
  <StoryContainer>
    <StorySection title="Default">
      <RankButtonWithPoints {...args} />
    </StorySection>

    <StorySection title="Disabled">
      <RankButtonWithPoints {...args} disabled />
    </StorySection>
  </StoryContainer>
)
