import cn from 'classnames'
import * as React from 'react'

import { BoxProps } from '../../box'
import { Box } from '../../box/Box'
import { useAccordion } from '../Accordion.context'
import { CapUIAccordionColorType } from '../types'
import { AccordionItemContext } from './AccordionItem.context'

export type AccordionItemProps = BoxProps & {
  readonly children: React.ReactNode
  readonly id: string
}

const AccordionItem: React.FC<AccordionItemProps> = ({
  children,
  id,
  className,
  ...props
}) => {
  const { updateAccordions, accordions, color, disabled } = useAccordion()
  const isOpen = !!accordions[id]

  // A closed <details> hides its content right away: it stays open until the
  // panel has played its exit animation
  const [isDetailsOpen, setIsDetailsOpen] = React.useState(isOpen)
  if (isOpen && !isDetailsOpen) setIsDetailsOpen(true)

  const onPanelExitComplete = React.useCallback(() => {
    if (!isOpen) setIsDetailsOpen(false)
  }, [isOpen])

  const styleState = disabled ? 'disable' : isOpen ? 'active' : 'default'

  const context = React.useMemo(
    () => ({
      open: isOpen,
      toggleOpen: () => updateAccordions(id),
      id,
      styleState,
      onPanelExitComplete,
    }),
    [isOpen, id, updateAccordions, styleState, onPanelExitComplete],
  )

  const borders: Record<CapUIAccordionColorType, { border: string }> = {
    white: {
      border: 'none',
    },
    default: {
      border: 'normal',
    },
  }

  return (
    <AccordionItemContext.Provider value={context}>
      <Box
        id={id}
        open={isDetailsOpen}
        as={'details'}
        bg={`accordion.${color}.background.${styleState}`}
        className={cn('cap-accordion__item', className)}
        borderRadius="accordion"
        border={borders[color].border}
        borderColor={`accordion.${color}.border.${styleState}`}
        _hover={{
          borderColor: `accordion.${color}.border.active`,
        }}
        sx={{ pointerEvents: disabled ? 'none' : 'initial' }}
        {...props}
      >
        {children}
      </Box>
    </AccordionItemContext.Provider>
  )
}

export default AccordionItem
