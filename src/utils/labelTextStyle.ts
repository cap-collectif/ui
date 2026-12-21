import { SystemStyleObject } from '@styled-system/css'

export const labelTextStyles = (isInteractive = true): SystemStyleObject => ({
  cursor: isInteractive ? 'pointer' : 'default',
})
