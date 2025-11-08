"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SpaceXLaunch } from "@/types/launches";

interface CardDetailProps {
	launch: SpaceXLaunch;
}

const CardDetail: React.FC<CardDetailProps> = ({ launch }) => {
	if (!launch) {
		return (
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<div className="text-center">
					<p>No launch data available</p>
				</div>
			</div>
		);
	}

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString("en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	const formatDateShort = (dateString: string) => {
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
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			{/* Header Section */}
			<div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
				<div className="relative h-64 sm:h-80 bg-gradient-to-br from-blue-900 via-purple-900 to-black">
					{/* Mission Patch */}
					<div className="absolute inset-0 flex items-center justify-center">
						{launch.links?.mission_patch ? (
							<Image
								src={launch.links.mission_patch}
								alt={`${launch.mission_name} mission patch`}
								width={200}
								height={200}
								className="max-w-48 max-h-48 object-contain"
							/>
						) : (
							<div className="text-white text-center">
								<div className="w-32 h-32 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center"></div>
								<p className="text-lg font-medium">Mission Patch</p>
							</div>
						)}
					</div>

					{/* Status Badge */}
					<div className="absolute top-6 right-6">
						<span
							className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium border ${statusBadge.className}`}>
							{statusBadge.text}
						</span>
					</div>

					{/* Flight Number */}
					<div className="absolute bottom-6 left-6">
						<span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/20 text-white border border-white/30">
							Flight #{launch.flight_number}
						</span>
					</div>
				</div>

				{/* Title Section */}
				<div className="px-6 py-6 sm:px-8">
					<h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
						{launch.mission_name}
					</h1>
					<p className="text-lg text-gray-600 mb-4">
						{formatDate(launch.launch_date_utc)}
					</p>
					{launch.details && (
						<p className="text-gray-700 leading-relaxed">{launch.details}</p>
					)}
				</div>
			</div>

			{/* Content Grid */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
				{/* Left Column - Main Information */}
				<div className="lg:col-span-2 space-y-8">
					{/* Mission Information */}
					<div className="bg-white rounded-lg shadow-md p-6">
						<h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
							Mission Information
						</h2>
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
							<div>
								<dt className="text-sm font-medium text-gray-500">
									Mission ID
								</dt>
								<dd className="text-sm text-gray-900">
									{launch.mission_id?.length > 0
										? launch.mission_id.join(", ")
										: "Not specified"}
								</dd>
							</div>
							<div>
								<dt className="text-sm font-medium text-gray-500">
									Launch Year
								</dt>
								<dd className="text-sm text-gray-900">{launch.launch_year}</dd>
							</div>
							<div>
								<dt className="text-sm font-medium text-gray-500">Tentative</dt>
								<dd className="text-sm text-gray-900">
									{launch.is_tentative ? "Yes" : "No"}
								</dd>
							</div>
							<div>
								<dt className="text-sm font-medium text-gray-500">TBD</dt>
								<dd className="text-sm text-gray-900">
									{launch.tbd ? "Yes" : "No"}
								</dd>
							</div>
							{launch.launch_window && (
								<div>
									<dt className="text-sm font-medium text-gray-500">
										Launch Window
									</dt>
									<dd className="text-sm text-gray-900">
										{launch.launch_window} seconds
									</dd>
								</div>
							)}
						</div>
					</div>

					{/* Rocket Information  */}
					{launch.rocket && (
						<div className="bg-white rounded-lg shadow-md p-6">
							<h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
								Rocket Details
							</h2>
							<div className="space-y-4">
								<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
									<div>
										<dt className="text-sm font-medium text-gray-500">Name</dt>
										<dd className="text-sm text-gray-900">
											{launch.rocket.rocket_name}
										</dd>
									</div>
									<div>
										<dt className="text-sm font-medium text-gray-500">Type</dt>
										<dd className="text-sm text-gray-900">
											{launch.rocket.rocket_type}
										</dd>
									</div>
									<div>
										<dt className="text-sm font-medium text-gray-500">ID</dt>
										<dd className="text-sm text-gray-900">
											{launch.rocket.rocket_id}
										</dd>
									</div>
								</div>

								{/* First Stage Cores  */}
								{launch.rocket.first_stage?.cores &&
									launch.rocket.first_stage.cores.length > 0 && (
										<div>
											<h3 className="text-lg font-semibold text-gray-900 mb-2">
												First Stage Cores
											</h3>
											<div className="space-y-2">
												{launch.rocket.first_stage.cores.map((core, index) => (
													<div
														key={index}
														className="bg-gray-50 p-3 rounded-md">
														<div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
															<div>
																<dt className="font-medium text-gray-500">
																	Serial
																</dt>
																<dd className="text-gray-900">
																	{core.core_serial || "N/A"}
																</dd>
															</div>
															<div>
																<dt className="font-medium text-gray-500">
																	Flight
																</dt>
																<dd className="text-gray-900">
																	{core.flight || "N/A"}
																</dd>
															</div>
															<div>
																<dt className="font-medium text-gray-500">
																	Reused
																</dt>
																<dd className="text-gray-900">
																	{core.reused === null
																		? "N/A"
																		: core.reused
																		? "Yes"
																		: "No"}
																</dd>
															</div>
															<div>
																<dt className="font-medium text-gray-500">
																	Landing
																</dt>
																<dd className="text-gray-900">
																	{core.land_success === true
																		? "Success"
																		: core.land_success === false
																		? "Failed"
																		: "N/A"}
																</dd>
															</div>
														</div>
													</div>
												))}
											</div>
										</div>
									)}

								{/* Fairings  */}
								{launch.rocket.fairings && (
									<div>
										<h3 className="text-lg font-semibold text-gray-900 mb-2">
											Fairings
										</h3>
										<div className="bg-gray-50 p-3 rounded-md">
											<div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
												<div>
													<dt className="font-medium text-gray-500">Reused</dt>
													<dd className="text-gray-900">
														{launch.rocket.fairings.reused === null
															? "N/A"
															: launch.rocket.fairings.reused
															? "Yes"
															: "No"}
													</dd>
												</div>
												<div>
													<dt className="font-medium text-gray-500">
														Recovery Attempted
													</dt>
													<dd className="text-gray-900">
														{launch.rocket.fairings.recovery_attempt === null
															? "N/A"
															: launch.rocket.fairings.recovery_attempt
															? "Yes"
															: "No"}
													</dd>
												</div>
												<div>
													<dt className="font-medium text-gray-500">
														Recovered
													</dt>
													<dd className="text-gray-900">
														{launch.rocket.fairings.recovered === null
															? "N/A"
															: launch.rocket.fairings.recovered
															? "Yes"
															: "No"}
													</dd>
												</div>
											</div>
										</div>
									</div>
								)}
							</div>
						</div>
					)}

					{/* Payloads  */}
					{launch.rocket?.second_stage?.payloads &&
						launch.rocket.second_stage.payloads.length > 0 && (
							<div className="bg-white rounded-lg shadow-md p-6">
								<h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
									Payloads
								</h2>
								<div className="space-y-4">
									{launch.rocket.second_stage.payloads.map((payload, index) => (
										<div key={index} className="bg-gray-50 p-4 rounded-md">
											<h3 className="font-semibold text-gray-900 mb-2">
												{payload.payload_id}
											</h3>
											<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-sm">
												<div>
													<dt className="font-medium text-gray-500">Type</dt>
													<dd className="text-gray-900">
														{payload.payload_type}
													</dd>
												</div>
												<div>
													<dt className="font-medium text-gray-500">
														Manufacturer
													</dt>
													<dd className="text-gray-900">
														{payload.manufacturer}
													</dd>
												</div>
												<div>
													<dt className="font-medium text-gray-500">
														Nationality
													</dt>
													<dd className="text-gray-900">
														{payload.nationality}
													</dd>
												</div>
												<div>
													<dt className="font-medium text-gray-500">Orbit</dt>
													<dd className="text-gray-900">{payload.orbit}</dd>
												</div>
												<div>
													<dt className="font-medium text-gray-500">
														Mass (kg)
													</dt>
													<dd className="text-gray-900">
														{payload.payload_mass_kg || "N/A"}
													</dd>
												</div>
												<div>
													<dt className="font-medium text-gray-500">
														Customers
													</dt>
													<dd className="text-gray-900">
														{payload.customers?.join(", ") || "N/A"}
													</dd>
												</div>
											</div>
										</div>
									))}
								</div>
							</div>
						)}
				</div>

				{/* Right Column - Quick Info & Links */}
				<div className="space-y-8">
					{/* Launch Site */}
					{launch.launch_site && (
						<div className="bg-white rounded-lg shadow-md p-6">
							<h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
								Launch Site
							</h2>
							<div className="space-y-2">
								<div>
									<dt className="text-sm font-medium text-gray-500">Name</dt>
									<dd className="text-sm text-gray-900">
										{launch.launch_site.site_name}
									</dd>
								</div>
								<div>
									<dt className="text-sm font-medium text-gray-500">
										Full Name
									</dt>
									<dd className="text-sm text-gray-900">
										{launch.launch_site.site_name_long}
									</dd>
								</div>
								<div>
									<dt className="text-sm font-medium text-gray-500">Site ID</dt>
									<dd className="text-sm text-gray-900">
										{launch.launch_site.site_id}
									</dd>
								</div>
							</div>
						</div>
					)}

					{/* Links & Resources */}
					{launch.links && (
						<div className="bg-white rounded-lg shadow-md p-6">
							<h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
								Links & Resources
							</h2>
							<div className="space-y-3">
								{launch.links.video_link && (
									<Link
										href={launch.links.video_link}
										target="_blank"
										rel="noopener noreferrer"
										className="flex items-center w-full px-4 py-3 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors">
										Watch Launch
									</Link>
								)}
								{launch.links.wikipedia && (
									<Link
										href={launch.links.wikipedia}
										target="_blank"
										rel="noopener noreferrer"
										className="flex items-center w-full px-4 py-3 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors">
										Wikipedia
									</Link>
								)}
								{launch.links.article_link && (
									<Link
										href={launch.links.article_link}
										target="_blank"
										rel="noopener noreferrer"
										className="flex items-center w-full px-4 py-3 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors">
										Article
									</Link>
								)}
								{launch.links.presskit && (
									<Link
										href={launch.links.presskit}
										target="_blank"
										rel="noopener noreferrer"
										className="flex items-center w-full px-4 py-3 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors">
										Press Kit
									</Link>
								)}
							</div>
						</div>
					)}

					{/* Additional Information */}
					<div className="bg-white rounded-lg shadow-md p-6">
						<h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
							Additional Info
						</h2>
						<div className="space-y-3 text-sm">
							<div className="flex justify-between">
								<dt className="font-medium text-gray-500">Ships</dt>
								<dd className="text-gray-900">
									{launch.ships?.length > 0 ? launch.ships.length : "None"}
								</dd>
							</div>
							{launch.static_fire_date_utc && (
								<div className="flex justify-between">
									<dt className="font-medium text-gray-500">Static Fire</dt>
									<dd className="text-gray-900">
										{formatDateShort(launch.static_fire_date_utc)}
									</dd>
								</div>
							)}
							<div className="flex justify-between">
								<dt className="font-medium text-gray-500">Last Updated</dt>
								<dd className="text-gray-900">
									{formatDateShort(launch.last_date_update)}
								</dd>
							</div>
						</div>
					</div>

					<Link
						href="/"
						className="inline-flex items-center px-6 py-3 text-base font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors">
						Go to Home
					</Link>
				</div>
			</div>
		</div>
	);
};

export default CardDetail;
