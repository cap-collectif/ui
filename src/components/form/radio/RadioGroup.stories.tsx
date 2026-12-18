import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Divider } from '../../divider'
import { Flex } from '../../layout/Flex'
import FormControl from '../formControl/FormControl'
import FormErrorMessage from '../formErrorMessage/FormErrorMessage'
import FormLabel from '../formLabel/FormLabel'
import Radio from './Radio'
import RadioGroup from './RadioGroup'

type Args = {
  errorMessage: string
  isInvalid: boolean
  isRequired: boolean
}

const meta: Meta = {
  title: 'Library/Form/RadioGroup',
  component: RadioGroup,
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

const RadioGroupWithBasicForm: React.FC<Omit<Args, 'errorMessage'>> = args => {
  const [selectedRadio, setSelectedRadio] = React.useState<string>('radio1')

  const [formState] = React.useState([
    { id: 'radio-form-1', label: 'Radio1', value: 'radio1' },
    { id: 'radio-form-2', label: 'Radio2', value: 'radio2' },
    { id: 'radio-form-3', label: 'Radio3', value: 'radio3' },
    { id: 'radio-form-4', label: 'Radio4', value: 'radio4' },
  ])

  return (
    <FormControl {...args}>
      <FormLabel label="User selection" />
      <RadioGroup>
        {formState.map((field, index) => (
          <Radio
            key={index}
            id={field.id}
            name="radio-form"
            value={field.value}
            checked={selectedRadio === field.value}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              setSelectedRadio(e.target.value)
            }}
          >
            {field.label}
          </Radio>
        ))}
      </RadioGroup>
    </FormControl>
  )
}

export const Default: StoryFn<Args> = ({ errorMessage, ...args }) => (
  <StoryContainer>
    <StorySection title="Default">
      <FormControl {...args} width="500px">
        <FormLabel label="User selection" />
        <RadioGroup>
          <Radio id="radio-default-1" name="radio-default">
            Check me
          </Radio>
          <Radio id="radio-default-2" name="radio-default">
            Check me 2
          </Radio>
          <Radio id="radio-default-long" name="radio-default">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla neque
            tortor, cursus at dapibus at, pulvinar in turpis. Donec at augue
            aliquam, condimentum velit id, pellentesque ante. Duis et libero
            neque.
          </Radio>
          <Radio id="radio-default-3" name="radio-default">
            Check me 3
          </Radio>
        </RadioGroup>
      </FormControl>
    </StorySection>

    <StorySection title="With an error message">
      <FormControl {...args} isInvalid>
        <FormLabel label="User selection" />
        <RadioGroup>
          <Radio id="radio-error-1" name="radio-error">
            Check me
          </Radio>
          <Radio id="radio-error-2" name="radio-error">
            Check me 2
          </Radio>
          <Radio id="radio-error-3" name="radio-error">
            Check me 3
          </Radio>
          <Radio id="radio-error-4" name="radio-error">
            Check me 4
          </Radio>
        </RadioGroup>
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="With basic form">
      <RadioGroupWithBasicForm {...args} />
    </StorySection>
  </StoryContainer>
)
