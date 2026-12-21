import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'
import { fn } from 'storybook/test'

import { Box } from '../../box/Box'
import { Divider } from '../../divider'
import { Icon, CapUIIcon, CapUIIconSize } from '../../icon'
import { Flex } from '../../layout/Flex'
import { Tooltip } from '../../tooltip'
import { CapInputSize } from '../enums'
import FormControl from '../formControl/FormControl'
import FormErrorMessage from '../formErrorMessage/FormErrorMessage'
import { FormGuideline } from '../formGuideline'
import FormLabel from '../formLabel/FormLabel'
import Input from './Input'

type Args = {
  errorMessage: string
  placeholder: string
  isInvalid: boolean
  isRequired: boolean
  isDisabled: boolean
  isReadonly: boolean
  variantSize: CapInputSize
}

const meta: Meta = {
  title: 'Library/Form/Input',
  component: Input,
  args: {
    variantSize: 'sm',
    placeholder: 'Placeholder...',
    errorMessage: 'Error info.',
    isRequired: true,
    isInvalid: false,
    isDisabled: false,
    isReadonly: false,
    onClickActions: fn(),
  },
  argTypes: {
    variantSize: { control: 'select', options: ['sm', 'md'] },
    variantColor: {
      control: 'select',
      options: ['default', 'hierarchy'],
    },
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

const InfoTooltip = () => (
  <Tooltip label="Une aide en plus">
    <Icon name={CapUIIcon.Info} size={CapUIIconSize.Sm} color="blue.500" />
  </Tooltip>
)

const InputWithValidation: React.FC<Omit<Args, 'errorMessage'>> = ({
  placeholder,
  ...args
}) => {
  const [isValid, setIsValid] = React.useState(true)
  return (
    <FormControl {...args} isInvalid={!isValid} width="300px">
      <FormLabel htmlFor="input-validation" label="Validité" />
      <FormGuideline>Entrez le mot "valide" :</FormGuideline>
      <Input
        placeholder={placeholder}
        id="input-validation"
        onBlur={e => setIsValid(e.target.value === 'valide')}
      />
      <FormErrorMessage>Mauvais mot :(</FormErrorMessage>
    </FormControl>
  )
}

const InputWithClickActions: React.FC<Omit<Args, 'errorMessage'>> = ({
  placeholder,
  ...args
}) => {
  const [value, setValue] = React.useState('')
  return (
    <FormControl {...args} width="300px">
      <FormLabel htmlFor="input-click-actions" label="Label">
        <InfoTooltip />
      </FormLabel>
      <Input
        id="input-click-actions"
        placeholder={placeholder}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setValue(e.target.value)
        }
        value={value}
        onClickActions={[
          {
            icon: CapUIIcon.Trash,
            onClick: () => setValue(''),
            label: 'Supprimer',
          },
          {
            icon: CapUIIcon.Pencil,
            onClick: () => setValue('clickity'),
            label: 'Edit stuff',
          },
        ]}
      />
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
      <FormControl {...args}>
        <Input placeholder={placeholder} />
      </FormControl>
    </StorySection>

    <StorySection title="Disabled">
      <FormControl {...args} isDisabled>
        <FormLabel htmlFor="input-disabled" label="Label" />
        <Input id="input-disabled" placeholder={placeholder} value="John Doe" />
      </FormControl>
    </StorySection>

    <StorySection title="Readonly">
      <FormControl {...args} isReadonly>
        <FormLabel htmlFor="input-readonly" label="Label" />
        <Input id="input-readonly" placeholder={placeholder} value="John Doe" />
      </FormControl>
    </StorySection>

    <StorySection title="With an error message">
      <FormControl {...args} isInvalid>
        <Input placeholder={placeholder} />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="With fixed width and label">
      <FormControl {...args}>
        <FormLabel htmlFor="input-fixed-width" label="Label">
          {!args.isRequired && (
            <Box as="span" color="gray.500">
              facultatif
            </Box>
          )}
        </FormLabel>
        <Input width="300px" placeholder={placeholder} id="input-fixed-width" />
        <FormErrorMessage>
          Error info. ceci est une erreur aïe alors bon ! La width !
        </FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="With guideline">
      <FormControl {...args} width="300px">
        <FormLabel htmlFor="input-guideline" label="Label">
          <InfoTooltip />
        </FormLabel>
        <FormGuideline>Guidelines</FormGuideline>
        <Input
          aria-describedby="Accessible"
          placeholder={placeholder}
          id="input-guideline"
        />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="With simple form error handling">
      <InputWithValidation placeholder={placeholder} {...args} />
    </StorySection>

    <StorySection title="With onClick actions">
      <InputWithClickActions placeholder={placeholder} {...args} />
    </StorySection>
  </StoryContainer>
)
