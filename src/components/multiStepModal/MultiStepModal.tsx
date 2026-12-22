import { AnimatePresence } from 'framer-motion'
import * as React from 'react'

import { Modal, ModalProps } from '../modal'
import { DIRECTION, MultiStepModalContext } from './MultiStepModal.context'
import MultiStepModalBody from './body/MultiStepModalBody'
import MultiStepModalFooter from './footer/MultiStepModalFooter'
import MultiStepModalHeader from './header/MultiStepModalHeader'

type SubComponents = {
  Header: typeof MultiStepModalHeader
  Body: typeof MultiStepModalBody
  Footer: typeof MultiStepModalFooter
}

export interface MultiStepModalProps extends ModalProps {
  defaultStep?: number
  resetStepOnClose?: boolean
  children: React.ReactNode
  smoothWorkflow?: boolean
}

const MultiStepModal: React.FC<MultiStepModalProps> & SubComponents = ({
  children,
  defaultStep,
  resetStepOnClose = true,
  onClose,
  smoothWorkflow = false,
  ...rest
}) => {
  const [currentStep, setCurrentStep] = React.useState(defaultStep || 0)
  const [direction, setDirection] = React.useState(DIRECTION.RIGHT)

  const contextValue = React.useMemo(
    () => ({
      currentStep,
      totalSteps: React.Children.toArray(children).length,
      direction,
      smoothWorkflow,
      setCurrentStep,
      goToPreviousStep: () => {
        setCurrentStep(currentStep - 1)
        setDirection(DIRECTION.LEFT)
      },
      goToNextStep: () => {
        setCurrentStep(currentStep + 1)
        setDirection(DIRECTION.RIGHT)
      },
    }),
    [currentStep, direction, children, smoothWorkflow],
  )

  const handleOnClose = () => {
    if (resetStepOnClose) setCurrentStep(defaultStep || 0)
    if (onClose) onClose()
  }

  return (
    <Modal {...rest} onClose={handleOnClose}>
      {modalProps => (
        // Each step unmounts as a whole: AnimatePresence keeps the previous one
        // until the exit animation of MultiStepModal.Body has played. The
        // provider is keyed so that the leaving step keeps its own context.
        <AnimatePresence mode="wait" custom={direction}>
          <MultiStepModalContext.Provider
            key={currentStep}
            value={{ ...modalProps, ...contextValue }}
          >
            {children ? React.Children.toArray(children)[currentStep] : null}
          </MultiStepModalContext.Provider>
        </AnimatePresence>
      )}
    </Modal>
  )
}

MultiStepModal.Header = MultiStepModalHeader
MultiStepModal.Body = MultiStepModalBody
MultiStepModal.Footer = MultiStepModalFooter

MultiStepModal.displayName = 'MultiStepModal'

export default MultiStepModal
