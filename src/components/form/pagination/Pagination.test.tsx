import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Pagination from "./Pagination";

// Mock the flowbite-react Pagination component
jest.mock("flowbite-react", () => ({
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	Pagination: ({ currentPage, totalPages, onPageChange, showIcons }: any) => (
		<div data-testid="flowbite-pagination">
			<button
				data-testid="prev-button"
				onClick={() => onPageChange(currentPage - 1)}
				disabled={currentPage <= 1}>
				Previous
			</button>
			<span data-testid="current-page">{currentPage}</span>
			<span data-testid="total-pages">{totalPages}</span>
			<button
				data-testid="next-button"
				onClick={() => onPageChange(currentPage + 1)}
				disabled={currentPage >= totalPages}>
				Next
			</button>
			{showIcons && <span data-testid="icons-enabled">icons</span>}
		</div>
	),
}));

describe("Pagination", () => {
	const defaultProps = {
		currentPage: 1,
		totalItems: 100,
		itemsPerPage: 10,
		onPageChange: jest.fn(),
	};

	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe("rendering", () => {
		it("should render pagination with correct info text", () => {
			render(<Pagination {...defaultProps} />);

			expect(
				screen.getByText("Showing 1 to 10 of 100 results")
			).toBeInTheDocument();
			expect(screen.getByTestId("flowbite-pagination")).toBeInTheDocument();
		});

		it("should render without info text when showInfo is false", () => {
			render(<Pagination {...defaultProps} showInfo={false} />);

			expect(screen.queryByText(/Showing/)).not.toBeInTheDocument();
			expect(screen.getByTestId("flowbite-pagination")).toBeInTheDocument();
		});

		it("should apply custom className", () => {
			const { container } = render(
				<Pagination {...defaultProps} className="custom-class" />
			);

			expect(container.firstChild).toHaveClass("custom-class");
		});

		it("should pass showIcons prop to FlowbitePagination", () => {
			render(<Pagination {...defaultProps} />);

			expect(screen.getByTestId("icons-enabled")).toBeInTheDocument();
		});
	});

	describe("info text calculations", () => {
		it("should show correct info for first page", () => {
			render(
				<Pagination
					currentPage={1}
					totalItems={100}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);

			expect(
				screen.getByText("Showing 1 to 10 of 100 results")
			).toBeInTheDocument();
		});

		it("should show correct info for middle page", () => {
			render(
				<Pagination
					currentPage={5}
					totalItems={100}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);

			expect(
				screen.getByText("Showing 41 to 50 of 100 results")
			).toBeInTheDocument();
		});

		it("should show correct info for last page with partial results", () => {
			render(
				<Pagination
					currentPage={11}
					totalItems={105}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);

			expect(
				screen.getByText("Showing 101 to 105 of 105 results")
			).toBeInTheDocument();
		});

		it("should show correct info for last page with exact results", () => {
			render(
				<Pagination
					currentPage={10}
					totalItems={100}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);

			expect(
				screen.getByText("Showing 91 to 100 of 100 results")
			).toBeInTheDocument();
		});

		it('should show singular "result" for single item', () => {
			render(
				<Pagination
					currentPage={1}
					totalItems={1}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);

			expect(screen.getByText("Showing 1 result")).toBeInTheDocument();
		});
	});

	describe("edge cases", () => {
		it("should return null when totalItems is 0", () => {
			const { container } = render(
				<Pagination
					currentPage={1}
					totalItems={0}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);

			expect(container.firstChild).toBeNull();
		});

		it("should show only info text when totalPages is 1 and showInfo is true", () => {
			render(
				<Pagination
					currentPage={1}
					totalItems={5}
					itemsPerPage={10}
					onPageChange={jest.fn()}
					showInfo={true}
				/>
			);

			expect(screen.getByText("Showing 5 results")).toBeInTheDocument();
			expect(
				screen.queryByTestId("flowbite-pagination")
			).not.toBeInTheDocument();
		});

		it("should return null when totalPages is 1 and showInfo is false", () => {
			const { container } = render(
				<Pagination
					currentPage={1}
					totalItems={5}
					itemsPerPage={10}
					onPageChange={jest.fn()}
					showInfo={false}
				/>
			);

			expect(container.firstChild).toBeNull();
		});

		it("should handle single item correctly", () => {
			render(
				<Pagination
					currentPage={1}
					totalItems={1}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);

			expect(screen.getByText("Showing 1 result")).toBeInTheDocument();
		});

		it("should handle large numbers correctly", () => {
			render(
				<Pagination
					currentPage={500}
					totalItems={10000}
					itemsPerPage={20}
					onPageChange={jest.fn()}
				/>
			);

			expect(
				screen.getByText("Showing 9981 to 10000 of 10000 results")
			).toBeInTheDocument();
		});
	});

	describe("pagination component props", () => {
		it("should pass correct props to FlowbitePagination", () => {
			render(
				<Pagination
					currentPage={3}
					totalItems={100}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);

			expect(screen.getByTestId("current-page")).toHaveTextContent("3");
			expect(screen.getByTestId("total-pages")).toHaveTextContent("10"); // Math.ceil(100/10)
		});

		it("should calculate totalPages correctly for non-exact division", () => {
			render(
				<Pagination
					currentPage={1}
					totalItems={95}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);

			expect(screen.getByTestId("total-pages")).toHaveTextContent("10"); // Math.ceil(95/10)
		});

		it("should calculate totalPages correctly for exact division", () => {
			render(
				<Pagination
					currentPage={1}
					totalItems={100}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);

			expect(screen.getByTestId("total-pages")).toHaveTextContent("10");
		});
	});

	describe("user interactions", () => {
		it("should call onPageChange when next button is clicked", async () => {
			const user = userEvent.setup();
			const mockOnPageChange = jest.fn();

			render(
				<Pagination
					currentPage={3}
					totalItems={100}
					itemsPerPage={10}
					onPageChange={mockOnPageChange}
				/>
			);

			const nextButton = screen.getByTestId("next-button");
			await user.click(nextButton);

			expect(mockOnPageChange).toHaveBeenCalledWith(4);
		});

		it("should call onPageChange when previous button is clicked", async () => {
			const user = userEvent.setup();
			const mockOnPageChange = jest.fn();

			render(
				<Pagination
					currentPage={3}
					totalItems={100}
					itemsPerPage={10}
					onPageChange={mockOnPageChange}
				/>
			);

			const prevButton = screen.getByTestId("prev-button");
			await user.click(prevButton);

			expect(mockOnPageChange).toHaveBeenCalledWith(2);
		});

		it("should disable previous button on first page", () => {
			render(
				<Pagination
					currentPage={1}
					totalItems={100}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);

			const prevButton = screen.getByTestId("prev-button");
			expect(prevButton).toBeDisabled();
		});

		it("should disable next button on last page", () => {
			render(
				<Pagination
					currentPage={10}
					totalItems={100}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);

			const nextButton = screen.getByTestId("next-button");
			expect(nextButton).toBeDisabled();
		});
	});

	describe("responsive layout", () => {
		it("should have responsive flex classes", () => {
			const { container } = render(<Pagination {...defaultProps} />);
			const paginationWrapper = container.firstChild;

			expect(paginationWrapper).toHaveClass("flex", "flex-col", "sm:flex-row");
		});

		it("should have proper spacing classes", () => {
			const { container } = render(<Pagination {...defaultProps} />);
			const paginationWrapper = container.firstChild;

			expect(paginationWrapper).toHaveClass(
				"items-center",
				"justify-between",
				"gap-4",
				"py-4"
			);
		});
	});

	describe("accessibility", () => {
		it("should have proper text content for screen readers", () => {
			render(<Pagination {...defaultProps} />);

			const infoText = screen.getByText("Showing 1 to 10 of 100 results");
			expect(infoText).toBeInTheDocument();
		});

		it("should maintain focus management through pagination component", () => {
			render(<Pagination {...defaultProps} />);

			const nextButton = screen.getByTestId("next-button");
			const prevButton = screen.getByTestId("prev-button");

			expect(nextButton).toBeInTheDocument();
			expect(prevButton).toBeInTheDocument();
		});
	});

	describe("different itemsPerPage values", () => {
		it("should handle itemsPerPage of 1", () => {
			render(
				<Pagination
					currentPage={50}
					totalItems={100}
					itemsPerPage={1}
					onPageChange={jest.fn()}
				/>
			);

			expect(
				screen.getByText("Showing 50 to 50 of 100 results")
			).toBeInTheDocument();
			expect(screen.getByTestId("total-pages")).toHaveTextContent("100");
		});

		it("should handle large itemsPerPage", () => {
			render(
				<Pagination
					currentPage={1}
					totalItems={100}
					itemsPerPage={50}
					onPageChange={jest.fn()}
				/>
			);

			expect(
				screen.getByText("Showing 1 to 50 of 100 results")
			).toBeInTheDocument();
			expect(screen.getByTestId("total-pages")).toHaveTextContent("2");
		});

		it("should handle itemsPerPage larger than totalItems", () => {
			render(
				<Pagination
					currentPage={1}
					totalItems={5}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);

			expect(screen.getByText("Showing 5 results")).toBeInTheDocument();
		});
	});

	describe("component integration", () => {
		it("should re-render correctly when props change", () => {
			const { rerender } = render(
				<Pagination
					currentPage={1}
					totalItems={50}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);

			expect(
				screen.getByText("Showing 1 to 10 of 50 results")
			).toBeInTheDocument();

			rerender(
				<Pagination
					currentPage={2}
					totalItems={100}
					itemsPerPage={20}
					onPageChange={jest.fn()}
				/>
			);

			expect(
				screen.getByText("Showing 21 to 40 of 100 results")
			).toBeInTheDocument();
		});

		it("should handle rapid prop changes", () => {
			const { rerender } = render(
				<Pagination
					currentPage={1}
					totalItems={10}
					itemsPerPage={5}
					onPageChange={jest.fn()}
				/>
			);

			// Multiple rapid changes
			rerender(
				<Pagination
					currentPage={2}
					totalItems={20}
					itemsPerPage={5}
					onPageChange={jest.fn()}
				/>
			);
			rerender(
				<Pagination
					currentPage={3}
					totalItems={30}
					itemsPerPage={10}
					onPageChange={jest.fn()}
				/>
			);
			rerender(
				<Pagination
					currentPage={1}
					totalItems={100}
					itemsPerPage={25}
					onPageChange={jest.fn()}
				/>
			);

			expect(
				screen.getByText("Showing 1 to 25 of 100 results")
			).toBeInTheDocument();
		});
	});
});
