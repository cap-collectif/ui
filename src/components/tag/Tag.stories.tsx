import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Box } from '../box'
import { Divider } from '../divider'
import { CapUIIcon } from '../icon'
import { Flex } from '../layout'
import { Tag, TagProps } from './'

const meta: Meta<TagProps> = {
  title: 'Library/Tag',
  component: Tag,
  args: {
    variantColor: 'info',
    onRemove: undefined,
  },
  parameters: {
    controls: {
      expanded: true,
      matchers: {
        color: null,
      },
    },
  },
}

export default meta

const StorySection: React.FC<{
  title: string
  children: React.ReactNode
}> = ({ title, children }) => (
  <Flex direction="column" gap="md" width="100%" align="flex-start">
    <Divider width="100%">{title}</Divider>
    {children}
  </Flex>
)

const StoryContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Flex direction="column" gap="xl">
    {children}
  </Flex>
)

const ToggleableQuickFilterTag: React.FC = () => {
  const [isActive, setIsActive] = React.useState(false)

  return isActive ? (
    <Tag
      variantColor="info"
      variantSize="medium"
      transparent={false}
      fontWeight={600}
      sx={{ cursor: 'pointer' }}
      onRemove={() => setIsActive(false)}
      title={undefined}
    >
      <Tag.LeftIcon name={CapUIIcon.ClockO} />
      <Tag.Label>Nouveautés</Tag.Label>
    </Tag>
  ) : (
    <Tag
      tooltipLabel="Nouveautés"
      variantColor="info"
      variantSize="medium"
      transparent
      fontWeight={600}
      sx={{ cursor: 'pointer' }}
      onClick={() => setIsActive(true)}
    >
      <Tag.LeftIcon name={CapUIIcon.ClockO} />
      <Tag.Label>Nouveautés</Tag.Label>
    </Tag>
  )
}

export const Default: StoryFn<TagProps> = args => (
  <StoryContainer>
    <StorySection title="Colors and sizes">
      <Flex gap={4}>
        <Box>
          <Box>
            <Tag {...args}>
              <Tag.Label>Small</Tag.Label>
            </Tag>
          </Box>
          <Box>
            <Tag variantSize="medium" {...args} mt={4}>
              <Tag.Label>Medium</Tag.Label>
            </Tag>
          </Box>
        </Box>
        <Box>
          <Box>
            <Tag {...args} variantColor="infoGray">
              <Tag.Label>Small</Tag.Label>
            </Tag>
          </Box>
          <Box>
            <Tag variantSize="medium" {...args} mt={4} variantColor="infoGray">
              <Tag.Label>Medium</Tag.Label>
            </Tag>
          </Box>
        </Box>
        <Box>
          <Box>
            <Tag {...args} variantColor="success">
              <Tag.Label>Small</Tag.Label>
            </Tag>
          </Box>
          <Box>
            <Tag variantSize="medium" {...args} mt={4} variantColor="success">
              <Tag.Label>Medium</Tag.Label>
            </Tag>
          </Box>
        </Box>
        <Box>
          <Box>
            <Tag {...args} variantColor="success">
              <Tag.Label>Small</Tag.Label>
            </Tag>
          </Box>
          <Box>
            <Tag variantSize="medium" {...args} mt={4} variantColor="success">
              <Tag.Label>Medium</Tag.Label>
            </Tag>
          </Box>
        </Box>
        <Box>
          <Box>
            <Tag {...args} variantColor="warning">
              <Tag.Label>Small</Tag.Label>
            </Tag>
          </Box>
          <Box>
            <Tag variantSize="medium" {...args} mt={4} variantColor="warning">
              <Tag.Label>Medium</Tag.Label>
            </Tag>
          </Box>
        </Box>
        <Box>
          <Box>
            <Tag {...args} variantColor="danger">
              <Tag.Label>Small</Tag.Label>
            </Tag>
          </Box>
          <Box>
            <Tag variantSize="medium" {...args} mt={4} variantColor="danger">
              <Tag.Label>Medium</Tag.Label>
            </Tag>
          </Box>
        </Box>
        <Box>
          <Box>
            <Tag {...args} transparent>
              <Tag.Label>Small</Tag.Label>
            </Tag>
          </Box>
          <Box>
            <Tag variantSize="medium" {...args} mt={4} transparent>
              <Tag.Label>Medium</Tag.Label>
            </Tag>
          </Box>
        </Box>
      </Flex>
    </StorySection>

    <StorySection title="Badge">
      <Box>
        <Tag variantType="badge" {...args}>
          <Tag.Label>Bonjour</Tag.Label>
        </Tag>
      </Box>
      <Box>
        <Tag variantType="badge" variantSize="medium" {...args}>
          <Tag.Label>Bonjour</Tag.Label>
        </Tag>
      </Box>
    </StorySection>

    <StorySection title="As button">
      <Box>
        <Tag as={'button'} {...args} onClick={() => alert('Une alert')}>
          <Tag.Label>Small button</Tag.Label>
        </Tag>
      </Box>
      <Box>
        <Tag
          as={'button'}
          variantSize="medium"
          {...args}
          onClick={() => alert('Une alert')}
        >
          <Tag.Label>Medium button</Tag.Label>
        </Tag>
      </Box>
    </StorySection>

    <StorySection title="With icon">
      <Tag {...args}>
        <Tag.LeftIcon name={CapUIIcon.Check} />
        <Tag.Label>Bonjour</Tag.Label>
      </Tag>
    </StorySection>

    <StorySection title="With close button">
      <Flex gap={4} align="center">
        <Tag
          {...args}
          onRemove={() => {
            console.log('Remove button clicked')
          }}
        >
          <Tag.LeftIcon name={CapUIIcon.Check} />
          <Tag.Label>Bonjour</Tag.Label>
        </Tag>
        <ToggleableQuickFilterTag />
      </Flex>
    </StorySection>

    <StorySection title="With avatar">
      <Tag {...args}>
        <Tag.Avatar name="Dan Abramov" src="https://bit.ly/dan-abramov" />
        <Tag.Label>Bonjour</Tag.Label>
      </Tag>
    </StorySection>

    <StorySection title="Grouped">
      <Flex>
        <Tag
          {...args}
          borderTopRightRadius={'0'}
          borderBottomRightRadius={'0'}
          transparent
        >
          <Tag.LeftIcon name={CapUIIcon.List} />
        </Tag>
        <Tag {...args} borderTopLeftRadius={'0'} borderBottomLeftRadius={'0'}>
          <Tag.LeftIcon name={CapUIIcon.Folder} />
        </Tag>
      </Flex>
    </StorySection>
  </StoryContainer>
)
