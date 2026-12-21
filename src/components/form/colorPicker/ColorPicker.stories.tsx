import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'
import { fn } from 'storybook/test'

import { Box } from '../../box/Box'
import { Divider } from '../../divider'
import { Flex } from '../../layout/Flex'
import { CapInputSize } from '../enums'
import FormControl from '../formControl/FormControl'
import FormErrorMessage from '../formErrorMessage/FormErrorMessage'
import FormLabel from '../formLabel/FormLabel'
import ColorPicker, { ColorPickerProps } from './ColorPicker'
import { CapColorPickerVariant } from './enums'

type Args = {
  errorMessage: string
  isInvalid: boolean
  isRequired: boolean
  variantSize: CapInputSize
  isDisabled: boolean
}

const meta: Meta = {
  title: 'Library/Form/ColorPicker',
  component: ColorPicker,
  args: {
    isDisabled: false,
    isRequired: false,
    isInvalid: false,
    errorMessage: 'Error info.',
    onChange: fn(),
  },
  argTypes: { variantSize: { control: 'select', options: ['sm', 'md'] } },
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

const ControlledColorPicker: React.FC<
  Omit<ColorPickerProps, 'value' | 'onChange'> & { initialValue: string }
> = ({ initialValue, ...props }) => {
  const [value, setValue] = React.useState<string | null>(initialValue)
  return <ColorPicker {...props} value={value} onChange={setValue} />
}

export const Default: StoryFn<Args> = ({ errorMessage, ...args }) => (
  <StoryContainer>
    <StorySection title="Default">
      <ControlledColorPicker {...args} initialValue="#32a852" />
    </StorySection>

    <StorySection title="Twitter variant">
      <ControlledColorPicker
        {...args}
        initialValue="#32a852"
        variant={CapColorPickerVariant.Twitter}
      />
    </StorySection>

    <StorySection title="With opacity">
      <ControlledColorPicker {...args} initialValue="#32a85277" withOpacity />
    </StorySection>

    <StorySection title="Disabled">
      <FormControl {...args} isDisabled>
        <ControlledColorPicker initialValue="#32a852" />
      </FormControl>
    </StorySection>

    <StorySection title="With label">
      <FormControl {...args}>
        <FormLabel label="Label">
          {!args.isRequired && (
            <Box as="span" color="gray.500">
              facultatif
            </Box>
          )}
        </FormLabel>
        <ControlledColorPicker initialValue="#32a85277" withOpacity />
      </FormControl>
    </StorySection>

    <StorySection title="With error message">
      <FormControl {...args} isInvalid>
        <ControlledColorPicker initialValue="#32a85277" withOpacity />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>
  </StoryContainer>
)
