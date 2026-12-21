import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'
import { fn } from 'storybook/test'

import { Box } from '../../../box/Box'
import { Divider } from '../../../divider'
import { CapUIIcon, CapUIIconSize, Icon } from '../../../icon'
import { Flex } from '../../../layout/Flex'
import { Tooltip } from '../../../tooltip/Tooltip'
import { CapInputSize } from '../../enums'
import FormControl from '../../formControl/FormControl'
import FormErrorMessage from '../../formErrorMessage/FormErrorMessage'
import { FormGuideline } from '../../formGuideline'
import FormLabel from '../../formLabel/FormLabel'
import DateRange, { DateRangeProps } from './DateRange'
import type { DateRangeValueType } from './DateRange'

const moment = require('moment')
require('moment/dist/locale/fr')
moment.locale('fr')

const meta: Meta = {
  title: 'Library/Form/DateRange',
  component: DateRange,
  argTypes: {
    variantSize: { control: 'select', options: ['sm', 'md'] },
    variantColor: {
      control: 'select',
      options: ['default', 'hierarchy'],
    },
    onChange: {
      action: 'clicked',
      description:
        '(value: { readonly startDate: Moment | null  readonly endDate: Moment | null}) => void',
    },
  },
  args: {
    isRequired: false,
    isInvalid: false,
    isDisabled: false,
    variantSize: CapInputSize.Sm,
    value: { startDate: null, endDate: null },
    errorMessage: 'Error info.',
    onClose: fn(),
  },
  parameters: {
    controls: { expanded: true },
  },
}
export default meta

const EMPTY_VALUE: DateRangeValueType = { startDate: null, endDate: null }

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

const ControlledDateRange: React.FC<
  Omit<DateRangeProps, 'value' | 'onChange'> & {
    initialValue?: DateRangeValueType
    onChange?: DateRangeProps['onChange']
  }
> = ({ initialValue = EMPTY_VALUE, onChange, ...props }) => {
  const [value, setValue] = React.useState<DateRangeValueType>(initialValue)
  return (
    <DateRange
      {...props}
      value={value}
      onChange={elem => {
        const newValue = { startDate: elem.startDate, endDate: elem.endDate }
        setValue(newValue)
        onChange?.(newValue)
      }}
    />
  )
}

const OptionalLabel: React.FC<{ isRequired?: boolean }> = ({ isRequired }) => (
  <FormLabel label="Label">
    {!isRequired && (
      <Box as="span" color="gray.500">
        facultatif
      </Box>
    )}
  </FormLabel>
)

export const Default: StoryFn<DateRangeProps> = ({
  errorMessage,
  onChange,
  value,
  ...args
}) => (
  <StoryContainer>
    <StorySection title="Default">
      <ControlledDateRange
        {...args}
        onChange={onChange}
        startDateId="date-range-default-start"
        endDateId="date-range-default-end"
      />
    </StorySection>

    <StorySection title="Disabled">
      <ControlledDateRange
        {...args}
        isDisabled
        onChange={onChange}
        startDateId="date-range-disabled-start"
        endDateId="date-range-disabled-end"
      />
    </StorySection>

    <StorySection title="With error">
      <FormControl {...args} isInvalid>
        <ControlledDateRange
          displayFormat={args.displayFormat}
          onChange={onChange}
          startDateId="date-range-error-start"
          endDateId="date-range-error-end"
        />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="With label">
      <FormControl {...args}>
        <OptionalLabel isRequired={args.isRequired} />
        <ControlledDateRange
          displayFormat={args.displayFormat}
          onChange={onChange}
          startDateId="date-range-label-start"
          endDateId="date-range-label-end"
        />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="With start date in the past">
      <FormControl {...args}>
        <OptionalLabel isRequired={args.isRequired} />
        <ControlledDateRange
          initialValue={{ startDate: moment('1965-07-31'), endDate: null }}
          disabled="startDate"
          displayFormat={args.displayFormat}
          onChange={onChange}
          startDateId="date-range-past-start"
          endDateId="date-range-past-end"
        />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="With guideline">
      <FormControl {...args}>
        <FormLabel label="Label">
          <Tooltip label="Une aide en plus">
            <Icon
              name={CapUIIcon.Info}
              size={CapUIIconSize.Sm}
              color="blue.500"
            />
          </Tooltip>
        </FormLabel>
        <FormGuideline>Guidelines</FormGuideline>
        <ControlledDateRange
          displayFormat={args.displayFormat}
          onChange={onChange}
          startDateId="date-range-guideline-start"
          endDateId="date-range-guideline-end"
        />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>
  </StoryContainer>
)
