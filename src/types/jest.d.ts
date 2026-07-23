import '@testing-library/jest-dom'

declare global {
  namespace jest {
    interface Matchers<R> {
      toBeDisabled(): R
      toHaveAttribute(attribute: string, value?: string): R
      toHaveClass(className: string): R
      toHaveStyle(style: string): R
      toHaveTextContent(text: string | RegExp): R
      toHaveValue(value: string | number): R
      toBeVisible(): R
      toBeInTheDocument(): R
      toHaveFocus(): R
      toBeChecked(): R
      toBeEmptyDOMElement(): R
      toBePartiallyChecked(): R
      toHaveDescription(text: string | RegExp): R
      toHaveDisplayValue(value: string | RegExp): R
      toHaveErrorMessage(text: string | RegExp): R
      toHaveFormValues(values: Record<string, string | RegExp>): R
      toHaveHTMLContent(html: string | RegExp): R
      toHaveRole(role: string): R
      toBeRequired(): R
      toBeInvalid(): R
      toBeValid(): R
      toHaveAccessibleDescription(text: string | RegExp): R
      toHaveAccessibleName(text: string | RegExp): R
      toHaveErrorMessage(text: string | RegExp): R
    }
  }
}
