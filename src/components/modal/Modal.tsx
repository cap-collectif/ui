import {
  Dialog,
  DialogDisclosure,
  DialogStoreState,
  useDialogStore,
  useStoreState,
} from '@ariakit/react'
import cn from 'classnames'
import * as React from 'react'
import styled, { createGlobalStyle, IStyledComponent } from 'styled-components'
import { variant as variantStyle } from 'styled-system'

import { useIsMobile } from '../../hooks/useDeviceDetect'
import { ZINDEX } from '../../styles/theme'
import { Flex, FlexProps } from '../layout/Flex'
import type { ModalContextType } from './Modal.context'
import { Provider } from './Modal.context'
import { ModalBody } from './body/ModalBody'
import { CapUIModalSize } from './enums'
import ModalFooter from './footer/ModalFooter'
import ModalHeader from './header/ModalHeader'

export type RenderProps = (props: ModalContextType) => React.ReactNode

export interface ModalProps extends Omit<FlexProps, 'children'> {
  readonly size: CapUIModalSize
  readonly hideOnClickOutside?: boolean
  readonly noBackdrop?: boolean
  readonly hideCloseButton?: boolean
  readonly scrollBehavior?: 'inside' | 'outside'
  readonly hideOnEsc?: boolean
  readonly preventBodyScroll?: boolean
  readonly fullSizeOnMobile?: boolean
  readonly disclosure?: any
  readonly show?: boolean
  readonly children: RenderProps | React.ReactNode
  readonly ariaLabel: string
  readonly ariaLabelledby?: string
  readonly onOpen?: () => void
  readonly onClose?: () => void
  readonly baseId?: string
  readonly alwaysOpenInPortal?: boolean
  readonly forceModalDialogToFalse?: boolean
}

type SubComponents = {
  Header: typeof ModalHeader
  Body: typeof ModalBody
  Footer: typeof ModalFooter
}
type ModalInnerShape = FlexProps & {
  fullSizeOnMobile: boolean
  isMobile: boolean
}

const ModalInner = styled(Flex)
  .withConfig({
    shouldForwardProp: propName => propName !== 'size',
  })
  .attrs<any>(
    ({ fullSizeOnMobile, isMobile, ...rest }: ModalInnerShape) =>
      isMobile && {
        position: 'absolute',
        bottom: 0,
        height: fullSizeOnMobile ? '100% ' : 'auto',
        width: '100% ',
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        borderTopLeftRadius: fullSizeOnMobile && 0,
        borderTopRightRadius: fullSizeOnMobile && 0,
        boxShadow: 'medium',
        maxHeight: fullSizeOnMobile ? '100% ' : '55% ',
        ...rest,
      },
  )(
  variantStyle({
    prop: 'size',
    variants: {
      sm: {
        width: '25%',
        maxHeight: '68%',
        mt: '16vh',
      },
      md: {
        width: '40%',
        maxHeight: '68%',
        mt: '16vh',
      },
      lg: {
        width: '50%',
        maxHeight: '68%',
        mt: '16vh',
      },
      xl: {
        width: '50%',
        maxHeight: '92%',
        mt: '4vh',
      },
      sidePanel: {
        width: '50%',
        height: '100%',
        mt: '0',
        borderTopRightRadius: '0',
        borderBottomRightRadius: '0',
      },
      fullscreen: {
        width: '100%',
        height: '100%',
        mt: '0',
        borderRadius: '0',
      },
    },
  }),
) as IStyledComponent<any, any>

const ModalAnimation = createGlobalStyle`
  .cap-modal-dialog[data-enter] {
    opacity: 1 !important;
  }

  /* End on none, not translateY(0): any transform makes the open modal the
     containing block of the fixed elements inside it, so the overlay of a
     nested modal would only cover this modal and be clipped by it. The child
     combinators keep this rule off the nested modal, which has its own. */
  .cap-modal-dialog[data-enter] > .cap-modal__overlay > .cap-modal {
    transform: none !important;
  }
`

export const Modal: React.FC<ModalProps> & SubComponents = ({
  children,
  disclosure,
  ariaLabel,
  ariaLabelledby,
  onOpen,
  onClose,
  show: controlledShow,
  noBackdrop = false,
  scrollBehavior = 'inside',
  hideCloseButton = false,
  hideOnClickOutside = true,
  hideOnEsc = true,
  preventBodyScroll = true,
  className,
  size,
  fullSizeOnMobile = false,
  baseId,
  zIndex,
  alwaysOpenInPortal,
  forceModalDialogToFalse,
  style,
  ...props
}: ModalProps) => {
  const isMobile = useIsMobile()
  // A Flex with `spacing` resets the margins of its first child with an inline
  // style. A Modal is not laid out in that row (its disclosure is), so these
  // margins must not reach the modal box, where they would remove its top
  // margin. The rest of the style still applies to the box.
  const modalStyle = style && {
    ...style,
    marginLeft: undefined,
    marginTop: undefined,
  }
  const isControlled = controlledShow !== undefined
  const firstMount = React.useRef(true)
  const dialogZIndex = typeof zIndex === 'number' ? zIndex : ZINDEX.overlay

  const dialogStore = useDialogStore({ open: controlledShow })

  const modalShow = useStoreState(
    dialogStore,
    (state: DialogStoreState) => state.open,
  )

  const containerRef = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    if (isControlled) {
      if (controlledShow) dialogStore.show()
      else dialogStore.hide()
    }
  }, [isControlled, controlledShow, dialogStore])

  React.useEffect(() => {
    if (modalShow) {
      onOpen?.()
      firstMount.current = false
    } else if (!firstMount.current) {
      onClose?.()
    }
  }, [modalShow])

  const context = React.useMemo<ModalContextType>(
    () => ({
      hide: dialogStore.hide,
      show: dialogStore.show,
      toggle: dialogStore.toggle,
      visible: modalShow,
      fullSizeOnMobile,
      hideCloseButton,
    }),
    [dialogStore, fullSizeOnMobile, hideCloseButton, modalShow],
  )

  return (
    <Provider context={context}>
      <ModalAnimation />
      {disclosure && (
        <DialogDisclosure
          store={dialogStore}
          {...{ ref: disclosure.ref, ...disclosure.props }}
          render={disclosureProps =>
            React.cloneElement(disclosure, disclosureProps)
          }
        />
      )}
      <Dialog
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        className="cap-modal-dialog"
        store={dialogStore}
        portal={alwaysOpenInPortal ?? false}
        modal={
          forceModalDialogToFalse
            ? false
            : alwaysOpenInPortal
            ? true
            : !isMobile
        }
        hideOnInteractOutside={hideOnClickOutside}
        hideOnEscape={hideOnEsc}
        preventBodyScroll={preventBodyScroll}
        unmountOnHide
        // Without a portal, the dialog renders next to the disclosure, in the
        // same parent. Out of the flow, it gets no gap or spacing margin there,
        // so the buttons around the disclosure don't move when it opens.
        // It covers the screen like the overlay inside it: with no offsets,
        // its empty box would sit where the disclosure is in the unscrolled
        // page, off screen when the disclosure is low, and Cypress would then
        // find the dialog hidden.
        style={{
          opacity: 0,
          transition: 'all 0.2s',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: dialogZIndex,
        }}
      >
          <Flex
            bg={noBackdrop ? 'transparent' : 'modal.default.overlay'}
            overflow={scrollBehavior === 'outside' ? 'auto' : undefined}
            ref={containerRef}
            onClick={(e: React.MouseEvent) => {
              if (e.target === containerRef.current && hideOnClickOutside) {
                dialogStore.hide()
              }
            }}
            className="cap-modal__overlay"
            zIndex={zIndex || 'overlay'}
            align={
              size === CapUIModalSize.SidePanel ||
              size === CapUIModalSize.Fullscreen
                ? 'end'
                : 'center'
            }
            position="fixed"
            left={0}
            right={0}
            bottom={0}
            top={0}
            direction="column"
          >
            <ModalInner
              direction="column"
              justify="space-between"
              overflow={scrollBehavior === 'inside' ? 'auto' : undefined}
              className={cn('cap-modal', className)}
              size={isMobile ? null : size}
              isMobile={isMobile}
              fullSizeOnMobile={fullSizeOnMobile}
              bg="modal.default.background"
              borderRadius="modal"
              zIndex="modal"
              // Keeps the modal as the reference of its absolute children now
              // that it ends with no transform. Mobile already sets `absolute`
              // and lets props override it, so the key must not be passed there.
              {...(!isMobile && { position: 'relative' })}
              sx={{
                transition: 'all 0.2s',
                transform: 'translateY(-30px)',
              }}
              {...props}
              style={modalStyle}
            >
              {typeof children === 'function' ? children(context) : children}
            </ModalInner>
          </Flex>
      </Dialog>
    </Provider>
  )
}
Modal.displayName = 'Modal'

Modal.Header = ModalHeader
Modal.Body = ModalBody
Modal.Footer = ModalFooter

export default Modal
