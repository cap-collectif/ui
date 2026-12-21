import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'
import { fn } from 'storybook/test'

import { Avatar } from '../avatar'
import Button from '../button/Button'
import { Divider } from '../divider'
import { CapUIIcon, Icon } from '../icon'
import { Flex } from '../layout/Flex'
import { Text } from '../typography'
import Menu, { MenuProps } from './Menu'
import { MenuValue } from './Menu.context'

const meta: Meta = {
  title: 'Library/Menu',
  component: Menu,
  args: {
    disclosure: <Button>Filters</Button>,
    onChange: fn(),
  },
  argTypes: {
    disclosure: {
      control: {
        disable: true,
      },
    },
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
  <Flex direction="column" gap="xl">
    {children}
  </Flex>
)

const DefaultMenu: React.FC<MenuProps> = args => (
  <Menu {...args}>
    <Menu.List>
      <Menu.Item onClick={() => alert('Hello')}>Button</Menu.Item>
      <Menu.Item disabled>Disabled item</Menu.Item>
      <Menu.Item href="https://google.fr" target="_blank">
        Link
      </Menu.Item>
      <Menu.Item className="customClassName">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. A accusamus
        aliquid aspernatur atque consequatur cumque dolorem doloremque eum
        laboriosam laborum, laudantium maiores numquam quaerat quibusdam quo,
        reiciendis repellat repellendus, sequi! Aperiam, beatae blanditiis
        corporis cumque
      </Menu.Item>
    </Menu.List>
  </Menu>
)

const MenuWithOptionGroup: React.FC<MenuProps> = args => {
  const [sorting, setSorting] = React.useState<string>('asc')
  const [filters, setFilters] = React.useState<string[]>(['blue'])

  return (
    <Menu closeOnSelect={false} {...args}>
      <Menu.List>
        <Menu.OptionGroup
          value={sorting}
          onChange={setSorting}
          type="radio"
          title="Sorting"
        >
          <Menu.OptionItem value="asc">
            <Text>Ascending</Text>
            <Icon ml="auto" name={CapUIIcon.ArrowUpO} />
          </Menu.OptionItem>
          <Menu.OptionItem value="desc">
            <Text>Descending</Text>
            <Icon ml="auto" name={CapUIIcon.ArrowDownO} />
          </Menu.OptionItem>
        </Menu.OptionGroup>

        <Menu.OptionGroup
          value={filters}
          onChange={setFilters}
          type="checkbox"
          title="Filter"
        >
          <Menu.OptionItem value="red">
            <Text>Dan Abranov</Text>
            <Avatar
              size="xs"
              src="https://bit.ly/dan-abramov"
              name="Dan Abranov"
              ml="auto"
            />
          </Menu.OptionItem>
          <Menu.OptionItem value="blue">
            <Text>Victor Hugo</Text>
            <Avatar
              size="xs"
              src="https://bit.ly/3azOia8"
              name="Victor Hugo"
              ml="auto"
            />
          </Menu.OptionItem>
          <Menu.OptionItem value="green">
            <Text>Whitney Houston</Text>
            <Avatar
              size="xs"
              src="https://bit.ly/3j0ZIrZ"
              name="Whitney Houston"
              ml="auto"
            />
          </Menu.OptionItem>
        </Menu.OptionGroup>
      </Menu.List>
    </Menu>
  )
}

const MenuWithSelectOption: React.FC<MenuProps> = args => {
  const languages = [
    {
      value: 'fr-FR',
      label: 'French',
    },
    {
      value: 'en-EN',
      label: 'English',
    },
    {
      value: 'es-ES',
      label: 'Spanish',
    },
  ]

  const [languageSelected, setLanguageSelected] = React.useState<MenuValue>(
    languages[0],
  )

  return (
    <Menu {...args} onChange={setLanguageSelected} value={languageSelected}>
      <Menu.List>
        {languages
          .filter(language => language.value !== languageSelected.value)
          .map(language => (
            <Menu.Item value={language}>{language.label}</Menu.Item>
          ))}
      </Menu.List>
    </Menu>
  )
}

export const Default: StoryFn<MenuProps> = args => (
  <StoryContainer>
    <StorySection title="Default">
      <DefaultMenu {...args} disclosure={<Button>Default</Button>} />
    </StorySection>

    <StorySection title="With option group">
      <MenuWithOptionGroup
        {...args}
        disclosure={<Button>With option group</Button>}
      />
    </StorySection>

    <StorySection title="With select option">
      <MenuWithSelectOption
        {...args}
        disclosure={
          <Button
            variant="primary"
            variantColor="primary"
            variantSize="small"
          />
        }
      />
    </StorySection>
  </StoryContainer>
)
