"use client";
import { useState } from "react";

const TestComponent = () => {
	const [settings, setSettings] = useState<any>({ items: [] });
	const [newItemValue, setNewItemValue] = useState("");

	function addItem() {
		console.log("addItem---------------------?>", newItemValue, settings);
		if (newItemValue.trim()) {
			setSettings((prev) => ({
				...prev,
				items: [...(prev.items || []), { id: Date.now(), value: newItemValue }],
			}));
			setNewItemValue("");
		}
	}

	function handleSave() {
		console.log("newItemValue---------------------?>", newItemValue, settings);
		
		if (newItemValue.trim()) {
			// Calculate what the new settings will be
			const newSettings = {
				...settings,
				items: [...(settings.items || []), { id: Date.now(), value: newItemValue }],
			};
			console.log("🚀 ~ Latest settings after save:", newSettings);
			
			// Update the state
			setSettings(newSettings);
			setNewItemValue("");
		}
	}
	console.log(
		"🚀 ~ Test ~ settingsereeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee:",
		settings
	);
	return (
		<div>
			{settings?.items?.map((item, index) => (
				<p key={item.id || index} className="text-sm ">
					{item.value}
				</p>
			))}
			<div className="flex items-center space-x-2">
				<input
					placeholder="Item value"
					value={newItemValue}
					onChange={(e) => setNewItemValue(e.target.value)}
					onKeyDown={(e) => {
						if (e.key === "Enter" && newItemValue.trim()) {
							e.preventDefault();
							addItem();
						}
					}}
					className="flex-1"
				/>
				<button
					type="submit"
					className="h-6 w-6 text-green-500 border rounded flex items-center justify-center"
					onClick={() => addItem()}>
					X
				</button>
			</div>
			<button onClick={handleSave}>Save</button>
		</div>
	);
};

export default TestComponent;
