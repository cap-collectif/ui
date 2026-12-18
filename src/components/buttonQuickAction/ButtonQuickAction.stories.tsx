import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { ButtonGroup } from '../buttonGroup'
import { Divider } from '../divider'
import { CapUIIcon, CapUIIconSize } from '../icon'
import { Flex } from '../layout'
import { ButtonQuickAction, ButtonQuickActionProps } from './ButtonQuickAction'

const meta: Meta = {
  title: 'Library/ButtonQuickAction',
  component: ButtonQuickAction,
  args: {
    variantColor: 'primary',
    label: 'Editer',
    icon: CapUIIcon.Pencil,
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

export const Default: StoryFn<ButtonQuickActionProps> = args => (
  <StoryContainer>
    <StorySection title="Default">
      <Flex>
        <ButtonQuickAction {...args} />
      </Flex>
    </StorySection>

    <StorySection title="All sizes">
      <Flex>
        <ButtonQuickAction
          size={CapUIIconSize.Sm}
          variantColor="primary"
          label="Editer"
          icon={CapUIIcon.Pencil}
        />
        <ButtonQuickAction
          size={CapUIIconSize.Md}
          variantColor="primary"
          label="Editer"
          icon={CapUIIcon.Pencil}
        />
        <ButtonQuickAction
          size={CapUIIconSize.Lg}
          variantColor="primary"
          label="Editer"
          icon={CapUIIcon.Pencil}
        />
      </Flex>
    </StorySection>

    <StorySection title="Group">
      <Flex>
        <ButtonGroup>
          <ButtonQuickAction
            variantColor="primary"
            label="Editer"
            icon={CapUIIcon.Pencil}
          />
          <ButtonQuickAction
            variantColor="hierarchy"
            label="Télécharger"
            icon={CapUIIcon.Download}
          />
          <ButtonQuickAction
            variantColor="danger"
            label="Supprimer"
            icon={CapUIIcon.Trash}
          />
          <ButtonQuickAction
            variantColor="primary"
            label="Géo-localiser"
            icon={CapUIIcon.Pin}
          />
        </ButtonGroup>
      </Flex>
    </StorySection>

    <StorySection title="As link">
      <Flex>
        <ButtonQuickAction
          as="a"
          href="#"
          variantColor="primary"
          label="Lien"
          icon={CapUIIcon.Link}
          size={CapUIIconSize.Lg}
        />
      </Flex>
    </StorySection>

    <StorySection title="Disabled">
      <Flex>
        <ButtonQuickAction
          variantColor="danger"
          label="Supprimer"
          icon={CapUIIcon.Trash}
          disabled
          onClick={() => console.log("I won't be logged because I'm disabled")}
        />
      </Flex>
    </StorySection>
  </StoryContainer>
)
