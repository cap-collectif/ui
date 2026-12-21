import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'
import { fn } from 'storybook/test'

import { Button } from '../../button'
import { CapUIIcon } from '../../icon'
import { Flex } from '../../layout/Flex'
import { toast } from '../../toast'
import { Heading, Text } from '../../typography'
import { CapUIModalSize, Modal } from '../index'
import ConfirmModal, { ConfirmModalProps } from './ConfirmModal'

const meta: Meta<ConfirmModalProps> = {
  title: 'Library/Modal/ConfirmModal',
  component: ConfirmModal,
  args: {
    disclosure: <Button>Click me</Button>,
    size: CapUIModalSize.Md,
    ariaLabel: 'Genshin Impact',
    onConfirm: fn(),
    onCancel: fn(),
    onOpen: fn(),
    onClose: fn(),
  },
  argTypes: {
    disclosure: {
      control: {
        disable: true,
      },
    },
    size: { control: 'select', options: Object.values(CapUIModalSize) },
  },
  parameters: {
    layout: 'centered',
    controls: { expanded: true },
  },
}
export default meta

const GenshinModal: React.FC<
  ConfirmModalProps & { withPromisesCallbacks?: boolean }
> = ({ withPromisesCallbacks, ...args }) => (
  <Modal
    ariaLabel={args.ariaLabel}
    disclosure={args.disclosure}
    size={args.size}
  >
    {({ hide }) => (
      <>
        <Modal.Header>
          <Heading>Genshin impact</Heading>
        </Modal.Header>
        <Modal.Body>
          <Text>
            <b>Genshin Impact</b> est un jeu vidéo de type <em>action-RPG</em>{' '}
            développé par miHoYo
          </Text>
          <Text mt={2}>
            {`Dans un monde fantastique nommé Teyvat, certains individus choisis par les dieux se sont
          vu attribuer un Œil Divin — une gemme qui confère à son porteur la capacité de contrôler
          un des sept éléments. Le joueur commence son aventure en tant que Voyageur ou Voyageuse
          dont l'origine est inconnue, à la recherche d'un(e) proche disparu(e). Au cours de
          l'aventure, le joueur a la possibilité de contrôler plusieurs autres personnages qu'il
          rencontre lors de son périple, chacun ayant une personnalité unique et des capacités`}
          </Text>
        </Modal.Body>
        <Modal.Footer>
          <ConfirmModal
            size={args.size}
            onConfirm={
              withPromisesCallbacks
                ? async () => {
                    await new Promise<void>(resolve =>
                      setTimeout(() => {
                        resolve()
                      }, 1000),
                    )
                    toast({
                      variant: 'success',
                      content: 'onConfirm',
                    })
                    hide()
                  }
                : () => {
                    toast({
                      variant: 'success',
                      content: 'onConfirm',
                    })
                    hide()
                  }
            }
            onCancel={
              withPromisesCallbacks
                ? undefined
                : () => {
                    toast({
                      variant: 'success',
                      content: 'onCancel',
                    })
                  }
            }
            options={{
              cancelButton: {
                content: 'Annuler',
              },
              confirmButton: {
                content: 'Supprimer',
                props: {
                  leftIcon: CapUIIcon.Trash,
                },
              },
            }}
            title="Tu en es bien sûr ?"
            disclosure={
              <Button
                width={['100%', 'auto']}
                justifyContent={['center', 'flex-start']}
                variantSize="medium"
                variant="primary"
                variantColor="danger"
                leftIcon={CapUIIcon.Trash}
                color="gray.400"
              >
                Supprimer Genshin Impact
              </Button>
            }
            ariaLabel="Confirmer la suppression"
          />
        </Modal.Footer>
      </>
    )}
  </Modal>
)

export const Default: StoryFn<ConfirmModalProps> = args => (
  <Flex gridGap={2} wrap="wrap" align="center">
    <GenshinModal {...args} disclosure={<Button>Default</Button>} />
    <GenshinModal
      {...args}
      disclosure={<Button>With promises callbacks</Button>}
      withPromisesCallbacks
    />
  </Flex>
)

export const Mobile: StoryFn<ConfirmModalProps> = args => (
  <Flex gridGap={2} wrap="wrap" align="center">
    <GenshinModal {...args} withPromisesCallbacks />
  </Flex>
)
Mobile.globals = { viewport: { value: 'mobile1' } }
