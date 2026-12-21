import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Divider } from '../../divider'
import { Flex } from '../../layout/Flex'
import FormControl from '../formControl/FormControl'
import FormErrorMessage from '../formErrorMessage/FormErrorMessage'
import { FormGuideline } from '../formGuideline'
import FormLabel from '../formLabel/FormLabel'
import Checkbox from './Checkbox'

type Args = {
  errorMessage: string
  isInvalid: boolean
  isRequired: boolean
}

const meta: Meta = {
  title: 'Library/Form/Checkbox',
  component: Checkbox,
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
      <Checkbox {...args} id="checkbox-default" />
    </StorySection>

    <StorySection title="With text">
      <Checkbox {...args} id="checkbox-text">
        Check me
      </Checkbox>
    </StorySection>

    <StorySection title="With label">
      <FormControl {...args}>
        <FormLabel label="User selection" />
        <Checkbox id="checkbox-label">Check me</Checkbox>
      </FormControl>
    </StorySection>

    <StorySection title="With guideline">
      <FormControl {...args}>
        <FormLabel label="User selection" />
        <FormGuideline>Guideline</FormGuideline>
        <Checkbox id="checkbox-guideline">Check me</Checkbox>
      </FormControl>
    </StorySection>

    <StorySection title="With an error message">
      <FormControl {...args} isInvalid>
        <Checkbox id="checkbox-error">Check me</Checkbox>
        <FormErrorMessage ml={7} mt={0}>
          {errorMessage}
        </FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="With an error message, checked">
      <FormControl {...args} isInvalid>
        <Checkbox id="checkbox-error-checked" checked>
          Check me
        </Checkbox>
        <FormErrorMessage ml={7} mt={0}>
          {errorMessage}
        </FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="Disabled">
      <Checkbox isDisabled id="checkbox-disabled">
        Check me
      </Checkbox>
      <Checkbox isDisabled id="checkbox-disabled-checked" checked>
        Try to uncheck me
      </Checkbox>
    </StorySection>

    <StorySection title="Readonly">
      <Checkbox isReadonly id="checkbox-readonly">
        Try to check me
      </Checkbox>
      <Checkbox isReadonly id="checkbox-readonly-checked" defaultChecked>
        Try to uncheck me
      </Checkbox>
    </StorySection>

    <StorySection title="Readonly, from a FormControl">
      <FormControl {...args} isReadonly>
        <FormLabel label="User selection" />
        <Checkbox id="checkbox-readonly-form-control" defaultChecked>
          Try to uncheck me
        </Checkbox>
      </FormControl>
    </StorySection>
  </StoryContainer>
)
