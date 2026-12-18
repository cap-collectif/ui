import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Divider } from '../../divider'
import { Flex } from '../../layout/Flex'
import { CapInputSize } from '../enums'
import FormControl from '../formControl/FormControl'
import FormErrorMessage from '../formErrorMessage/FormErrorMessage'
import { FormGuideline } from '../formGuideline'
import FormLabel from '../formLabel/FormLabel'
import InputNumber from './InputNumber'

type Args = {
  errorMessage: string
  placeholder: string
  isInvalid: boolean
  isRequired: boolean
  isDisabled: boolean
  variantSize: CapInputSize
}

const meta: Meta = {
  title: 'Library/Form/InputNumber',
  component: InputNumber,
  args: {
    placeholder: '',
    errorMessage: 'Error info.',
    isRequired: true,
    isInvalid: false,
    isDisabled: false,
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

const InputNumberWithValidation: React.FC<Omit<Args, 'placeholder'>> = ({
  errorMessage,
  ...args
}) => {
  const [isValid, setIsValid] = React.useState(true)
  return (
    <FormControl {...args} isInvalid={!isValid} width="300px">
      <FormLabel label="Décimaux entre 1 et 10" />
      <InputNumber
        placeholder="6,6"
        min={1}
        max={10}
        step={0.1}
        onBlur={e => {
          setIsValid(
            !(Number(e.target.value) < 1 || Number(e.target.value) > 10),
          )
        }}
      />
      <FormErrorMessage>{errorMessage}</FormErrorMessage>
    </FormControl>
  )
}

export const Default: StoryFn<Args> = ({
  errorMessage,
  placeholder,
  ...args
}) => (
  <StoryContainer>
    <StorySection title="Default">
      <InputNumber {...args} placeholder={placeholder} />
    </StorySection>

    <StorySection title="With label">
      <FormControl {...args} width="300px">
        <FormLabel label="Label" />
        <InputNumber placeholder="6" />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="With guideline">
      <FormControl {...args} width="300px">
        <FormLabel label="Label" />
        <FormGuideline>Guideline</FormGuideline>
        <InputNumber placeholder="6" />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="With error">
      <FormControl {...args} isInvalid width="300px">
        <InputNumber placeholder="6" />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>

      <FormControl {...args} isInvalid width="300px">
        <FormLabel label="Label" />
        <InputNumber placeholder="6" />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>

      <FormControl {...args} isInvalid width="300px">
        <FormLabel label="Label" />
        <FormGuideline>Guideline</FormGuideline>
        <InputNumber placeholder="6" />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="Disabled">
      <FormControl {...args} isDisabled width="300px">
        <InputNumber placeholder="6" />
      </FormControl>
    </StorySection>

    <StorySection title="Medium size">
      <FormControl {...args} variantSize={CapInputSize.Md} width="300px">
        <InputNumber placeholder="6" />
      </FormControl>
    </StorySection>

    <StorySection title="With min, max and step">
      <InputNumberWithValidation {...args} errorMessage={errorMessage} />
    </StorySection>
  </StoryContainer>
)
