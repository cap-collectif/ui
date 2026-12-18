import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import * as SpotIcons from '../../assets/spotIcons'
import { Divider } from '../divider'
import { Flex, Grid } from '../layout'
import { Text } from '../typography'
import { SpotIcon } from './'
import { CapUISpotIcon, CapUISpotIconSize } from './enums'

const listIconName = Object.keys(SpotIcons).sort() as CapUISpotIcon[]
const listIconSize = Object.values(CapUISpotIconSize).reverse()

const meta: Meta = {
  title: 'Library/SpotIcon',
  component: SpotIcon,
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

export const Default: StoryFn = () => (
  <StoryContainer>
    <StorySection title="Default">
      <Grid gridGap={6} autoFit>
        {listIconName.map(icon => (
          <Flex key={icon} direction="column" align="center">
            <SpotIcon name={icon} size={CapUISpotIconSize.Lg} />
            <Text>{icon}</Text>
          </Flex>
        ))}
      </Grid>
    </StorySection>

    <StorySection title="With size">
      <Grid gridGap={6} templateColumns={['1fr 1fr 1fr 1fr']}>
        {listIconName.map(icon => (
          <Flex key={icon} borderRadius="normal" direction="column">
            <Flex direction="row">
              {listIconSize.map(size => (
                <SpotIcon key={`${icon}-${size}`} name={icon} size={size} />
              ))}
            </Flex>
            <Text>{icon}</Text>
          </Flex>
        ))}
      </Grid>
    </StorySection>
  </StoryContainer>
)
