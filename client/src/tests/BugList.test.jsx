import { render, screen } from "@testing-library/react";
import BugList from "../components/BugList";

describe("BugList Component", () => {
  const bugs = [
    { _id: "1", title: "Bug 1", description: "Desc 1" },
    { _id: "2", title: "Bug 2", description: "Desc 2" },
  ];

  test("renders a list of bugs", () => {
    render(<BugList bugs={bugs} />);
    expect(screen.getByText("Bug 1")).toBeInTheDocument();
    expect(screen.getByText("Bug 2")).toBeInTheDocument();
  });

  test("renders message when no bugs", () => {
    render(<BugList bugs={[]} />);
    expect(screen.getByText("No bugs found.")).toBeInTheDocument();
  });
});
