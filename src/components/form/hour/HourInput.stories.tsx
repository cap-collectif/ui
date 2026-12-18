import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Divider } from '../../divider'
import { Flex } from '../../layout/Flex'
import { CapInputSize } from '../enums'
import { FormControl } from '../formControl'
import FormErrorMessage from '../formErrorMessage/FormErrorMessage'
import HourInput from './HourInput'

type Args = {
  placeholder: string
  isDisabled: boolean
  isInvalid: boolean
  variantSize: CapInputSize
  errorMessage: string
}

const meta: Meta = {
  title: 'Library/Form/HourInput',
  component: HourInput,
  argTypes: {
    variantSize: { options: Object.values(CapInputSize) as string[] },
    onChange: {
      action: 'clicked',
      description: '(value: Moment | null) => void',
    },
  },
  args: {
    isRequired: false,
    isInvalid: false,
    isDisabled: false,
    variantSize: CapInputSize.Sm,
    value: null,
    isOutsideRange: true,
    errorMessage: 'Error info.',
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
      <HourInput {...args} />
    </StorySection>

    <StorySection title="Disabled">
      <HourInput {...args} isDisabled />
    </StorySection>

    <StorySection title="With error">
      <FormControl {...args} isInvalid>
        <HourInput {...args} isInvalid />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>
  </StoryContainer>
)
