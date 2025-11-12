import { render, screen, fireEvent } from "@testing-library/react";
import BugForm from "../components/BugForm";

describe("BugForm Component", () => {
  test("renders the form", () => {
    render(<BugForm onSubmit={jest.fn()} />);
    expect(screen.getByPlaceholderText("Title")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Description")).toBeInTheDocument();
  });

  test("calls onSubmit with form data", () => {
    const mockSubmit = jest.fn();
    render(<BugForm onSubmit={mockSubmit} />);

    fireEvent.change(screen.getByPlaceholderText("Title"), {
      target: { value: "Test Bug" },
    });
    fireEvent.change(screen.getByPlaceholderText("Description"), {
      target: { value: "Bug description" },
    });
    fireEvent.click(screen.getByText("Submit"));

    expect(mockSubmit).toHaveBeenCalledWith({
      title: "Test Bug",
      description: "Bug description",
    });
  });
});
