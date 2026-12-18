import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Divider } from '../divider'
import { Text } from '../typography'
import { Flex } from './Flex'
import Grid from './Grid'

const meta: Meta = {
  title: 'Library/Layout/Grid',
  component: Grid,
  argTypes: {
    templateColumns: {
      control: { disabled: true },
      table: { disable: true },
    },
    rowGap: {
      control: { disabled: true },
      table: { disable: true },
    },
    columnGap: {
      control: { disabled: true },
      table: { disable: true },
    },
    autoFlow: {
      control: { disabled: true },
      table: { disable: true },
    },
    autoRows: {
      control: { disabled: true },
      table: { disable: true },
    },
    autoColumns: {
      control: { disabled: true },
      table: { disable: true },
    },
    templateRows: {
      control: { disabled: true },
      table: { disable: true },
    },
    templateAreas: {
      control: { disabled: true },
      table: { disable: true },
    },
    area: {
      control: { disabled: true },
      table: { disable: true },
    },
    column: {
      control: { disabled: true },
      table: { disable: true },
    },
    row: {
      control: { disabled: true },
      table: { disable: true },
    },
    autoFit: {
      control: { disabled: true },
      table: { disable: true },
    },
    autoFill: {
      control: { disabled: true },
      table: { disable: true },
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
  <Flex direction="column" gap="md" width="100%">
    <Divider width="100%">{title}</Divider>
    {children}
  </Flex>
)

const StoryContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Flex direction="column" gap="xl">
    {children}
  </Flex>
)

const Cells: React.FC = () => (
  <>
    <Text p={4} bg="gray.200">
      Hello
    </Text>
    <Text p={4} bg="gray.200">
      Hello
    </Text>
    <Text p={4} bg="gray.200">
      Hello
    </Text>
  </>
)

export const Default: StoryFn = () => (
  <StoryContainer>
    <StorySection title="Default">
      <Grid bg="gray.100" p={4} templateColumns={['1fr', '1fr 1fr 1fr']}>
        <Cells />
      </Grid>
    </StorySection>

    <StorySection title="With auto fill">
      <Grid bg="gray.100" p={4} autoFill={{ min: '200px', max: '1fr' }}>
        <Cells />
      </Grid>
    </StorySection>

    <StorySection title="With auto fit">
      <Grid bg="gray.100" p={4} autoFit={{ min: '200px', max: '1fr' }}>
        <Cells />
      </Grid>
    </StorySection>
  </StoryContainer>
)

Default.parameters = {
  controls: { disable: true },
}
