import * as React from 'react'

export type Context = {
  open: boolean
  toggleOpen: () => void
  id: string
  styleState: string
  onPanelExitComplete: () => void
}

export const AccordionItemContext = React.createContext<Context>({
  open: false,
  toggleOpen: () => undefined,
  id: '',
  styleState: '',
  onPanelExitComplete: () => undefined,
})

export const useAccordionItem = (): Context => {
  const context = React.useContext(AccordionItemContext)
  if (!context) {
    throw new Error(
      `You can't use the AccordionItemContext outsides an AccordionItem component.`,
    )
  }
  return context
}
