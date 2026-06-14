'use client';

import React from 'react';
import { Send, MessageSquare, MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';
import Container from './Container';

interface FooterProps {
  contacts: {
    address: string;
    phone: string;
    telegram: string;
    vk: string;
    email: string;
    workingHours: string;
  };
}

export default function Footer({ contacts }: FooterProps) {
	const handleScrollToTop = (e: React.MouseEvent) => {
		e.preventDefault()
		window.scrollTo({ top: 0, behavior: "smooth" })
	}

	const navToSection = (
		e: React.MouseEvent<HTMLAnchorElement>,
		href: string,
	) => {
		e.preventDefault()
		const target = document.querySelector(href)
		if (target) {
			const offset = 80
			const pos =
				target.getBoundingClientRect().top + window.pageYOffset - offset
			window.scrollTo({ top: pos, behavior: "smooth" })
		}
	}

	return (
		<footer className='bg-gray-900 text-gray-400 py-16 font-sans relative overflow-hidden'>
			{/* Visual top border line */}
			<div className='absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-green-500 via-amber-500 to-red-500' />

			<Container>
				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10'>
					{/* Column 1: Brand details */}
					<div className='lg:col-span-4 space-y-5'>
						<a
							href='#'
							onClick={handleScrollToTop}
							className='flex items-center gap-2 font-black text-2xl text-white tracking-tight'>
							<span role='img' aria-label='Jungle'>
								🦁
							</span>
							<span>Джуманджи</span>
						</a>
						<p className='text-sm text-gray-400 leading-relaxed max-w-sm'>
							Интерактивный развлекательный центр для всей семьи. Помогаем
							родителям дарить детям искреннее счастье. Лучшие детские дни
							рождения в Донецке!
						</p>
						<div className='flex gap-2.5'>
							{/* VK Button */}
							<a
								href={`https://${contacts.vk}`}
								target='_blank'
								rel='noopener noreferrer'
								className='w-10 h-10 bg-gray-800 hover:bg-green-600 hover:text-white rounded-xl flex items-center justify-center transition cursor-pointer'
								aria-label='ВКонтакте'>
								<MessageSquare className='w-5 h-5 fill-current' />
							</a>
							{/* Telegram Button */}
							<a
								href={`https://t.me/${contacts.telegram.replace("@", "")}`}
								target='_blank'
								rel='noopener noreferrer'
								className='w-10 h-10 bg-gray-800 hover:bg-green-600 hover:text-white rounded-xl flex items-center justify-center transition cursor-pointer'
								aria-label='Telegram'>
								<Send className='w-5 h-5 fill-current' />
							</a>
						</div>
					</div>

					{/* Column 2: Navigation Links */}
					<div className='lg:col-span-3 space-y-4'>
						<h4 className='text-white font-extrabold text-sm uppercase tracking-wider'>
							Навигация
						</h4>
						<ul className='space-y-2.5 text-sm'>
							<li>
								<a
									href='#about'
									onClick={(e) => navToSection(e, "#about")}
									className='hover:text-amber-500 transition'>
									О нас
								</a>
							</li>
							<li>
								<a
									href='#services'
									onClick={(e) => navToSection(e, "#services")}
									className='hover:text-amber-500 transition'>
									Услуги и цены
								</a>
							</li>
							<li>
								<a
									href='#news'
									onClick={(e) => navToSection(e, "#news")}
									className='hover:text-amber-500 transition'>
									Новости блога
								</a>
							</li>
							<li>
								<a
									href='#gallery'
									onClick={(e) => navToSection(e, "#gallery")}
									className='hover:text-amber-500 transition'>
									Фотогалерея
								</a>
							</li>
							<li>
								<a
									href='#reviews'
									onClick={(e) => navToSection(e, "#reviews")}
									className='hover:text-amber-500 transition'>
									Отзывы родителей
								</a>
							</li>
						</ul>
					</div>

					{/* Column 3: Contact quick review */}
					<div className='lg:col-span-5 space-y-4'>
						<h4 className='text-white font-extrabold text-sm uppercase tracking-wider'>
							Контакты центра
						</h4>
						<ul className='space-y-4 text-sm'>
							<li className='flex gap-2.5 items-start'>
								<MapPin className='w-4 h-4 text-green-500 shrink-0 mt-0.5' />
								<span className='leading-relaxed select-text'>
									{contacts.address}
								</span>
							</li>
							<li className='flex gap-2.5 items-center'>
								<Phone className='w-4 h-4 text-amber-500 shrink-0' />
								<a
									href={`tel:${contacts.phone}`}
									className='hover:text-white transition select-text font-bold text-gray-300'>
									{contacts.phone}
								</a>
							</li>
							<li className='flex gap-2.5 items-center'>
								<Clock className='w-4 h-4 text-green-500 shrink-0' />
								<span className='select-text'>{contacts.workingHours}</span>
							</li>
							{contacts.email && (
								<li className='flex gap-2.5 items-center'>
									<Mail className='w-4 h-4 text-green-500 shrink-0' />
									<a
										href={`mailto:${contacts.email}`}
										className='hover:text-white transition select-text'>
										{contacts.email}
									</a>
								</li>
							)}
						</ul>
					</div>
				</div>

				{/* Bottom Sub-footer */}
				<div className='border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs'>
					<p className='text-center md:text-left select-none'>
						&copy; {new Date().getFullYear()} Детский развлекательный центр
						«Джуманджи» (г. Харцызск, ДНР). Все права защищены.
					</p>
					<div className='flex items-center gap-1.5 text-gray-500 select-none'>
						<ShieldCheck className='w-4 h-4 text-green-600' />
						<span>Безопасная игровая зона сертифицирована</span>
					</div>
				</div>
				<div className='flex justify-center item-bottom sm:justify-right w-full mt-4'>
					<a
						href={`https://t.me/@ITVash`}
						target='_blank'
						rel='noopener noreferrer'
						className=' p-2  hover:text-white rounded-xl flex items-center justify-center transition cursor-pointer text-sm'
						aria-label='Telegram'>
						@Powered by ITVash
					</a>
				</div>
			</Container>
		</footer>
	)
}



