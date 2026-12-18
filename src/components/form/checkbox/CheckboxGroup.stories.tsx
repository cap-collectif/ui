import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Divider } from '../../divider'
import { Flex } from '../../layout/Flex'
import FormControl from '../formControl/FormControl'
import FormErrorMessage from '../formErrorMessage/FormErrorMessage'
import FormLabel from '../formLabel/FormLabel'
import Checkbox from './Checkbox'
import CheckboxGroup from './CheckboxGroup'

type Args = {
  errorMessage: string
  isInvalid: boolean
  isRequired: boolean
}

const meta: Meta = {
  title: 'Library/Form/CheckboxGroup',
  component: CheckboxGroup,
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

const CheckboxGroupWithBasicForm: React.FC<
  Omit<Args, 'errorMessage'>
> = args => {
  const [formState, setFormState] = React.useState([
    { id: 'checkbox-form-1', label: 'Checkbox1', checked: false },
    { id: 'checkbox-form-2', label: 'Checkbox2', checked: true },
    { id: 'checkbox-form-3', label: 'Checkbox3', checked: false },
    { id: 'checkbox-form-4', label: 'Checkbox4', checked: false },
  ])

  return (
    <FormControl {...args}>
      <FormLabel label="User selection" />
      <CheckboxGroup>
        {formState.map((field, index) => (
          <Checkbox
            key={index}
            id={field.id}
            checked={field.checked}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              const newState = formState.slice()
              newState[index].checked = e.target.checked
              setFormState(newState)
            }}
          >
            {field.label}
          </Checkbox>
        ))}
      </CheckboxGroup>
    </FormControl>
  )
}

export const Default: StoryFn<Args> = ({ errorMessage, ...args }) => (
  <StoryContainer>
    <StorySection title="Default">
      <FormControl {...args} width="500px">
        <FormLabel label="User selection" />
        <CheckboxGroup>
          <Checkbox id="checkbox-default-1">Check me</Checkbox>
          <Checkbox id="checkbox-default-2">Check me 2</Checkbox>
          <Checkbox id="checkbox-default-long">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla neque
            tortor, cursus at dapibus at, pulvinar in turpis. Donec at augue
            aliquam, condimentum velit id, pellentesque ante. Duis et libero
            neque.
          </Checkbox>
          <Checkbox id="checkbox-default-3">Check me 3</Checkbox>
        </CheckboxGroup>
      </FormControl>
    </StorySection>

    <StorySection title="With an error message">
      <FormControl {...args} isInvalid>
        <FormLabel label="User selection" />
        <CheckboxGroup>
          <Checkbox id="checkbox-error-1">Check me</Checkbox>
          <Checkbox id="checkbox-error-2">Check me 2</Checkbox>
          <Checkbox id="checkbox-error-3">Check me 3</Checkbox>
          <Checkbox id="checkbox-error-4">Check me 4</Checkbox>
        </CheckboxGroup>
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="With basic form">
      <CheckboxGroupWithBasicForm {...args} />
    </StorySection>
  </StoryContainer>
)
