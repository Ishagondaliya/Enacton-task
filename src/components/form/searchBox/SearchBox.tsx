import React from "react";
import { TextInput } from "flowbite-react";
import { HiSearch } from "react-icons/hi";

interface SearchBoxProps {
	placeholder?: string;
	onChange?: (value: string) => void;
	value?: string;
	className?: string;
	size?: "sm" | "md" | "lg";
	disabled?: boolean;
	autoFocus?: boolean;
	onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

const SearchBox: React.FC<SearchBoxProps> = ({
	placeholder = "Search...",
	onChange,
	value,
	className = "",
	size = "md",
	disabled = false,
	autoFocus = false,
	onKeyDown,
}) => {
	return (
		<div className={`relative ${className}`}>
			<TextInput
				type="text"
				placeholder={placeholder}
				value={value}
				onChange={(e) => onChange?.(e.target.value)}
				onKeyDown={onKeyDown}
				sizing={size}
				disabled={disabled}
				autoFocus={autoFocus}
				icon={HiSearch}
				color="white"
				className="w-full"
			/>
		</div>
	);
};

export default SearchBox;
