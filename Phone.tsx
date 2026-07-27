import * as React from 'react';

export interface PhoneProps {
	children?: React.ReactNode;
	className?: string;
	color?: PhoneColor;
	shadow?: boolean;
}

export type PhoneColor = 'black' | 'orange';

const phoneColorClasses: Record<
	PhoneColor,
	{
		antennaHorizontal: string;
		antennaVertical: string;
		button: string;
		edgeBorder: string;
		frame: string;
		frameBorder?: string;
		frameHighlight: string;
	}
> = {
	black: {
		antennaHorizontal: 'bg-linear-to-r from-[#F9F9F9] to-[#E4E4E3]/54',
		antennaVertical: 'bg-linear-to-b from-[#F9F9F9] to-[#E4E4E3]/54',
		button: 'bg-[#8F8F8A]',
		edgeBorder: 'border-neutral-100',
		frame: 'bg-linear-to-b from-[#292826] via-[#232220] to-[#292826]',
		frameHighlight: 'bg-linear-to-b from-white/25 to-transparent',
	},
	orange: {
		antennaHorizontal: 'bg-[#7C7C7C]/30 mix-blend-screen',
		antennaVertical: 'bg-[#7C7C7C]/30 mix-blend-screen',
		button: 'bg-[#C46A44]',
		edgeBorder: 'border-[#CE4C1B]',
		frame: 'bg-black',
		frameBorder: 'border-4 border-[#F08437]',
		frameHighlight: 'bg-transparent',
	},
};

export const Phone = ({
	children,
	className,
	color = 'black',
	shadow = true,
}: PhoneProps) => {
	const colorClasses = phoneColorClasses[color];
	const rootClassName = [
		'relative isolate min-h-[880px] w-[426px] rounded-[76px] py-0.5',
		colorClasses.frame,
		'origin-top scale-[0.70] sm:scale-75 md:scale-90 lg:scale-100',
		shadow &&
			'shadow-[-302px_491px_161px_0_rgba(17,18,7,0.00),-194px_314px_148px_0_rgba(17,18,7,0.01),-109px_177px_125px_0_rgba(17,18,7,0.05),-48px_79px_92px_0_rgba(17,18,7,0.09),-12px_20px_51px_0_rgba(17,18,7,0.10)]',
		className,
	]
		.filter(Boolean)
		.join(' ');

	return (
		<div className={rootClassName}>
			{colorClasses.frameBorder && (
				<div
					className={`pointer-events-none absolute inset-[2px] z-2 rounded-[74px] ${colorClasses.frameBorder}`}
				/>
			)}
			<div
				className={`absolute top-px left-0 z-2 h-[calc(100%-2px)] w-full rounded-[74px] border ${colorClasses.edgeBorder}`}
			/>
			{color === 'orange' && (
				<>
					<div className="pointer-events-none absolute inset-[2px] z-2 rounded-[73px] opacity-90 blur-[0.5px] [outline:2px_solid_#ED5700] [outline-offset:-1px]" />
					<div className="pointer-events-none absolute inset-[8px] z-2 rounded-[68px] opacity-80 blur-[0.5px] [outline:1px_solid_#C46A44]" />
				</>
			)}

			{/* Tabs */}
			{/* Top tabs */}
			<div
				className={`absolute top-0 right-[100px] z-1 h-1.5 w-[5px] ${colorClasses.antennaVertical}`}
			/>
			<div
				className={`absolute top-[91px] right-px z-1 size-[5px] ${colorClasses.antennaHorizontal}`}
			/>
			<div
				className={`absolute top-[91px] left-px z-1 size-[5px] ${colorClasses.antennaHorizontal}`}
			/>

			{/* Bottom tabs */}
			<div
				className={`absolute top-[789px] left-px z-1 size-[5px] ${colorClasses.antennaHorizontal}`}
			/>
			<div
				className={`absolute top-[789px] right-px z-1 size-[5px] ${colorClasses.antennaHorizontal}`}
			/>
			<div
				className={`absolute bottom-0 left-[100px] z-1 h-1.5 w-[5px] ${colorClasses.antennaVertical}`}
			/>

			{/* Buttons */}
			<div
				className={`absolute top-[172px] -left-[3px] isolate z-1 h-[32px] w-[3px] rounded-l-[1.75px] ${colorClasses.button}`}
			>
				<div className="absolute top-0 left-0 z-1 h-full w-full rounded-l-[1.75px] border-l-[0.2px] border-black bg-linear-to-r from-black/35 from-22% to-transparent" />
				<div className="absolute top-0 left-0 z-0 h-full w-full rounded-l-[1.75px] bg-linear-to-b from-transparent via-white/75 via-12% to-transparent to-23%" />
				<div className="absolute bottom-0 left-0 z-0 h-full w-full rounded-l-[1.75px] bg-linear-to-t from-transparent via-white/75 via-12% to-transparent to-23%" />
				<div className="absolute bottom-0 left-0 z-0 h-full w-full rounded-l-[1.75px] bg-linear-to-t from-transparent via-black/25 via-25% to-transparent to-50%" />
			</div>

			<div
				className={`absolute top-[236px] -left-[3px] isolate z-1 h-[65px] w-[3px] rounded-l-[1.75px] ${colorClasses.button}`}
			>
				<div className="absolute top-0 left-0 z-1 h-full w-full rounded-l-[1.75px] border-l-[0.2px] border-black bg-linear-to-r from-black/35 from-22% to-transparent" />
				<div className="absolute top-0 left-0 z-0 h-full w-full rounded-l-[1.75px] bg-linear-to-b from-transparent via-white/75 via-12% to-transparent to-23%" />
				<div className="absolute bottom-0 left-0 z-0 h-full w-full rounded-l-[1.75px] bg-linear-to-t from-transparent via-white/75 via-12% to-transparent to-23%" />
				<div className="absolute bottom-0 left-0 z-0 h-full w-full rounded-l-[1.75px] bg-linear-to-t from-transparent via-black/25 via-25% to-transparent to-50%" />
			</div>

			<div
				className={`absolute top-[320px] -left-[3px] isolate z-1 h-[65px] w-[3px] rounded-l-[1.75px] ${colorClasses.button}`}
			>
				<div className="absolute top-0 left-0 z-1 h-full w-full rounded-l-[1.75px] border-l-[0.2px] border-black bg-linear-to-r from-black/35 from-22% to-transparent" />
				<div className="absolute top-0 left-0 z-0 h-full w-full rounded-l-[1.75px] bg-linear-to-b from-transparent via-white/75 via-12% to-transparent to-23%" />
				<div className="absolute bottom-0 left-0 z-0 h-full w-full rounded-l-[1.75px] bg-linear-to-t from-transparent via-white/75 via-12% to-transparent to-23%" />
				<div className="absolute bottom-0 left-0 z-0 h-full w-full rounded-l-[1.75px] bg-linear-to-t from-transparent via-black/25 via-25% to-transparent to-50%" />
			</div>

			<div
				className={`absolute top-[281px] -right-[3px] isolate z-1 h-[104px] w-[3px] rounded-r-[1.75px] ${colorClasses.button}`}
			>
				<div className="absolute top-0 left-0 z-1 h-full w-full rounded-r-[1.75px] border-r-[0.2px] border-black bg-linear-to-r from-black/35 from-22% to-transparent" />
				<div className="absolute top-0 left-0 z-0 h-full w-full rounded-r-[1.75px] bg-linear-to-b from-transparent via-white/75 via-12% to-transparent to-23%" />
				<div className="absolute bottom-0 left-0 z-0 h-full w-full rounded-r-[1.75px] bg-linear-to-t from-transparent via-white/75 via-12% to-transparent to-23%" />
				<div className="absolute bottom-0 left-0 z-0 h-full w-full rounded-r-[1.75px] bg-linear-to-t from-transparent via-black/25 via-25% to-transparent to-50%" />
			</div>

			<div
				className={`absolute top-px left-px z-0 h-full w-[calc(100%-2px)] rounded-[75px] blur-[1px] ${colorClasses.frameHighlight}`}
			/>

			<div className="absolute top-[5px] left-[5px] z-1 flex h-[calc(100%-10px)] w-[calc(100%-10px)] flex-col items-center justify-center overflow-clip rounded-[70px] bg-black p-3">
				<div className="relative isolate h-full w-full overflow-clip rounded-[59px]">
					{/* Dynamic island */}
					<div className="absolute top-[14px] left-1/2 isolate z-1 h-[36px] w-[127px] -translate-x-1/2 rounded-full bg-black">
						<div className="absolute top-1/2 right-2.5 isolate size-4.5 -translate-y-1/2 rounded-full bg-black">
							<Lens className="absolute top-[0.5px] left-[0.5px] size-[18px]" />
						</div>
					</div>

					<div className="z-0 h-full w-full">{children}</div>
				</div>
			</div>
		</div>
	);
};

const Lens = ({ className }: { className?: string }) => {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="11"
			height="11"
			viewBox="0 0 11 11"
			fill="none"
			className={className}
		>
			<path
				d="M5.15106 0.160828C7.90987 0.160828 10.1412 2.43907 10.1413 5.24286C10.1413 8.04675 7.90994 10.3249 5.15106 10.3249C2.39226 10.3248 0.160828 8.04669 0.160828 5.24286C0.160944 2.43913 2.39233 0.16092 5.15106 0.160828Z"
				fill="url(#paint0_radial_3_4)"
			/>
			<g clipPath="url(#paint1_angular_3_4_clip_path)" data-figma-skip-parse="true">
				<g transform="matrix(0 0.00492112 -0.00482927 0 5.15123 5.24308)">
					<foreignObject x="-1066.67" y="-1066.67" width="2133.33" height="2133.33">
						<div
							style={{
								background:
									'conic-gradient(from 90deg,rgba(0, 0, 0, 0) 0deg,rgba(0, 0, 0, 0) 148.125deg,rgba(0, 0, 0, 1) 183.75deg,rgba(0, 0, 0, 0) 294.375deg,rgba(0, 0, 0, 0) 360deg)',
								height: '100%',
								width: '100%',
								opacity: 1,
							}}
						></div>
					</foreignObject>
				</g>
			</g>
			<path
				d="M5.15106 0.160828C7.90987 0.160828 10.1412 2.43907 10.1413 5.24286C10.1413 8.04675 7.90994 10.3249 5.15106 10.3249C2.39226 10.3248 0.160828 8.04669 0.160828 5.24286C0.160944 2.43913 2.39233 0.16092 5.15106 0.160828Z"
				data-figma-gradient-fill='{"type":"GRADIENT_ANGULAR","stops":[{"color":{"r":0.0,"g":0.0,"b":0.0,"a":0.0},"position":0.41145834326744080},{"color":{"r":0.0,"g":0.0,"b":0.0,"a":1.0},"position":0.51041668653488159},{"color":{"r":0.0,"g":0.0,"b":0.0,"a":0.0},"position":0.81770831346511841}],"stopsVar":[],"transform":{"m00":5.9141492091542396e-16,"m01":-9.6585378646850586,"m02":9.9804983139038086,"m10":9.8422346115112305,"m11":6.0266309493848744e-16,"m12":0.321960449218750},"opacity":1.0,"blendMode":"NORMAL","visible":true}'
			/>
			<g clipPath="url(#paint2_angular_3_4_clip_path)" data-figma-skip-parse="true">
				<g transform="matrix(0 0.00492112 -0.00482927 0 5.15123 5.24308)">
					<foreignObject x="-1066.67" y="-1066.67" width="2133.33" height="2133.33">
						<div
							style={{
								background:
									'conic-gradient(from 90deg,rgba(0, 0, 0, 1) 0deg,rgba(0, 0, 0, 0) 60deg,rgba(0, 0, 0, 0) 318.75deg,rgba(0, 0, 0, 1) 360deg)',
								height: '100%',
								width: '100%',
								opacity: 1,
							}}
						></div>
					</foreignObject>
				</g>
			</g>
			<path
				d="M5.15106 0.160828C7.90987 0.160828 10.1412 2.43907 10.1413 5.24286C10.1413 8.04675 7.90994 10.3249 5.15106 10.3249C2.39226 10.3248 0.160828 8.04669 0.160828 5.24286C0.160944 2.43913 2.39233 0.16092 5.15106 0.160828Z"
				data-figma-gradient-fill='{"type":"GRADIENT_ANGULAR","stops":[{"color":{"r":0.0,"g":0.0,"b":0.0,"a":1.0},"position":0.0},{"color":{"r":0.0,"g":0.0,"b":0.0,"a":0.0},"position":0.16666667163372040},{"color":{"r":0.0,"g":0.0,"b":0.0,"a":0.0},"position":0.88541668653488159}],"stopsVar":[],"transform":{"m00":5.9141492091542396e-16,"m01":-9.6585378646850586,"m02":9.9804983139038086,"m10":9.8422346115112305,"m11":6.0266309493848744e-16,"m12":0.321960449218750},"opacity":1.0,"blendMode":"NORMAL","visible":true}'
			/>
			<path
				d="M5.15106 0.160828C7.90987 0.160828 10.1412 2.43907 10.1413 5.24286C10.1413 8.04675 7.90994 10.3249 5.15106 10.3249C2.39226 10.3248 0.160828 8.04669 0.160828 5.24286C0.160944 2.43913 2.39233 0.16092 5.15106 0.160828Z"
				stroke="#080F21"
				strokeWidth="0.321951"
			/>
			<defs>
				<clipPath id="paint1_angular_3_4_clip_path">
					<path d="M5.15106 0.160828C7.90987 0.160828 10.1412 2.43907 10.1413 5.24286C10.1413 8.04675 7.90994 10.3249 5.15106 10.3249C2.39226 10.3248 0.160828 8.04669 0.160828 5.24286C0.160944 2.43913 2.39233 0.16092 5.15106 0.160828Z" />
				</clipPath>
				<clipPath id="paint2_angular_3_4_clip_path">
					<path d="M5.15106 0.160828C7.90987 0.160828 10.1412 2.43907 10.1413 5.24286C10.1413 8.04675 7.90994 10.3249 5.15106 10.3249C2.39226 10.3248 0.160828 8.04669 0.160828 5.24286C0.160944 2.43913 2.39233 0.16092 5.15106 0.160828Z" />
				</clipPath>
				<radialGradient
					id="paint0_radial_3_4"
					cx="0"
					cy="0"
					r="1"
					gradientUnits="userSpaceOnUse"
					gradientTransform="translate(5.15123 5.24308) rotate(90) scale(4.92112 4.82927)"
				>
					<stop offset="0.213542" />
					<stop offset="0.270833" stopColor="#081A32" />
					<stop offset="0.395833" stopColor="#1F3A58" />
					<stop offset="0.515625" stopColor="#375F90" />
					<stop offset="0.713542" stopColor="#274871" />
					<stop offset="0.916667" stopColor="#0D1528" />
				</radialGradient>
			</defs>
		</svg>
	);
};
