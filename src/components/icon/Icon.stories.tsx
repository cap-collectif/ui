import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import * as Icons from '../../assets/icons'
import { Box } from '../box'
import { Divider } from '../divider'
import { Input } from '../form/input'
import { Flex, Grid } from '../layout'
import { Text } from '../typography'
import { Icon } from './'
import { CapUIIcon, CapUIIconSize } from './enums'

type Args = {
  color: string
}

const listIconName = Object.keys(Icons).sort() as CapUIIcon[]
const listIconSize = Object.values(CapUIIconSize).reverse()

const meta: Meta<typeof Icon> = {
  title: 'Library/Icon',
  component: Icon,
  args: {
    color: 'black',
  },
  argTypes: {
    // @ts-ignore
    name: {
      controls: { disable: true },
      table: { disable: true },
    },
    size: {
      controls: { disable: true },
      table: { disable: true },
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
  <Flex direction="column" gap="xl">
    {children}
  </Flex>
)

export const Default: StoryFn<Args> = ({ color }) => {
  const [search, setSearch] = React.useState('')

  const filteredIcons = listIconName.filter(icon =>
    icon.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <StoryContainer>
      <Box>
        <Input
          type="text"
          placeholder="Rechercher une icône..."
          value={search}
          onChange={e => setSearch((e.target as HTMLInputElement).value)}
          width={320}
          maxWidth="100%"
        />
      </Box>

      <StorySection title="Default">
        <Flex gridGap={6} flexWrap="wrap">
          {filteredIcons.map(icon => (
            <Flex key={icon} direction="column" align="center">
              <Icon name={icon} size={CapUIIconSize.Lg} color={color} />
              <Text>{icon}</Text>
            </Flex>
          ))}
        </Flex>
      </StorySection>

      <StorySection title="With size">
        <Grid gridGap={6} templateColumns={['1fr 1fr 1fr 1fr']}>
          {filteredIcons.map(icon => (
            <Flex key={icon} borderRadius="normal" direction="column">
              <Flex direction="row">
                {listIconSize.map(size => (
                  <Icon
                    key={`${icon}-${size}`}
                    name={icon}
                    size={size}
                    color={color}
                  />
                ))}
              </Flex>
              <Text>{icon}</Text>
            </Flex>
          ))}
        </Grid>
      </StorySection>
    </StoryContainer>
  )
}
