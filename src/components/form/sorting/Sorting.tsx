"use client";
import React, { useState, useRef, useEffect } from "react";
import { HiChevronDown, HiCheck } from "react-icons/hi";
import {
	SortOption,
	SortDirection,
	SimpleSortingProps,
} from "../../../types/sorting";

const Sorting: React.FC<SimpleSortingProps> = ({
	options,
	currentSort,
	onSortChange,
	className = "",
	placeholder = "Sort by...",
	disabled = false,
}) => {
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setIsOpen(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const handleOptionClick = (option: SortOption) => {
		if (option.value === currentSort.sortBy) {
			const newDirection: SortDirection =
				currentSort.direction === "asc" ? "desc" : "asc";
			onSortChange(option.value, newDirection);
		} else {
			onSortChange(option.value, "asc");
		}
		setIsOpen(false);
	};

	const handleClear = () => {
		onSortChange("", null);
		setIsOpen(false);
	};

	const getCurrentDisplay = () => {
		if (!currentSort.sortBy) return placeholder;
		const option = options.find((opt) => opt.value === currentSort.sortBy);
		const direction =
			currentSort.direction === "asc"
				? " ↑"
				: currentSort.direction === "desc"
				? " ↓"
				: "";
		return `${option?.label || ""}${direction}`;
	};

	return (
		<div className={`relative ${className}`} ref={dropdownRef}>
			{/* Sort Button */}
			<button
				type="button"
				onClick={() => setIsOpen(!isOpen)}
				disabled={disabled}
				className={`
                    w-full px-4 py-2 text-left bg-white border border-gray-300 rounded-lg
                    shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 
                    focus:ring-blue-500 focus:border-blue-500 transition-all duration-200
                    flex items-center justify-between
                    ${
											disabled
												? "opacity-50 cursor-not-allowed"
												: "cursor-pointer"
										}
                    ${isOpen ? "ring-2 ring-blue-500 border-blue-500" : ""}
                `}>
				<span
					className={currentSort.sortBy ? "text-gray-900" : "text-gray-500"}>
					{getCurrentDisplay()}
				</span>
				<HiChevronDown
					className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
						isOpen ? "rotate-180" : ""
					}`}
				/>
			</button>

			{/* Dropdown Menu */}
			{isOpen && (
				<div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
					<div className="py-1">
						{/* Clear option */}
						{currentSort.sortBy && (
							<>
								<button
									type="button"
									onClick={handleClear}
									className="w-full px-4 py-2 text-left text-gray-500 hover:bg-gray-50 flex items-center justify-between">
									<span>Clear sorting</span>
								</button>
								<div className="border-t border-gray-100" />
							</>
						)}

						{/* Sort options */}
						{options.map((option) => {
							const isSelected = option.value === currentSort.sortBy;
							const direction = isSelected ? currentSort.direction : null;

							return (
								<button
									key={option.value}
									type="button"
									onClick={() => handleOptionClick(option)}
									className={`
                                        w-full px-4 py-2 text-left hover:bg-blue-50 flex items-center justify-between
                                        ${
																					isSelected
																						? "bg-blue-50 text-blue-700"
																						: "text-gray-700"
																				}
                                    `}>
									<div>
										<div className="font-medium">{option.label}</div>
										{option.description && (
											<div className="text-xs text-gray-500 mt-1">
												{option.description}
											</div>
										)}
									</div>
									<div className="flex items-center gap-1">
										{isSelected && (
											<HiCheck className="w-4 h-4 text-blue-600" />
										)}
										{isSelected && direction && (
											<span className="text-sm text-blue-600">
												{direction === "asc" ? "↑" : "↓"}
											</span>
										)}
									</div>
								</button>
							);
						})}
					</div>
				</div>
			)}
		</div>
	);
};
export default Sorting;
