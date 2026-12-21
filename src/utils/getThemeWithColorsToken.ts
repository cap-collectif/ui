import merge from 'deepmerge'

import { CapUITheme } from '../styles'

const buttonColors = (theme: CapUITheme) => ({
  button: {
    primary: {
      default: {
        background: {
          default: theme.colors.primary.base,
          hover: theme.colors.primary.dark,
          disable: theme.colors.primary.lighter,
          loading: theme.colors.primary.lighter,
        },
        text: {
          default: theme.colors.white,
          hover: theme.colors.white,
          disable: theme.colors.primary.light,
          loading: theme.colors.primary.dark,
        },
        icon: {
          default: theme.colors.white,
          hover: theme.colors.white,
          disable: theme.colors.primary.light,
          loading: theme.colors.primary.dark,
        },
      },
      danger: {
        background: {
          default: theme.colors.danger.base,
          hover: theme.colors.danger.dark,
          disable: theme.colors.danger.lighter,
          loading: theme.colors.danger.lighter,
        },
        text: {
          default: theme.colors.white,
          hover: theme.colors.white,
          disable: theme.colors.danger.light,
          loading: theme.colors.danger.dark,
        },
        icon: {
          default: theme.colors.white,
          hover: theme.colors.white,
          disable: theme.colors.danger.light,
          loading: theme.colors.danger.dark,
        },
      },
      hierarchy: {
        background: {
          default: theme.colors.gray.base,
          hover: theme.colors.gray.dark,
          disable: theme.colors.gray.lighter,
          loading: theme.colors.gray.lighter,
        },
        text: {
          default: theme.colors.white,
          hover: theme.colors.white,
          disable: theme.colors.gray.light,
          loading: theme.colors.gray.dark,
        },
        icon: {
          default: theme.colors.white,
          hover: theme.colors.white,
          disable: theme.colors.gray.light,
          loading: theme.colors.gray.dark,
        },
      },
    },
    secondary: {
      default: {
        background: {
          default: theme.colors.white,
          hover: theme.colors.white,
          disable: theme.colors.white,
          loading: theme.colors.white,
        },
        text: {
          default: theme.colors.primary.base,
          hover: theme.colors.primary.dark,
          disable: theme.colors.primary.light,
          loading: theme.colors.primary.base,
        },
        icon: {
          default: theme.colors.primary.base,
          hover: theme.colors.primary.dark,
          disable: theme.colors.primary.light,
          loading: theme.colors.primary.base,
        },
        border: {
          default: theme.colors.primary.base,
          hover: theme.colors.primary.dark,
          disable: theme.colors.primary.light,
          loading: theme.colors.primary.base,
        },
      },
      danger: {
        background: {
          default: theme.colors.white,
          hover: theme.colors.white,
          disable: theme.colors.white,
          loading: theme.colors.white,
        },
        text: {
          default: theme.colors.danger.base,
          hover: theme.colors.danger.dark,
          disable: theme.colors.danger.light,
          loading: theme.colors.danger.base,
        },
        icon: {
          default: theme.colors.danger.base,
          hover: theme.colors.danger.dark,
          disable: theme.colors.danger.light,
          loading: theme.colors.danger.base,
        },
        border: {
          default: theme.colors.danger.base,
          hover: theme.colors.danger.dark,
          disable: theme.colors.danger.light,
          loading: theme.colors.danger.base,
        },
      },
      hierarchy: {
        background: {
          default: theme.colors.white,
          hover: theme.colors.white,
          disable: theme.colors.white,
          loading: theme.colors.white,
        },
        text: {
          default: theme.colors.gray.base,
          hover: theme.colors.gray.dark,
          disable: theme.colors.gray.light,
          loading: theme.colors.gray.base,
        },
        icon: {
          default: theme.colors.gray.base,
          hover: theme.colors.gray.base,
          disable: theme.colors.gray.light,
          loading: theme.colors.gray.base,
        },
        border: {
          default: theme.colors.gray.base,
          hover: theme.colors.gray.dark,
          disable: theme.colors.gray.light,
          loading: theme.colors.gray.base,
        },
      },
    },
    tertiary: {
      default: {
        background: {
          default: theme.colors.white,
          hover: theme.colors.white,
          disable: theme.colors.white,
          loading: theme.colors.white,
        },
        text: {
          default: theme.colors.primary.base,
          hover: theme.colors.primary.dark,
          disable: theme.colors.primary.light,
          loading: theme.colors.primary.base,
        },
        icon: {
          default: theme.colors.primary.base,
          hover: theme.colors.primary.dark,
          disable: theme.colors.primary.light,
          loading: theme.colors.primary.base,
        },
      },
      danger: {
        background: {
          default: theme.colors.white,
          hover: theme.colors.white,
          disable: theme.colors.white,
          loading: theme.colors.white,
        },
        text: {
          default: theme.colors.danger.base,
          hover: theme.colors.danger.dark,
          disable: theme.colors.danger.light,
          loading: theme.colors.danger.base,
        },
        icon: {
          default: theme.colors.danger.base,
          hover: theme.colors.danger.dark,
          disable: theme.colors.danger.light,
          loading: theme.colors.danger.base,
        },
      },
      hierarchy: {
        background: {
          default: theme.colors.white,
          hover: theme.colors.white,
          disable: theme.colors.white,
          loading: theme.colors.white,
        },
        text: {
          default: theme.colors.gray.dark,
          hover: theme.colors.gray.darker,
          disable: theme.colors.gray.light,
          loading: theme.colors.gray.darker,
        },
        icon: {
          default: theme.colors.gray.base,
          hover: theme.colors.gray.dark,
          disable: theme.colors.gray.light,
          loading: theme.colors.gray.base,
        },
      },
    },
  },
})

const toastColors = (theme: CapUITheme) => ({
  toast: {
    background: {
      info: theme.colors.primary.background,
      success: theme.colors.success.background,
      warning: theme.colors.warning.background,
      danger: theme.colors.danger.background,
    },
    border: {
      info: theme.colors.primary.light,
      success: theme.colors.success.light,
      warning: theme.colors.warning.light,
      danger: theme.colors.danger.light,
    },
    text: {
      info: theme.colors.primary.darker,
      success: theme.colors.success.darker,
      warning: theme.colors.warning.darker,
      danger: theme.colors.danger.darker,
    },
    icon: {
      info: theme.colors.primary.darker,
      success: theme.colors.success.darker,
      warning: theme.colors.warning.darker,
      danger: theme.colors.danger.darker,
    },
  },
})

const infoMessageColors = (theme: CapUITheme) => ({
  infoMessage: {
    background: {
      info: theme.colors.primary.background,
      infoGray: theme.colors.gray.background,
      success: theme.colors.success.background,
      warning: theme.colors.warning.background,
      danger: theme.colors.danger.background,
    },
    border: {
      info: theme.colors.primary.light,
      infoGray: theme.colors.gray.light,
      success: theme.colors.success.light,
      warning: theme.colors.warning.light,
      danger: theme.colors.danger.light,
    },
    text: {
      info: theme.colors.primary.darker,
      infoGray: theme.colors.gray.darker,
      success: theme.colors.success.darker,
      warning: theme.colors.warning.darker,
      danger: theme.colors.danger.darker,
    },
  },
})

const tagColors = (theme: CapUITheme) => ({
  tag: {
    background: {
      info: theme.colors.primary.lighter,
      infoGray: theme.colors.gray.lighter,
      success: theme.colors.success.lighter,
      warning: theme.colors.warning.lighter,
      danger: theme.colors.danger.lighter,
      transparent: theme.colors.white,
    },
    text: {
      info: theme.colors.primary.darker,
      infoGray: theme.colors.gray.darker,
      success: theme.colors.success.darker,
      warning: theme.colors.warning.darker,
      danger: theme.colors.danger.darker,
    },
    icon: {
      info: theme.colors.primary.darker,
      infoGray: theme.colors.gray.darker,
      success: theme.colors.success.darker,
      warning: theme.colors.warning.darker,
      danger: theme.colors.danger.darker,
    },
    shadowColor: {
      info: theme.colors.primary.lighter,
      infoGray: theme.colors.gray.lighter,
      success: theme.colors.success.lighter,
      warning: theme.colors.warning.lighter,
      danger: theme.colors.danger.lighter,
    },
  },
})

const actionColors = (theme: CapUITheme) => ({
  action: {
    primary: {
      background: {
        default: theme.colors.white,
        hover: theme.colors.primary.lighter,
      },
      icon: {
        default: theme.colors.gray.base,
        hover: theme.colors.primary.base,
        disabled: theme.colors.gray.light,
      },
    },
    danger: {
      background: {
        default: theme.colors.white,
        hover: theme.colors.danger.lighter,
      },
      icon: {
        default: theme.colors.gray.base,
        hover: theme.colors.danger.base,
        disabled: theme.colors.gray.light,
      },
    },
    hierarchy: {
      background: {
        default: theme.colors.white,
        hover: theme.colors.gray.lighter,
      },
      icon: {
        default: theme.colors.gray.base,
        hover: theme.colors.gray.dark,
        disabled: theme.colors.gray.light,
      },
    },
  },
})

const avatarColors = (theme: CapUITheme) => ({
  avatar: {
    background: theme.colors.primary.base,
    border: {
      pictureGroup: theme.colors.white,
      fullGroup: theme.colors.white,
    },
    text: {
      placeholder: theme.colors.white,
      fullGroup: theme.colors.white,
    },
  },
})
const tooltipColors = (theme: CapUITheme) => ({
  tooltip: {
    background: theme.colors.gray.darker,
    text: theme.colors.white,
  },
})

const inputColors = (theme: CapUITheme) => ({
  input: {
    default: {
      background: {
        placeholder: theme.colors.gray.background,
        default: theme.colors.gray.background,
        selected: theme.colors.gray.white,
        disable: theme.colors.gray.background,
        readonly: theme.colors.gray.white,
      },
      border: {
        placeholder: theme.colors.gray.base,
        default: theme.colors.gray.base,
        selected: theme.colors.primary.base,
        disable: theme.colors.gray.lighter,
        readonly: theme.colors.gray.lighter,
      },
      icon: {
        placeholder: theme.colors.gray.base,
        default: theme.colors.gray.dark,
        selected: theme.colors.gray.dark,
        disable: theme.colors.gray.light,
        readonly: theme.colors.gray.light,
      },
    },
    hierarchy: {
      background: {
        placeholder: theme.colors.white,
        default: theme.colors.white,
        selected: theme.colors.white,
        disable: theme.colors.white,
        readonly: theme.colors.white,
      },
      border: {
        placeholder: theme.colors.gray.base,
        default: theme.colors.gray.base,
        selected: theme.colors.primary.base,
        disable: theme.colors.gray.light,
        readonly: theme.colors.gray.light,
      },
      icon: {
        placeholder: theme.colors.gray.base,
        default: theme.colors.gray.dark,
        selected: theme.colors.gray.dark,
        disable: theme.colors.gray.light,
        readonly: theme.colors.gray.light,
      },
    },
  },
})

const uploaderColors = (theme: CapUITheme) => ({
  uploader: {
    background: {
      default: theme.colors.gray.background,
      hierarchy: theme.colors.white,
      hover: theme.colors.gray.white,
      drag: theme.colors.blue[100],
      loading: theme.colors.gray.white,
      complete: theme.colors.gray.background,
    },
    border: {
      default: theme.colors.gray.base,
      hover: theme.colors.primary.base,
      drag: theme.colors.primary.base,
      loading: theme.colors.primary.base,
      complete: theme.colors.gray.base,
    },
    icon: {
      default: theme.colors.gray.base,
      hover: theme.colors.primary.base,
      drag: theme.colors.primary.base,
      loading: theme.colors.gray.base,
      complete: theme.colors.gray.base,
    },
  },
})

const textColors = (theme: CapUITheme) => ({
  text: {
    primary: theme.colors.gray.black,
    secondary: theme.colors.gray.darker,
    tertiary: theme.colors.gray.dark,
    disable: theme.colors.gray.light,
    inverse: theme.colors.gray.white,
    error: theme.colors.danger.base,
  },
})

const cardColors = (theme: CapUITheme) => ({
  card: {
    default: {
      background: theme.colors.white,
      border: theme.colors['neutral-gray'].lighter,
      icon: theme.colors['neutral-gray'].darker,
    },
  },
})

const listCardColors = (theme: CapUITheme) => ({
  listCard: {
    default: {
      background: {
        default: theme.colors.gray.background,
        hover: theme.colors.white,
      },
      border: theme.colors.gray.lighter,
      icon: theme.colors.gray.base,
    },
    hierarchy: {
      background: {
        default: theme.colors.white,
        hover: theme.colors.gray.background,
      },
      border: theme.colors.gray.lighter,
      icon: theme.colors.gray.base,
    },
  },
})

const dropdownColors = (theme: CapUITheme) => ({
  dropdown: {
    border: theme.colors.gray.lighter,
    listItem: {
      background: {
        default: theme.colors.white,
        hover: theme.colors.gray.background,
      },
      border: {
        default: theme.colors.transparent,
        hover: theme.colors.gray.lighter,
      },
    },
  },
})

const popoverColors = (theme: CapUITheme) => ({
  popover: {
    background: theme.colors.white,
    icon: theme.colors.gray.base,
    text: {
      title: textColors(theme).text.primary,
      body: textColors(theme).text.primary,
    },
  },
})

const circularStepColors = (theme: CapUITheme) => ({
  circularStep: {
    border: {
      background: theme.colors.primary.lighter,
      fill: theme.colors.primary.base,
    },
    icon: {
      default: theme.colors.primary.base,
    },
  },
})

const radioColors = (theme: CapUITheme) => ({
  radio: {
    default: {
      border: {
        default: theme.colors.gray.base,
        disable: theme.colors.gray.light,
        active: theme.colors.primary.base,
      },
      icon: {
        default: theme.colors.primary.base,
        disable: theme.colors.gray.light,
      },
      background: {
        default: theme.colors.white,
        disable: theme.colors.gray.background,
      },
    },
  },
})

const checkboxColors = (theme: CapUITheme) => ({
  checkbox: {
    default: {
      border: {
        default: theme.colors.gray.base,
        disable: theme.colors.gray.light,
        active: theme.colors.primary.base,
        invalid: theme.colors.danger.dark,
        readonly: theme.colors.gray.light,
      },
      icon: {
        default: theme.colors.white,
        invalid: theme.colors.danger.base,
        readonly: theme.colors.gray.dark,
      },
      background: {
        default: theme.colors.white,
        disable: theme.colors.gray.background,
        active: theme.colors.primary.base,
        invalid: theme.colors.danger.lighter,
        readonly: theme.colors.white,
      },
    },
  },
})

const switchColors = (theme: CapUITheme) => ({
  switch: {
    default: {
      icon: {
        default: theme.colors.white,
      },
      background: {
        default: theme.colors.gray.base,
        disable: theme.colors.gray.lighter,
        active: theme.colors.primary.base,
        activeDisable: theme.colors.primary.light,
      },
    },
  },
})

const accordionColors = (theme: CapUITheme) => ({
  accordion: {
    default: {
      border: {
        default: theme.colors['neutral-gray'].lighter,
        active: theme.colors.primary.light,
        disable: theme.colors['neutral-gray'].lighter,
      },
      background: {
        default: theme.colors.gray.background,
        active: theme.colors.primary.background,
        disable: theme.colors.gray.background,
      },
      icon: {
        default: theme.colors.gray.base,
        active: theme.colors.primary.base,
        disable: theme.colors.gray.light,
      },
      text: {
        default: textColors(theme).text.secondary,
        active: textColors(theme).text.secondary,
        disable: textColors(theme).text.disable,
      },
      textContent: textColors(theme).text.primary,
    },
    white: {
      border: {
        default: theme.colors.transparent,
        active: theme.colors.transparent,
        disable: theme.colors.transparent,
      },
      background: {
        default: theme.colors.white,
        active: theme.colors.white,
        disable: theme.colors.white,
      },
      icon: {
        default: theme.colors.gray.base,
        active: theme.colors.primary.base,
        disable: theme.colors.gray.light,
      },
      text: {
        default: textColors(theme).text.secondary,
        active: textColors(theme).text.secondary,
        disable: textColors(theme).text.disable,
      },
      textContent: textColors(theme).text.primary,
    },
  },
})

const modalColors = (theme: CapUITheme) => ({
  modal: {
    default: {
      background: theme.colors.white,
      border: theme.colors.gray.lighter,
      icon: theme.colors.gray.dark,
      overlay: `${theme.colors.black}32`,
      step: {
        background: theme.colors.primary.lighter,
        progress: theme.colors.primary.base,
      },
    },
  },
})

const getColors = (theme: CapUITheme) => ({
  ...buttonColors(theme),
  ...toastColors(theme),
  ...infoMessageColors(theme),
  ...tagColors(theme),
  ...actionColors(theme),
  ...avatarColors(theme),
  ...inputColors(theme),
  ...textColors(theme),
  ...uploaderColors(theme),
  ...cardColors(theme),
  ...tooltipColors(theme),
  ...dropdownColors(theme),
  ...popoverColors(theme),
  ...circularStepColors(theme),
  ...listCardColors(theme),
  ...radioColors(theme),
  ...checkboxColors(theme),
  ...switchColors(theme),
  ...accordionColors(theme),
  ...modalColors(theme),
})

export type ExtendedColors = ReturnType<typeof getColors>

export const getThemeWithColorsToken = (theme: CapUITheme) => {
  return merge.all([
    {
      colors: getColors(theme),
    },
    theme,
  ]) as CapUITheme
}
