import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Divider } from '../../divider'
import { Flex } from '../../layout/Flex'
import FormControl from '../formControl/FormControl'
import FormErrorMessage from '../formErrorMessage/FormErrorMessage'
import { FormGuideline } from '../formGuideline'
import FormLabel from '../formLabel/FormLabel'
import Radio from './Radio'

type Args = {
  errorMessage: string
  isInvalid: boolean
  isRequired: boolean
}

const meta: Meta = {
  title: 'Library/Form/Radio',
  component: Radio,
  args: {
    errorMessage: 'Error info.',
    isRequired: true,
    isInvalid: false,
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
  <Flex direction="column" gap="xl" maxWidth="600px">
    {children}
  </Flex>
)

export const Default: StoryFn<Args> = ({ errorMessage, ...args }) => (
  <StoryContainer>
    <StorySection title="Default">
      <Radio {...args} id="radio-default" />
    </StorySection>

    <StorySection title="With text">
      <Radio {...args} id="radio-text">
        Check me
      </Radio>
    </StorySection>

    <StorySection title="With label">
      <FormControl {...args}>
        <FormLabel label="User selection" />
        <Radio id="radio-label">Check me</Radio>
      </FormControl>
    </StorySection>

    <StorySection title="With guideline">
      <FormControl {...args}>
        <FormLabel label="User selection" />
        <FormGuideline>Guideline</FormGuideline>
        <Radio id="radio-guideline">Check me</Radio>
      </FormControl>
    </StorySection>

    <StorySection title="With an error message">
      <FormControl {...args} isInvalid>
        <Radio id="radio-error">Check me</Radio>
        <FormErrorMessage ml={7} mt={0}>
          {errorMessage}
        </FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="With an error message, checked">
      <FormControl {...args} isInvalid>
        <Radio id="radio-error-checked" checked>
          Check me
        </Radio>
        <FormErrorMessage ml={7} mt={0}>
          {errorMessage}
        </FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="Disabled">
      <Radio isDisabled id="radio-disabled">
        Check me
      </Radio>
      <Radio isDisabled id="radio-disabled-checked" checked>
        Try to uncheck me
      </Radio>
    </StorySection>
  </StoryContainer>
)
