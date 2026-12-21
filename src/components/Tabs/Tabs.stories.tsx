import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'
import { fn } from 'storybook/test'

import { Box } from '../box/Box'
import { Divider } from '../divider'
import { CapInputSize, FormControl, RadioGroup } from '../form'
import FormLabel from '../form/formLabel/FormLabel'
import Input from '../form/input/Input'
import Radio from '../form/radio/Radio'
import TextArea from '../form/textArea/TextArea'
import { Flex } from '../layout'
import { Tabs, TabsProps } from './'

const meta: Meta<TabsProps> = {
  title: 'Library/Tabs',
  component: Tabs,
  // Tabs calls onChange on mount: an implicit action would be flagged during rendering
  args: { onChange: fn() },
  argTypes: {
    children: { control: { disable: true }, table: { disable: true } },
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
  <Flex direction="column" gap="md" width="100%">
    <Divider width="100%">{title}</Divider>
    {children}
  </Flex>
)

const StoryContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Flex direction="column" gap="xl" width="900px" px="50px">
    {children}
  </Flex>
)

const TabsWithForms: React.FC<
  TabsProps & {
    idPrefix: string
    tab3Label: string
    isTab2Disabled?: boolean
    variantColor?: 'hierarchy'
  }
> = ({ idPrefix, tab3Label, isTab2Disabled, variantColor, ...args }) => {
  const [value, setValue] = React.useState('')

  const textArea = (
    <TextArea
      placeholder={'placeholder'}
      value={value}
      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
        setValue(e.target.value)
      }
    />
  )

  const nameField = (inputId: string) => (
    <FormControl variantColor={variantColor}>
      <FormLabel htmlFor={inputId} label="Label">
        <Box as="span" color="gray.500">
          facultatif
        </Box>
      </FormLabel>
      <Input
        width="300px"
        placeholder={'placeholder'}
        id={inputId}
        variantSize={CapInputSize.Sm}
      />
    </FormControl>
  )

  return (
    <Tabs {...args}>
      <Tabs.ButtonList ariaLabel="Tabs example">
        <Tabs.Button id={`${idPrefix}-tab1`}>Tab1</Tabs.Button>
        <Tabs.Button disabled={isTab2Disabled} id={`${idPrefix}-tab2`}>
          Tab2
        </Tabs.Button>
        <Tabs.Button id={`${idPrefix}-tab3`}>{tab3Label}</Tabs.Button>
      </Tabs.ButtonList>
      <Tabs.PanelList>
        <Tabs.Panel>
          <FormControl width="100%" variantColor={variantColor}>
            <FormLabel label="Introduction" />
            {textArea}
          </FormControl>
        </Tabs.Panel>
        <Tabs.Panel>
          {nameField(`${idPrefix}-name-tab2`)}
          <FormControl width="100%" variantColor={variantColor}>
            <FormLabel label="Introduction" />
            {textArea}
          </FormControl>
        </Tabs.Panel>
        <Tabs.Panel>
          {nameField(`${idPrefix}-name-tab3`)}
          <FormControl width="500px">
            <FormLabel label="User selection" />
            <RadioGroup>
              <Radio id={`${idPrefix}-radio`} name={`${idPrefix}-radio`}>
                Check me
              </Radio>
              <Radio id={`${idPrefix}-radio-2`} name={`${idPrefix}-radio`}>
                Check me 2
              </Radio>
              <Radio id={`${idPrefix}-radio-long`} name={`${idPrefix}-radio`}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                neque tortor, cursus at dapibus at, pulvinar in turpis. Donec at
                augue aliquam, condimentum velit id, pellentesque ante. Duis et
                libero neque.
              </Radio>
              <Radio id={`${idPrefix}-radio-3`} name={`${idPrefix}-radio`}>
                Check me 3
              </Radio>
            </RadioGroup>
          </FormControl>
        </Tabs.Panel>
      </Tabs.PanelList>
    </Tabs>
  )
}

export const Default: StoryFn<TabsProps> = args => (
  <StoryContainer>
    <StorySection title="Default">
      <TabsWithForms
        {...args}
        idPrefix="default"
        tab3Label="Tab3 with a rather long - very very long - name"
        variantColor="hierarchy"
      />
    </StorySection>

    <StorySection title="With disabled tab">
      <TabsWithForms
        {...args}
        idPrefix="disabled"
        tab3Label="Tab3"
        isTab2Disabled
      />
    </StorySection>

    <StorySection title="With empty content">
      <Tabs {...args}>
        <Tabs.ButtonList ariaLabel="Tabs example">
          <Tabs.Button id="empty-tab1">I am empty</Tabs.Button>
          <Tabs.Button id="empty-tab2">I have content</Tabs.Button>
          <Tabs.Button id="empty-tab3">I am empty, too!</Tabs.Button>
        </Tabs.ButtonList>
        <Tabs.PanelList>
          <Tabs.Panel></Tabs.Panel>

          <Tabs.Panel>I'm panel content</Tabs.Panel>

          <Tabs.Panel></Tabs.Panel>
        </Tabs.PanelList>
      </Tabs>
    </StorySection>
  </StoryContainer>
)
