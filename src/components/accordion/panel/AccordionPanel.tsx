import cn from 'classnames'
import {
  motion,
  AnimatePresence,
  MotionProps,
  AnimationProps,
  Variants,
} from 'framer-motion'
import * as React from 'react'

import { Box, BoxProps } from '../../box'
import { Flex, FlexProps } from '../../layout/Flex'
import Text from '../../typography/Text'
import { useAccordion } from '../Accordion.context'
import { useAccordionItem } from '../item/AccordionItem.context'
import { CapUIAccordionSizeType } from '../types'

type AccordionPanelProps = FlexProps & {
  children: React.ReactNode
}

type ContainerAnimateType = React.FC<
  BoxProps & AnimationProps & Pick<MotionProps, 'initial'>
>

// The animated container has no padding: the height animation then covers the
// whole panel, padding included. It clips its content only while animating, so
// that a non-portaled menu (Select, Menu…) in the panel isn't cut off.
const ContainerAnimate = motion.create(Box) as ContainerAnimateType

const variants: Variants = {
  open: { opacity: 1, height: 'auto', transitionEnd: { overflow: 'visible' } },
  collapsed: { opacity: 0, height: 0, overflow: 'hidden' },
}

const AccordionPanel: React.FC<AccordionPanelProps> = ({
  children,
  className,
  ...props
}) => {
  const { open, id, onPanelExitComplete } = useAccordionItem()
  const { color, size } = useAccordion()

  const sizes: Record<
    CapUIAccordionSizeType,
    { pb: string; px: string; ml: string }
  > = {
    md: {
      pb: 'lg',
      px: 'lg',
      ml: 'xl',
    },
    sm: {
      pb: 'xs',
      px: 'xs',
      ml: 'xl',
    },
  }

  return (
    <AnimatePresence mode="wait" onExitComplete={onPanelExitComplete}>
      {open && (
        <ContainerAnimate
          initial="collapsed"
          animate="open"
          exit="collapsed"
          variants={variants}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
        >
          <Flex
            direction="column"
            role="region"
            aria-labelledby={`accordion-button-${id}`}
            id={`accordion-panel-${id}`}
            {...sizes[size]}
            className={cn('cap-accordion__panel', className)}
            {...props}
          >
            {typeof children === 'string' ? (
              <Text color={`accordion.${color}.textContent`}>{children}</Text>
            ) : (
              <>{children}</>
            )}
          </Flex>
        </ContainerAnimate>
      )}
    </AnimatePresence>
  )
}

export default AccordionPanel
