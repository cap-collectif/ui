import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Divider } from '../../divider'
import { Flex } from '../../layout/Flex'
import { CapInputSize } from '../enums'
import FormControl from '../formControl/FormControl'
import FormErrorMessage from '../formErrorMessage/FormErrorMessage'
import FormGuideline from '../formGuideline/FormGuideline'
import FormLabel from '../formLabel/FormLabel'
import TextArea, { TextAreaProps } from './TextArea'

type Args = {
  errorMessage: string
  placeholder: string
  isInvalid: boolean
  isRequired: boolean
  variantSize: CapInputSize
  maxLength?: number
}

const meta: Meta = {
  title: 'Library/Form/TextArea',
  component: TextArea,
  args: {
    variantSize: 'sm',
    variantColor: 'default',
    placeholder: 'Placeholder...',
    errorMessage: 'Error info.',
    isRequired: true,
    isInvalid: false,
  },
  argTypes: {
    variantSize: { control: 'select', options: ['sm', 'md'] },
    variantColor: { control: 'radio', options: ['default', 'hierarchy'] },
    maxLength: { control: 'number' },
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

const ControlledTextArea: React.FC<
  Omit<TextAreaProps, 'value' | 'onChange'> & { initialValue?: string }
> = ({ initialValue = '', ...props }) => {
  const [value, setValue] = React.useState(initialValue)
  return (
    <TextArea
      {...props}
      value={value}
      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
        setValue(e.target.value)
      }
    />
  )
}

export const Default: StoryFn<Args> = ({
  errorMessage,
  placeholder,
  maxLength,
  ...args
}) => (
  <StoryContainer>
    <StorySection title="Default">
      <ControlledTextArea
        {...args}
        placeholder={placeholder}
        maxLength={maxLength}
        initialValue="toto"
      />
    </StorySection>

    <StorySection title="With an error message">
      <FormControl {...args} isInvalid>
        <TextArea placeholder={placeholder} />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="With fixed width and max length">
      <FormControl {...args} width="500px">
        <FormLabel label="Label" />
        <ControlledTextArea
          placeholder={placeholder}
          width="280px"
          maxLength={25}
          initialValue="Beaucoup de caracteres et"
        />
        <FormErrorMessage>
          Je suis un message d'erreur somme toute assez long
        </FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="With label">
      <FormControl {...args} width="500px">
        <FormLabel label="Label" />
        <ControlledTextArea
          placeholder={placeholder}
          width="280px"
          maxLength={maxLength}
        />
      </FormControl>
    </StorySection>

    <StorySection title="With guideline">
      <FormControl {...args} width="500px">
        <FormLabel label="Label" />
        <FormGuideline>Guideline</FormGuideline>
        <ControlledTextArea placeholder={placeholder} width="280px" />
      </FormControl>
    </StorySection>

    <StorySection title="Disabled">
      <FormControl {...args} isDisabled width="500px">
        <ControlledTextArea placeholder={placeholder} width="280px" />
      </FormControl>

      <FormControl {...args} isDisabled width="500px">
        <FormLabel label="Label" />
        <ControlledTextArea placeholder={placeholder} width="280px" />
      </FormControl>

      <FormControl {...args} isDisabled width="500px">
        <FormLabel label="Label" />
        <FormGuideline>Guideline</FormGuideline>
        <ControlledTextArea placeholder={placeholder} width="280px" />
      </FormControl>
    </StorySection>
  </StoryContainer>
)
