import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { ListCard } from '../'
import { ButtonGroup } from '../../buttonGroup'
import { ButtonQuickAction } from '../../buttonQuickAction'
import { Divider } from '../../divider'
import { CapUIIcon } from '../../icon'
import { Flex } from '../../layout'
import { Switch } from '../../switch'
import { ListCardItemProps } from './ListCardItem'

const meta: Meta = {
  title: 'Library/ListCard/ListCardItem',
  component: ListCard.Item,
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

const ListCardItems: React.FC<ListCardItemProps & { switchId: string }> = ({
  switchId,
  ...args
}) => (
  <Flex direction="column" gap="sm">
    {/* Draggable */}
    <ListCard.Item draggable {...args}>
      <ListCard.Item.Label>Hello world</ListCard.Item.Label>
    </ListCard.Item>

    {/* With type */}
    <ListCard.Item {...args}>
      <Flex direction="column">
        <ListCard.Item.Type>Step</ListCard.Item.Type>
        <ListCard.Item.Label>Hello world</ListCard.Item.Label>
      </Flex>
    </ListCard.Item>

    {/* With Switch */}
    <ListCard.Item as="label" htmlFor={switchId} {...args}>
      <Flex direction="column">
        <ListCard.Item.Type>Step</ListCard.Item.Type>
        <ListCard.Item.Label>Hello world</ListCard.Item.Label>
      </Flex>

      <Switch id={switchId} />
    </ListCard.Item>

    {/* With ButtonGroup */}
    <ListCard.Item {...args}>
      <Flex direction="column">
        <ListCard.Item.Type>Step</ListCard.Item.Type>
        <ListCard.Item.Label>Hello world</ListCard.Item.Label>
      </Flex>

      <ButtonGroup>
        <ButtonQuickAction
          variantColor="primary"
          icon={CapUIIcon.Pencil}
          label="Éditer"
        />
        <ButtonQuickAction
          variantColor="danger"
          icon={CapUIIcon.Trash}
          label="Éditer"
        />
      </ButtonGroup>
    </ListCard.Item>

    {/* SubItem */}
    <ListCard.SubItem>Hello World</ListCard.SubItem>
  </Flex>
)

export const Default: StoryFn<ListCardItemProps> = args => (
  <StoryContainer>
    <StorySection title="Default">
      <ListCardItems {...args} switchId="switch-default" />
    </StorySection>

    <StorySection title="Hierarchy">
      <ListCardItems
        {...args}
        variantColor="hierarchy"
        switchId="switch-hierarchy"
      />
    </StorySection>
  </StoryContainer>
)
