import {
  Popover as AriakitPopover,
  PopoverAnchorProps,
  PopoverArrow,
  PopoverDisclosure,
  PopoverProvider,
  PopoverProviderProps,
  usePopoverStore,
  useStoreState,
} from '@ariakit/react'
import cn from 'classnames'
import {
  motion,
  AnimatePresence,
  AnimationProps,
  MotionProps,
} from 'framer-motion'
import * as React from 'react'

import { useTheme } from '../../hooks'
import { ZINDEX } from '../../styles/theme'
import { Box } from '../box'
import { Flex, FlexProps } from '../layout/Flex'
import PopoverBody from './body/PopoverBody'
import PopoverFooter from './footer/PopoverFooter'
import PopoverHeader from './header/PopoverHeader'

type RenderChildren = ({
  closePopover,
}: {
  closePopover: () => void
}) => React.ReactNode

type SubComponents = {
  Header: typeof PopoverHeader
  Body: typeof PopoverBody
  Footer: typeof PopoverFooter
}

type OriginPosition = { x: string } | { y: string } | {}

export interface PopoverProps
  extends Omit<FlexProps, 'children'>,
    Partial<Pick<PopoverProviderProps, 'placement'>> {
  disclosure: React.FunctionComponentElement<any>
  children: React.ReactNode | RenderChildren
  baseId?: string
  popoverProps?: Omit<PopoverAnchorProps, 'baseId'>
}

type ContainerAnimateType = React.FC<
  AnimationProps & Pick<MotionProps, 'initial'> & FlexProps
>

const ContainerAnimate = motion.create(Flex) as ContainerAnimateType

const getGutter = (placement: PopoverProps['placement']): number => {
  switch (placement) {
    case 'left-start':
    case 'right-start':
      return -15
    case 'left-end':
    case 'right-end':
      return 15
    default:
      return 0
  }
}

const getOriginPosition = (
  placement: PopoverProps['placement'],
): OriginPosition => {
  if (placement && placement.includes('left')) return { x: '10%' }
  else if (placement && placement.includes('right')) return { x: '-10%' }
  else if (placement && placement.includes('top')) return { y: '10%' }
  else if (placement && placement.includes('bottom')) return { y: '-10%' }

  return {}
}

export const Popover: React.FC<any> & SubComponents = ({
  disclosure,
  children,
  className,
  placement = 'right',
  baseId,
  options,
  popoverProps,
  ...props
}: any) => {
  const { colors } = useTheme()

  const popover = usePopoverStore({
    placement,
    gutter: getGutter(placement),
    baseId,
    ...options,
  })
  // Rendering the popover only while it is mounted lets AnimatePresence play
  // the exit animation, and `alwaysVisible` keeps it visible meanwhile.
  const mounted = useStoreState(popover, 'mounted')

  return (
    <PopoverProvider>
      <Box
        sx={{
          'div:focus-visible': {
            outline: 'none',
          },
        }}
      >
        <PopoverDisclosure
          store={popover}
          ref={disclosure.ref}
          {...disclosure.props}
          className="cap-popover__disclosure"
        >
          {React.cloneElement(disclosure)}
        </PopoverDisclosure>
        <AnimatePresence>
          {mounted && (
            <AriakitPopover
              tabIndex={0}
              {...popoverProps}
              {...placement}
              style={{
                zIndex: (props?.zIndex as number) ?? ZINDEX['popover'],
              }}
              store={popover}
              alwaysVisible
            >
              <ContainerAnimate
                direction="column"
                p="md"
                bg="popover.background"
                borderRadius="popover"
                boxShadow="medium"
                width="350px"
                maxWidth="350px"
                initial={{
                  opacity: 0,
                  scale: 0.9,
                  ...getOriginPosition(placement),
                }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                exit={{
                  opacity: 0,
                  scale: 0.9,
                  ...getOriginPosition(placement),
                }}
                transition={{ duration: 0.15, ease: 'easeInOut' }}
                className={cn('cap-popover', className)}
                {...props}
              >
                <PopoverArrow style={{ fill: colors.popover.background }} />
                {typeof children === 'function'
                  ? children({ closePopover: popover.hide })
                  : children}
              </ContainerAnimate>
            </AriakitPopover>
          )}
        </AnimatePresence>
      </Box>
    </PopoverProvider>
  )
}

Popover.displayName = 'Popover'

Popover.Header = PopoverHeader
Popover.Body = PopoverBody
Popover.Footer = PopoverFooter

export default Popover
