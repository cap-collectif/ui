import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'

import {
  CapUIFontFamily,
  CapUIFontSize,
  CapUILineHeight,
} from '../../../styles'
import { Box } from '../../box/Box'
import { Button } from '../../button'
import { Divider } from '../../divider'
import { Flex } from '../../layout'
import { CapUIModalSize } from '../../modal'
import Modal from '../../modal/Modal'
import { CapUISpotIcon, CapUISpotIconSize, SpotIcon } from '../../spotIcon'
import { Heading, Text } from '../../typography'
import { InputVariantColor } from '../enums'
import { FormControl } from '../formControl'
import { FormErrorMessage } from '../formErrorMessage'
import { FormLabel } from '../formLabel'
import CodeInput from './CodeInput'

type Args = {
  errorMessage: string
  isInvalid: boolean
  isRequired: boolean
  isDisabled: boolean
  isVerified: boolean
  onComplete: (input: string) => void
  value: string
  variantColor: InputVariantColor
}

const meta: Meta = {
  title: 'Library/Form/CodeInput',
  component: CodeInput,
  args: {
    isVerified: false,
    length: 6,
    errorMessage: 'Veuillez renseigner un code de vérification',
  },
  argTypes: {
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

const CORRECT_CODE = '123456'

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

const OptionalLabel: React.FC<{ htmlFor: string; isRequired?: boolean }> = ({
  htmlFor,
  isRequired,
}) => (
  <FormLabel htmlFor={htmlFor} label="Label">
    {!isRequired && (
      <Box as="span" color="gray.500">
        facultatif
      </Box>
    )}
  </FormLabel>
)

const CodeInputWithinModal: React.FC<{
  isDisabled?: boolean
  variantColor?: InputVariantColor
}> = ({ isDisabled, variantColor }) => {
  const [code, setCode] = React.useState('')
  const [isVerified, setIsVerified] = React.useState(false)
  const [isInvalid, setIsInvalid] = React.useState(false)
  const [showModal, setShowModal] = React.useState(false)

  // ! This is required because of the modal animation/loading time
  // TODO: Update Modal
  const focusInputRef = React.useCallback(node => {
    setTimeout(() => {
      if (node !== null) {
        node.focus()
      }
    }, 500)
  }, [])

  const onComplete = (value: string) => {
    if (value === CORRECT_CODE) {
      setIsVerified(true)
      setIsInvalid(false)
    } else {
      setIsVerified(false)
      setIsInvalid(true)
      setCode('')
    }
  }

  return (
    <>
      <Box>
        <Button onClick={() => setShowModal(true)}>
          Ouvrir la modale de vérification de code
        </Button>
      </Box>
      {showModal && (
        <Modal
          show={showModal}
          onClose={() => setShowModal(false)}
          ariaLabel={'Vérifiez le code'}
          size={CapUIModalSize.Xl}
        >
          <Modal.Header>
            <Text
              uppercase
              color="neutral-gray.500"
              fontWeight={700}
              fontSize={CapUIFontSize.Caption}
              lineHeight={CapUILineHeight.S}
            >
              Modale de vérification
            </Text>
            <Heading>Vérifiez le code</Heading>
          </Modal.Header>
          <Modal.Body>
            <Flex
              as="form"
              direction="column"
              spacing={3}
              align="center"
              justify="center"
            >
              <SpotIcon
                name={CapUISpotIcon.ADD_CONTACT}
                size={CapUISpotIconSize.Lg}
              />
              <Box textAlign="center" fontSize="18px" lineHeight="24px">
                <Text
                  id="confirmation.code.header.title"
                  values={{
                    phoneNumber: '06 06 06 06 06',
                  }}
                />
                <CodeInput
                  variantColor={variantColor}
                  isInvalid={isInvalid}
                  isVerified={isVerified}
                  onComplete={onComplete}
                  onChange={value => setCode(value)}
                  ref={focusInputRef}
                  autoFocus
                  value={code}
                  title="Code de vérification"
                />
              </Box>
            </Flex>
          </Modal.Body>

          <Modal.Footer>
            <Button
              variant="secondary"
              variantColor="hierarchy"
              variantSize="medium"
            >
              Retour
            </Button>
            <Button
              variantSize="medium"
              variant="secondary"
              disabled={isDisabled || isInvalid || !code}
            >
              Valider le vote
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </>
  )
}

export const Default: StoryFn<Args> = ({
  errorMessage,
  value,
  onComplete,
  isVerified,
  variantColor,
  ...args
}) => (
  <StoryContainer>
    <StorySection title="Default">
      <CodeInput
        title="Inserez un code"
        {...args}
        value={value}
        onComplete={onComplete}
        isVerified={isVerified}
        variantColor={variantColor}
      />
    </StorySection>

    <StorySection title="With label">
      <FormControl {...args}>
        <OptionalLabel
          htmlFor="code-input-label"
          isRequired={args.isRequired}
        />
        <CodeInput
          id="code-input-label"
          title="Inserez un code"
          autoFocus={false}
          onComplete={onComplete}
          variantColor={variantColor}
        />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="Disabled">
      <FormControl {...args} isDisabled>
        <OptionalLabel
          htmlFor="code-input-disabled"
          isRequired={args.isRequired}
        />
        <CodeInput
          id="code-input-disabled"
          title="Inserez un code"
          autoFocus={false}
          onComplete={onComplete}
          variantColor={variantColor}
        />
      </FormControl>
    </StorySection>

    <StorySection title="With error">
      <FormControl {...args} isInvalid>
        <OptionalLabel
          htmlFor="code-input-error"
          isRequired={args.isRequired}
        />
        <CodeInput
          id="code-input-error"
          title="Inserez un code"
          autoFocus={false}
          onComplete={onComplete}
          variantColor={variantColor}
        />
        <FormErrorMessage>{errorMessage}</FormErrorMessage>
      </FormControl>
    </StorySection>

    <StorySection title="Verified">
      <Flex width="280px">
        <FormControl {...args}>
          <OptionalLabel
            htmlFor="code-input-verified"
            isRequired={args.isRequired}
          />
          <CodeInput
            id="code-input-verified"
            title="Inserez un code"
            autoFocus={false}
            onComplete={onComplete}
            variantColor={variantColor}
            isVerified
            value={CORRECT_CODE}
          />
          <Box
            color="text.primary"
            fontFamily={CapUIFontFamily.Body}
            lineHeight="normal"
            fontSize={CapUIFontSize.BodyRegular}
            textAlign="center"
          >
            Merci, votre numéro a été vérifié !
          </Box>
        </FormControl>
      </Flex>
    </StorySection>

    <StorySection title="Within a modal">
      <Text color="gray.500" fontSize={CapUIFontSize.BodySmall}>
        Le code valide est {CORRECT_CODE}.
      </Text>
      <CodeInputWithinModal
        isDisabled={args.isDisabled}
        variantColor={variantColor}
      />
    </StorySection>
  </StoryContainer>
)
