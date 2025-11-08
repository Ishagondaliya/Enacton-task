import React, { useState } from "react";
import Image from "next/image";
import { SpaceXLaunch } from "@/types/launches";
import Link from "next/link";

interface CardProps {
	launch: SpaceXLaunch;
}

const Card: React.FC<CardProps> = ({ launch }) => {
	const [isExpanded, setIsExpanded] = useState(false);

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric",
		});
	};

	const getStatusBadge = () => {
		if (launch.upcoming) {
			return {
				text: "Upcoming",
				className: "bg-yellow-100 text-yellow-800 border-yellow-300",
			};
		} else if (launch.launch_success === true) {
			return {
				text: "Success",
				className: "bg-green-100 text-green-800 border-green-300",
			};
		} else if (launch.launch_success === false) {
			return {
				text: "Failed",
				className: "bg-red-100 text-red-800 border-red-300",
			};
		} else {
			return {
				text: "Unknown",
				className: "bg-gray-100 text-gray-800 border-gray-300",
			};
		}
	};

	const statusBadge = getStatusBadge();

	return (
		<div
			className={`bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 overflow-hidden ${
				isExpanded ? "ring-2 ring-blue-500" : ""
			}`}>
			<div className="relative h-48 bg-gradient-to-br from-blue-900 to-black flex items-center justify-center overflow-hidden">
				{launch.links.mission_patch ? (
					<Image
						src={launch.links.mission_patch}
						alt={`${launch.mission_name} mission patch`}
						width={128}
						height={128}
						className="max-w-32 max-h-32 object-contain"
						onError={(e) => {
							(e.target as HTMLImageElement).style.display = "none";
						}}
					/>
				) : (
					<div className="text-white text-center">
						<div className="w-20 h-20 mx-auto mb-3 bg-white/10 rounded-full flex items-center justify-center">
							<svg
								className="w-10 h-10 text-white/70"
								fill="currentColor"
								viewBox="0 0 20 20"
								xmlns="http://www.w3.org/2000/svg">
								<path
									fillRule="evenodd"
									d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
									clipRule="evenodd"
								/>
							</svg>
						</div>
						<p className="text-sm font-medium">Mission Patch</p>
					</div>
				)}

				<div className="absolute top-3 right-3">
					<span
						className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusBadge.className}`}>
						{statusBadge.text}
					</span>
				</div>
			</div>

			<div className="p-6">
				<div className="mb-3">
					<h3 className="text-xl font-bold text-gray-900 mb-1 line-clamp-1">
						{launch.mission_name}
					</h3>
					<p className="text-sm text-gray-500">
						Flight #{launch.flight_number}
					</p>
				</div>

				<div className="space-y-2 mb-4">
					<div className="flex items-center justify-between">
						<span className="text-sm text-gray-600">Date:</span>
						<span className="text-sm font-medium text-gray-900">
							{formatDate(launch.launch_date_utc)}
						</span>
					</div>

					<div className="flex items-center justify-between">
						<span className="text-sm text-gray-600">Rocket:</span>
						<span className="text-sm font-medium text-gray-900">
							{launch.rocket.rocket_name}
						</span>
					</div>

					<div className="flex items-center justify-between">
						<span className="text-sm text-gray-600">Site:</span>
						<span className="text-sm font-medium text-gray-900 text-right">
							{launch.launch_site.site_name}
						</span>
					</div>
					<div className="flex items-center justify-between">
						<span className="text-sm text-gray-600">Rocket Type:</span>
						<span className="text-sm font-medium text-gray-900 text-right">
							{launch.rocket.rocket_type}
						</span>
					</div>
				</div>

				{launch.details && (
					<div className="mb-4">
						<p
							className={`text-sm text-gray-700 leading-relaxed ${
								isExpanded ? "" : "line-clamp-3"
							}`}>
							{launch.details}
						</p>
						{launch.details.length > 150 && (
							<button
								onClick={() => setIsExpanded(!isExpanded)}
								className="text-blue-600 hover:text-blue-800 text-xs font-medium mt-1 transition-colors">
								{isExpanded ? "Show less" : "Read more"}
							</button>
						)}
					</div>
				)}

				<div className="flex gap-2 pt-2 border-t border-gray-100">
					{launch.links.video_link && (
						<Link
							href={launch.links.video_link}
							target="_blank"
							rel="noopener noreferrer"
							className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
							Watch
						</Link>
					)}

					{launch.links.wikipedia && (
						<Link
							href={`/launch/${launch.flight_number}`}
							rel="noopener noreferrer"
							className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors">
							Details
						</Link>
					)}
				</div>
			</div>
		</div>
	);
};

export default Card;
