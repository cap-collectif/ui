import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import { Divider } from '../divider'
import { Flex } from '../layout/Flex'
import { Accordion, AccordionProps } from './'

const meta: Meta = {
  title: 'Library/Accordion',
  component: Accordion,
  globals: {
    backgrounds: { value: 'light' },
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

const LoremPanel: React.FC = () => (
  <Accordion.Panel>
    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam aspernatur
    aut blanditiis cum deleniti, deserunt dolorem dolores earum eligendi ex
    illum in ipsam iure magnam molestiae molestias nihil nostrum, officia
    officiis quasi quibusdam, sunt tempore tenetur totam unde veniam vero?
    Aliquid architecto assumenda aut deleniti, dolor eos exercitationem
    laudantium minus odit quibusdam! Ad at dolore doloremque nemo numquam
    repellendus reprehenderit, ut? Assumenda autem consectetur consequuntur
    cupiditate dignissimos distinctio dolorem earum eos error eum eveniet
    expedita fugit hic id illo incidunt laudantium libero minima modi nam nemo
    obcaecati officia pariatur perferendis quibusdam quisquam, quod quos soluta
    temporibus unde, veniam veritatis voluptatem.
  </Accordion.Panel>
)

const AccordionExample: React.FC<AccordionProps & { idPrefix: string }> = ({
  idPrefix,
  ...args
}) => (
  <Flex direction="column" gap={8}>
    <Accordion {...args}>
      <Accordion.Item id={`${idPrefix}-volet-default`}>
        <Accordion.Button>
          Ouvert par défaut
          <label style={{ marginLeft: 'auto' }}>
            <input type="checkbox" />
            <span>action</span>
          </label>
        </Accordion.Button>
        <Accordion.Panel>Contenu du volet ouvert</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item id={`${idPrefix}-volet-1`}>
        <Accordion.Button>
          Volet 1
          <button
            style={{ marginLeft: 'auto' }}
            onClick={() => alert('test click')}
          >
            <span>clique</span>
          </button>
        </Accordion.Button>
        <Accordion.Panel>Contenu du volet 1</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item id={`${idPrefix}-volet-2`}>
        <Accordion.Button>
          Volet 2
          <a
            style={{ marginLeft: 'auto' }}
            href="https://www.cap-collectif.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            lien
          </a>
        </Accordion.Button>
        <LoremPanel />
      </Accordion.Item>
    </Accordion>
    <Accordion {...args} size="sm">
      <Accordion.Item id={`${idPrefix}-volet-sm-1`}>
        <Accordion.Button>Volet 1</Accordion.Button>
        <Accordion.Panel>Contenu du volet 1</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item id={`${idPrefix}-volet-sm-2`}>
        <Accordion.Button>Volet 2</Accordion.Button>
        <LoremPanel />
      </Accordion.Item>
    </Accordion>
  </Flex>
)

export const Default: StoryFn<AccordionProps> = args => (
  <StoryContainer>
    <StorySection title="Default">
      <AccordionExample
        {...args}
        idPrefix="default"
        defaultAccordion={['default-volet-default']}
        allowMultiple
      />
    </StorySection>

    <StorySection title="Disabled">
      <Flex direction="column" gap={8}>
        <Accordion {...args} disabled>
          <Accordion.Item id="disabled-volet-1">
            <Accordion.Button>Volet 1</Accordion.Button>
            <Accordion.Panel>Contenu du volet 1</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <Accordion {...args} disabled color="white">
          <Accordion.Item id="disabled-volet-2">
            <Accordion.Button>Volet 2</Accordion.Button>
            <Accordion.Panel>Contenu du volet 1</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <Accordion {...args} disabled>
          <Accordion.Item id="disabled-volet-3">
            <Accordion.Button>
              Volet 1 avec action
              <label style={{ marginLeft: 'auto' }}>
                <input type="checkbox" />
                <span>action</span>
              </label>
            </Accordion.Button>
            <Accordion.Panel>Contenu du volet 1</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </Flex>
    </StorySection>

    <StorySection title="Variant white">
      <AccordionExample {...args} idPrefix="white" color="white" />
    </StorySection>

    <StorySection title="Icon right">
      <Flex direction="column" gap={8}>
        <Accordion {...args} iconPosition="right">
          <Accordion.Item id="icon-right-volet-1">
            <Accordion.Button>Volet 1</Accordion.Button>
            <Accordion.Panel>Contenu du volet 1</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item id="icon-right-volet-2">
            <Accordion.Button>Volet 2</Accordion.Button>
            <Accordion.Panel>Contenu du volet 2</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item id="icon-right-volet-3">
            <Accordion.Button>Volet 3</Accordion.Button>
            <Accordion.Panel>Contenu du volet 3</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <Accordion {...args} iconPosition="right" size="sm">
          <Accordion.Item id="icon-right-volet-sm-1">
            <Accordion.Button>Volet 1</Accordion.Button>
            <Accordion.Panel>Contenu du volet 1</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item id="icon-right-volet-sm-2">
            <Accordion.Button>Volet 2</Accordion.Button>
            <Accordion.Panel>Contenu du volet 2</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </Flex>
    </StorySection>
  </StoryContainer>
)
