import { CSSProperties } from 'react'

import { CapUIFontSize, CapUILineHeight } from '../../styles'
import { SPACING } from '../../styles/theme'
import { TagVariantColor, VariantSize, VariantType } from './Tag'

type StylesProps = {
  [component in VariantType]: {
    [variant in VariantSize]: CSSProperties & {
      px?: string
      py?: string
    }
  }
}

export const STYLES: StylesProps = {
  tag: {
    small: {
      px: 'xs',
      py: 'xxs',
      fontSize: CapUIFontSize.BodySmall,
      lineHeight: CapUILineHeight.S,
      fontWeight: 400,
    },
    medium: {
      px: 'xs',
      py: 'xs',
      fontSize: CapUIFontSize.BodyRegular,
      lineHeight: CapUILineHeight.M,
      fontWeight: 400,
    },
  },
  badge: {
    small: {
      px: 'xs',
      py: 'xxs',
      fontSize: CapUIFontSize.BodySmall,
      fontWeight: 600,
    },
    medium: {
      px: 'xs',
      py: 'xs',
      fontSize: CapUIFontSize.BodyRegular,
      fontWeight: 600,
    },
  },
}

// The close button is only revealed on hover or keyboard focus (never on mouse focus,
// otherwise it stays visible over the label after a click)
const CLOSE_BUTTON_VISIBLE_SELECTOR =
  '&:hover, &:focus-visible, &:has(.cap-tag__closeButton:focus-visible)'

// Room reserved for the close button: 12px icon + 4px gap
const CLOSE_BUTTON_SPACE = SPACING.md

export const getTagStyle = (
  variant: TagVariantColor,
  transparent: boolean,
  hasCloseButton: boolean,
) => ({
  bg: transparent ? `tag.background.transparent` : `tag.background.${variant}`,
  color: `tag.text.${variant}`,
  '--current-shadow-color': `tag.shadowColor.${variant}`,
  ...(hasCloseButton
    ? {
        // Spacer making room for the close button. Its width contains a percentage, so it is
        // ignored when computing the tag's intrinsic width: the tag keeps its size and the
        // label shrinks (with an ellipsis) instead. The negative margin cancels the tag's gap.
        '&::after': {
          content: '""',
          flexShrink: 0,
          width: 0,
          marginLeft: `calc(-1 * ${SPACING.xxs})`,
          transition: 'width 0.2s',
        },
        [CLOSE_BUTTON_VISIBLE_SELECTOR]: {
          '&::after': {
            width: `calc(${CLOSE_BUTTON_SPACE} + 0%)`,
          },
          '.cap-tag__closeButton': {
            opacity: 1,
            right: SPACING['1'],
            mr: SPACING['1'],
          },
        },
      }
    : {}),
})
