import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'
import { fn } from 'storybook/test'

import { Button } from '../button'
import { Divider } from '../divider'
import { CapInputSize, FormControl, FormLabel } from '../form'
import { Flex } from '../layout/Flex'
import Search from './Search'

type Args = {
  placeholder: string
  isDisabled: boolean
  variantSize: CapInputSize
}

const meta: Meta = {
  title: 'Library/Search',
  component: Search,
  args: {
    placeholder: 'Placeholder...',
    onChange: fn(),
    onSelect: fn(),
  },
  argTypes: { variantSize: { control: 'select', options: ['sm', 'md'] } },
  parameters: {
    controls: { expanded: true },
  },
}

const colourOptions = [
  { value: 'ocean', label: 'Ocean' },
  { value: 'blue', label: 'Blue' },
  { value: 'purple', label: 'Purple' },
  { value: 'red', label: 'Red' },
  { value: 'orange', label: 'Orange' },
  { value: 'yellow', label: 'Yellow' },
  { value: 'green', label: 'Green' },
  { value: 'forest', label: 'Forest' },
  { value: 'slate', label: 'Slate' },
  { value: 'silver', label: 'Silver' },
]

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

const promiseOptions = () =>
  new Promise(resolve => {
    setTimeout(() => {
      resolve(colourOptions)
    }, 1000)
  })

const ControlledSearch: React.FC = () => {
  const [value, setValue] = React.useState('')

  return (
    <>
      <FormLabel label="Label" mb={1} />
      <Search inputId="search-controlled" onChange={setValue} value={value} />
      <Button mt={4} alignSelf="flex-start" onClick={() => setValue('')}>
        Controlled Clear
      </Button>
    </>
  )
}

export const Default: StoryFn<Args> = ({ ...args }) => (
  <StoryContainer>
    <StorySection title="Default">
      <FormLabel label="Label" mb={1} />
      <Search
        onChange={() => {}}
        inputId="search-default"
        {...args}
        inputTitle="titre de la recherche"
      />
    </StorySection>

    <StorySection title="Loading">
      <FormLabel label="Label" mb={1} />
      <Search
        value="Budget participatif"
        isLoading
        inputId="search-loading"
        onChange={() => {}}
        {...args}
      />
    </StorySection>

    <StorySection title="Disabled">
      <FormControl isDisabled>
        <FormLabel label="Label" mb={1} />
        <Search inputId="search-disabled" onChange={() => {}} {...args} />
      </FormControl>
    </StorySection>

    <StorySection title="Controlled">
      <ControlledSearch />
    </StorySection>

    <StorySection title="With suggestions">
      <FormLabel label="Label" mb={1} />
      <Search
        onChange={() => {}}
        inputId="search-suggestions"
        loadOptions={promiseOptions}
        defaultOptions
        cacheOptions
        {...args}
      />
    </StorySection>

    <StorySection title="As field">
      <FormControl>
        <FormLabel label="Label" mb={1} />
        <Search
          {...args}
          inputId="search-field"
          loadOptions={promiseOptions}
          defaultOptions
          cacheOptions
          filterOption={(option, input) => {
            return option.label.toLowerCase().includes(input.toLowerCase())
          }}
        />
      </FormControl>
    </StorySection>
  </StoryContainer>
)
