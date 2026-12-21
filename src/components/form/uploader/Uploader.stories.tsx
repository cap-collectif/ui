import { Meta, StoryFn } from '@storybook/react-webpack5'
import * as React from 'react'
import { DropEvent, ErrorCode, FileRejection } from 'react-dropzone'
import { fn } from 'storybook/test'

import {
  largeThumbnail,
  lowQualityThumbnail,
  thumbnail,
} from '../../../assets/images'
import {
  CapUIFontSize,
  CapUIFontWeight,
  CapUILineHeight,
} from '../../../styles'
import { btomg, mgtob } from '../../../utils/fileSizeConvert'
import fileType from '../../../utils/fileType'
import { Box } from '../../box/Box'
import { Button } from '../../button'
import { Divider } from '../../divider'
import { InfoMessage } from '../../infoMessage/InfoMessage'
import { Flex } from '../../layout'
import { CapUIModalSize, Modal } from '../../modal'
import { Heading, Text } from '../../typography'
import { FormControl } from '../formControl'
import { FormErrorMessage } from '../formErrorMessage'
import { FormGuideline } from '../formGuideline'
import { FormLabel } from '../formLabel'
import FilesList from './FileList'
import Uploader, { FileInfo, UploaderProps } from './Uploader'
import { UPLOADER_SIZE } from './Uploader.style'

const meta: Meta = {
  title: 'Library/Form/Uploader',
  component: Uploader,
  argTypes: {
    size: {
      control: 'select',
      options: Object.values(UPLOADER_SIZE) as string[],
    },
    variantColor: { control: 'radio', options: ['default', 'hierarchy'] },
  },
  args: {
    className: 'cap-uploader',
    errorMessage: 'Error info.',
    size: UPLOADER_SIZE.LG,
    circle: false,
    variantColor: 'default',
    wording: {
      uploaderPrompt: 'Déposer ou sélectionner des fichiers',
      uploaderLoadingPrompt: 'Importation en cours...',
      fileDeleteLabel: 'Supprimer',
    },
    format: 'image/*',
    minResolution: { width: 170, height: 170 },
    showFiles: true,
    maxSize: 8388608,
    multiple: false,
    showThumbnail: true,
    onDrop: (
      acceptedFiles: File[],
      fileRejections: FileRejection[],
      event: DropEvent,
    ) => {
      console.log(acceptedFiles, fileRejections, event)
    },
    required: false,
    onRemove: fn(),
    onDropAccepted: fn(),
    onDropRejected: fn(),
    onFileDialogCancel: fn(),
  },
  parameters: {
    controls: { expanded: true },
  },
}
export default meta

const imageValue = (url: string, name = 'Storybook Image'): FileInfo => ({
  id: 'ID1',
  name,
  size: '1048576',
  url,
  type: 'image/jpeg',
})

const onRemove = () => {
  console.log('removed')
}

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

const GuidelineItem: React.FC<{ label: string; children: React.ReactNode }> = ({
  label,
  children,
}) => (
  <Flex
    as="span"
    flexDirection="row"
    marginRight={1}
    fontSize={CapUIFontSize.BodySmall}
    lineHeight={CapUILineHeight.S}
    color="gray.500"
  >
    {label}
    <Text lineHeight={CapUILineHeight.S} color="gray.700" ml={1}>
      {children}
    </Text>
  </Flex>
)

const UploaderLabel: React.FC<
  Pick<UploaderProps, 'required' | 'format' | 'maxSize' | 'minResolution'>
> = ({ required, format, maxSize, minResolution }) => (
  <>
    <FormLabel label="Label">
      {!required && (
        <Box as="span" color="gray.500">
          facultatif
        </Box>
      )}
    </FormLabel>
    <FormGuideline>
      <Flex direction="row" wrap="wrap" mb={2}>
        {format && (
          <GuidelineItem label="Format supporté :">
            {Array.isArray(format) ? format.join(', ') : format}
          </GuidelineItem>
        )}
        <GuidelineItem label="Poids max:">{btomg(maxSize)}mo</GuidelineItem>
        {minResolution && (
          <GuidelineItem label="Taille min:">
            {minResolution.width}x{minResolution.height}px
          </GuidelineItem>
        )}
      </Flex>
    </FormGuideline>
  </>
)

const UploaderField: React.FC<UploaderProps> = ({ maxWidth, ...props }) => (
  <FormControl maxWidth={maxWidth}>
    <UploaderLabel {...props} />
    <Uploader {...props} />
  </FormControl>
)

const MultipleUploaderWithErrors: React.FC<
  UploaderProps & { initialErrors: string[]; title: string }
> = ({ initialErrors, title, value, ...props }) => {
  const [errors, setErrors] = React.useState<string[]>(initialErrors)
  const onDropRejected = (fileRejections: FileRejection[]) => {
    const mainError = fileRejections[0].errors[0]
    const fileName = fileRejections[0].file.name
    const fileExtension = fileRejections[0].file.type.split('/')[1]
    if (props.maxSize && mainError.code === ErrorCode.FileTooLarge) {
      setErrors([
        ...errors,
        `- “${fileName}” est trop lourd (${btomg(
          fileRejections[0].file.size,
        )}).`,
      ])
    }
    if (props.format && mainError.code === 'file-invalid-type') {
      setErrors([
        ...errors,
        `- “${fileName}” n’est pas supporté (${fileExtension}).`,
      ])
    }
  }

  return (
    <FormControl isInvalid>
      <UploaderLabel {...props} />
      <Uploader {...props} value={value} onDropRejected={onDropRejected} />
      <FormErrorMessage>
        <InfoMessage variant="danger">
          <InfoMessage.Title>{title}</InfoMessage.Title>
          {errors.map(error => (
            <InfoMessage.Content color="red.900" key={error}>
              {error}
            </InfoMessage.Content>
          ))}
        </InfoMessage>
      </FormErrorMessage>
      {value && Array.isArray(value) && (
        <FilesList
          files={value}
          deleteFileLabel="Supprimer"
          onRemove={() => {
            console.log('deleted')
          }}
        />
      )}
    </FormControl>
  )
}

const UniqueUploaderWithError: React.FC<UploaderProps> = props => {
  const [error, setError] = React.useState<string>(
    'Le fichier est trop lourd (12Mo).',
  )
  const onDropRejected = (fileRejections: FileRejection[]) => {
    const mainError = fileRejections[0].errors[0]
    const fileName = fileRejections[0].file.name
    const fileExtension = fileRejections[0].file.type.split('/')[1]
    if (props.maxSize && mainError.code === ErrorCode.FileTooLarge) {
      setError(
        `⛔️  Le fichier est trop lourd (${btomg(
          fileRejections[0].file.size,
        )}).`,
      )
    }
    if (props.format && mainError.code === 'file-invalid-type') {
      setError(`“${fileName}” n’est pas supporté (${fileExtension}).`)
    }
  }

  return (
    <FormControl isInvalid>
      <UploaderLabel {...props} />
      <Uploader
        {...props}
        onRemove={onRemove}
        onDropRejected={onDropRejected}
      />
      <FormErrorMessage>
        <InfoMessage variant="danger">
          <InfoMessage.Title
            as="h5"
            color="red.900"
            fontWeight={CapUIFontWeight.Semibold}
          >
            {error}
          </InfoMessage.Title>
        </InfoMessage>
      </FormErrorMessage>
    </FormControl>
  )
}

const UniqueUploaderWithWarning: React.FC<UploaderProps> = ({
  minResolution,
  ...props
}) => {
  const [warning, setWarning] = React.useState<string | null>(
    '⚠️ La qualité de cette image est très faible.',
  )
  const onDrop = (acceptedFiles: File[]) => {
    if (!!minResolution && fileType(acceptedFiles[0].type)) {
      const img = new Image()

      img.onload = () => {
        if (
          img.width &&
          img.height &&
          minResolution.width &&
          minResolution.height
        ) {
          if (
            img.width < minResolution.width ||
            img.height < minResolution.height
          )
            setWarning('⚠️ La qualité de cette image est très faible.')
        }
      }
      img.src = URL.createObjectURL(acceptedFiles[0])
    }
    if (acceptedFiles[0].size > mgtob(1.5)) {
      setWarning(
        '🐌  Cette image est très grande et risque de ralentir votre site.',
      )
    }
  }

  return (
    <Flex direction="row" wrap="wrap" gap={2}>
      <FormControl isInvalid={false}>
        <UploaderLabel {...props} minResolution={minResolution} />
        <Uploader
          {...props}
          value={imageValue(lowQualityThumbnail)}
          onDrop={onDrop}
          onRemove={onRemove}
        />
        {warning && (
          <InfoMessage variant="warning">
            <InfoMessage.Title>{warning}</InfoMessage.Title>
          </InfoMessage>
        )}
      </FormControl>
      <FormControl isInvalid={false}>
        <UploaderLabel {...props} minResolution={minResolution} />
        <Uploader
          {...props}
          value={imageValue(largeThumbnail)}
          onDrop={onDrop}
          onRemove={onRemove}
        />
        {warning && (
          <InfoMessage variant="warning">
            <InfoMessage.Title>
              🐌 Cette image est très grande et risque de ralentir votre site.
            </InfoMessage.Title>
          </InfoMessage>
        )}
      </FormControl>
    </Flex>
  )
}

const FullWidthModal = () => {
  const onDrop = (
    acceptedFiles: File[],
    fileRejections: FileRejection[],
    event: DropEvent,
  ) => {
    console.log(acceptedFiles, fileRejections, event)
  }
  const wording = {
    uploaderPrompt: '',
    uploaderLoadingPrompt: '',
    fileDeleteLabel: '',
  }

  return (
    <Modal
      ariaLabel="With & without isFullWidth property"
      ariaLabelledby="modal-title"
      size={CapUIModalSize.Xl}
      disclosure={<Button>Check display within modal</Button>}
    >
      {({ hide }) => (
        <>
          <Modal.Header closeIconLabel="Fermer">
            <Heading id="modal-title">
              With & without isFullWidth property
            </Heading>
          </Modal.Header>
          <Modal.Body width={'100%'} display={'flex'} gap={4}>
            <Flex direction={'column'}>
              <FormGuideline>With the `isFullWidth` property</FormGuideline>
              <Uploader
                isFullWidth
                className={'cap-uploader'}
                format={'image/*'}
                onDrop={onDrop}
                wording={wording}
              />
            </Flex>
            <Flex direction={'column'}>
              <FormGuideline>Without the `isFullWidth` property</FormGuideline>
              <Uploader
                className={'cap-uploader'}
                format={'image/*'}
                onDrop={onDrop}
                wording={wording}
              />
            </Flex>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              variantColor="primary"
              variantSize="big"
              onClick={hide}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              variantColor="primary"
              variantSize="big"
              onClick={hide}
            >
              Validate
            </Button>
          </Modal.Footer>
        </>
      )}
    </Modal>
  )
}

export const Default: StoryFn<UploaderProps> = args => (
  <StoryContainer>
    <StorySection title="Large">
      <UploaderField {...args} size={UPLOADER_SIZE.LG} />
    </StorySection>

    <StorySection title="Medium">
      <UploaderField {...args} size={UPLOADER_SIZE.MD} maxWidth="240px" />
    </StorySection>

    <StorySection title="Small">
      <UploaderField {...args} size={UPLOADER_SIZE.SM} maxWidth="184px" />
    </StorySection>

    <StorySection title="Circle">
      <UploaderField
        {...args}
        size={UPLOADER_SIZE.SM}
        circle
        maxWidth="184px"
      />
    </StorySection>

    <StorySection title="Full width (within a modal)">
      <Box>
        <FullWidthModal />
      </Box>
    </StorySection>
  </StoryContainer>
)

export const WithValue: StoryFn<UploaderProps> = args => (
  <StoryContainer>
    <StorySection title="Large">
      <UploaderField
        {...args}
        size={UPLOADER_SIZE.LG}
        value={imageValue(thumbnail)}
        onRemove={onRemove}
      />
    </StorySection>

    <StorySection title="Medium">
      <UploaderField
        {...args}
        size={UPLOADER_SIZE.MD}
        maxWidth="240px"
        value={imageValue(thumbnail)}
        onRemove={onRemove}
      />
    </StorySection>

    <StorySection title="Small">
      <UploaderField
        {...args}
        size={UPLOADER_SIZE.SM}
        maxWidth="184px"
        value={imageValue(thumbnail)}
        onRemove={onRemove}
      />
    </StorySection>

    <StorySection title="Circle">
      <UploaderField
        {...args}
        size={UPLOADER_SIZE.SM}
        circle
        maxWidth="184px"
        value={imageValue(thumbnail)}
        onRemove={onRemove}
      />
    </StorySection>

    <StorySection title="Multiple">
      <MultipleUploaderWithErrors
        {...args}
        size={UPLOADER_SIZE.LG}
        showThumbnail={false}
        multiple
        value={[1, 2, 3, 4].map(index => ({
          ...imageValue(thumbnail, `Storybook Image ${index}`),
          id: `ID${index}`,
        }))}
        title="Les fichiers suivants n’ont pas pu être importés :"
        initialErrors={[
          '- “image456.png” est trop lourd (12Mo).',
          '- “visuelfinalfinal3.psd” n’est pas supporté (.psd).',
        ]}
      />
    </StorySection>
  </StoryContainer>
)

export const WithErrorsAndWarnings: StoryFn<UploaderProps> = args => (
  <StoryContainer>
    <StorySection title="Unique with error">
      <UniqueUploaderWithError
        {...args}
        value={imageValue(thumbnail)}
        required={false}
        minResolution={undefined}
        showThumbnail
        multiple={false}
        maxSize={1048576}
      />
    </StorySection>

    <StorySection title="Multiple with errors">
      <MultipleUploaderWithErrors
        {...args}
        required={false}
        minResolution={undefined}
        showThumbnail={false}
        multiple
        maxSize={1048576}
        title="⛔️ Les fichiers suivants n’ont pas pu être importés :"
        initialErrors={[
          '- “image456.png” est trop lourd (12Mo).',
          '- “visuel final final3.psd” n’est pas supporté (.psd).',
        ]}
      />
    </StorySection>

    <StorySection title="Unique with warning">
      <UniqueUploaderWithWarning
        {...args}
        required={false}
        minResolution={{ width: 170, height: 170 }}
        showThumbnail
        multiple={false}
      />
    </StorySection>
  </StoryContainer>
)
