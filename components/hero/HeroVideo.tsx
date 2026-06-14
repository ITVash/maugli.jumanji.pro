'use client';

import React from 'react';

export default function HeroVideo() {
	return (
		<div className='absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none'>
			{/* Fallback stylized jungle background with gradient overlay */}
			<div
				className='absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700'
				/* style={{
					backgroundImage: `url('https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1920&auto=format&fit=crop')`,
				}} */
			/>
			{/* Decorative dark overlay to focus text */}
			<div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80' />

			{/* High performance ambient video loop if browser supports it */}
			<video
				autoPlay
				src='./hero2.webm'
				loop
				muted
				playsInline
				className='object-cover w-full h-full brightness-[0.65]'>
				{/* <source src='./hero.webm' type='video/webm' /> */}
			</video>
			{/* <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover opacity-35 filter saturate-150 scale-105"
        poster="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1920"
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-sunlight-streaming-through-dense-jungle-foliage-41610-large.mp4" type="video/mp4" />
      </video> */}

			{/* Jungle atmospheric fog and light rays effect */}
			<div className='absolute inset-0 bg-radial-gradient from-transparent via-transparent to-green-950/25 pointer-events-none' />
		</div>
	)
}





