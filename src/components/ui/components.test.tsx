import { render, screen, fireEvent } from "@testing-library/react"
import { Button } from "./button"
import { FormInput } from "./form-input"

describe("Button Component", () => {
  it("renders correctly with default props", () => {
    render(<Button>Click me</Button>)
    const button = screen.getByRole("button", { name: "Click me" })
    expect(button).toBeInTheDocument()
    expect(button).not.toBeDisabled()
  })

  it("shows loading state correctly", () => {
    render(<Button loading>Loading</Button>)
    const button = screen.getByRole("button")
    expect(button).toBeDisabled()
    // Check for spinner or just disabled state for now
  })

  it("calls onClick handler", () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click me</Button>)
    fireEvent.click(screen.getByRole("button"))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})

describe("FormInput Component", () => {
  it("renders label and input", () => {
    render(<FormInput label="Email" placeholder="Enter email" />)
    expect(screen.getByLabelText("Email")).toBeInTheDocument()
    expect(screen.getByPlaceholderText("Enter email")).toBeInTheDocument()
  })

  it("shows error message", () => {
    render(<FormInput error="Invalid email" />)
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid email")
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true")
  })

  it("toggles password visibility", () => {
    render(<FormInput type="password" label="Password" />)
    const input = screen.getByLabelText("Password")
    expect(input).toHaveAttribute("type", "password")
    
    const toggleButton = screen.getByRole("button", { name: /show password/i })
    fireEvent.click(toggleButton)
    
    expect(input).toHaveAttribute("type", "text")
  })
})
