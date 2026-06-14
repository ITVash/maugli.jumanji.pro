'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Compass, Lock, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Container from './Container';
import Image from 'next/image';

interface HeaderProps {
  onOpenBooking: () => void;
  phone: string;
}

const NAV_LINKS = [
  { href: '#about', label: 'О нас' },
  { href: '#services', label: 'Услуги и цены' },
  { href: '#news', label: 'Новости' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Header({ onOpenBooking, phone }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    // Check if logged in as admin to show admin panel link in header
    const checkSession = async () => {
      try {
        const res = await fetch('/api/auth/session');
        const data = await res.json();
        if (data && data.authenticated) {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      } catch (err) {
        // fail silently
      }
    };

    window.addEventListener('scroll', handleScroll);
    checkSession();
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setIsAdmin(false);
    window.location.reload();
  };

  return (
		<>
			<header
				className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 font-sans ${
					scrolled
						? "bg-white/95 backdrop-blur-md shadow-md py-4 text-gray-800"
						: "bg-gradient-to-b from-black/60 to-transparent py-5 text-white"
				}`}>
				<Container className='flex items-center justify-between'>
					{/* Logo / Brand */}
					<a
						href='#'
						className='flex items-center gap-2 font-black text-2xl tracking-tight select-none cursor-pointer outline-none active:scale-98 transition transform duration-150'>
						<span role='img' aria-label='Jungle' className='text-3xl'>
							<Image
								src={"/logo.png"}
								width={140}
								height={120}
								alt='Джуманджи'
							/>
						</span>
						{/* <span className={scrolled ? 'text-green-600' : 'text-white'}>Джуманджи</span> */}
					</a>

					{/* Desktop Navigation Links */}
					<nav className='hidden lg:flex items-center gap-8 text-[15px] font-bold'>
						{NAV_LINKS.map((link) => (
							<a
								key={link.href}
								href={link.href}
								onClick={(e) => handleLinkClick(e, link.href)}
								className={`hover:text-amber-500 transition cursor-pointer select-none ${
									scrolled ? "text-gray-700" : "text-gray-100"
								}`}>
								{link.label}
							</a>
						))}

						{/* Show admin panel redirect if authenticated */}
						{isAdmin && (
							<a
								href='/admin'
								className='flex items-center gap-1.5 text-xs bg-amber-500/10 border border-amber-500/20 text-amber-600 px-2.5 py-1 rounded-full hover:bg-amber-500 hover:text-white transition'>
								<Lock className='w-3 h-3' /> Панель
							</a>
						)}
					</nav>

					{/* CTA & Mobile Controls */}
					<div className='flex items-center gap-4'>
						{/* Call button desk only */}
						<a
							href={`tel:${phone}`}
							className={`hidden md:flex items-center gap-1.5 font-bold text-sm hover:text-amber-500 transition cursor-pointer select-none ${
								scrolled ? "text-gray-700" : "text-gray-200"
							}`}>
							<Phone className='w-4 h-4 text-green-500' />
							<span>{phone}</span>
						</a>

						{/* Main Booking Button CTA */}
						<button
							onClick={onOpenBooking}
							className='px-5 py-2.5 hidden lg:block bg-green-600 hover:bg-green-700 text-white text-sm font-extrabold rounded-full shadow-md shadow-green-600/10 transform active:scale-98 transition cursor-pointer'>
							Забронировать 🌴
						</button>

						{/* Mobile Menu Hamburguer Trigger */}
						<button
							onClick={() => setIsOpen(!isOpen)}
							className='lg:hidden p-1.5 rounded-full hover:bg-gray-100 hover:text-gray-900 transition text-[#16A34A] cursor-pointer'
							aria-label='Переключить меню'>
							{isOpen ? (
								<X className='w-6 h-6' />
							) : (
								<Menu className='w-6 h-6' />
							)}
						</button>
					</div>
				</Container>
			</header>

			{/* Mobile Drawer Navigation overlay */}
			<AnimatePresence>
				{isOpen && (
					<div className='fixed inset-0 z-40 lg:hidden'>
						{/* Backdrop */}
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							onClick={() => setIsOpen(false)}
							className='fixed inset-0 bg-black/60 backdrop-blur-sm'
						/>

						{/* Drawer */}
						<motion.div
							initial={{ x: "100%" }}
							animate={{ x: 0 }}
							exit={{ x: "100%" }}
							transition={{ type: "spring", damping: 25, stiffness: 200 }}
							className='fixed right-0 top-0 bottom-0 w-72 bg-white shadow-2xl p-6 flex flex-col justify-between'>
							<div className='space-y-8 mt-12'>
								<div className='flex items-center justify-between border-b border-gray-100 pb-4'>
									<span className='font-extrabold text-xl text-green-600'>
										Навигация 🌿
									</span>
									<button
										onClick={() => setIsOpen(false)}
										className='p-1.5 text-gray-400 hover:text-gray-600 rounded-full cursor-pointer'>
										<X className='w-5 h-5' />
									</button>
								</div>

								<nav className='flex flex-col gap-5 text-lg font-bold font-sans'>
									{NAV_LINKS.map((link) => (
										<a
											key={link.href}
											href={link.href}
											onClick={(e) => handleLinkClick(e, link.href)}
											className='text-gray-800 hover:text-green-600 transition flex items-center gap-2'>
											<span>{link.label}</span>
										</a>
									))}

									{isAdmin && (
										<div className='border-t border-gray-150 pt-4 mt-2 space-y-4'>
											<a
												href='/admin'
												onClick={() => setIsOpen(false)}
												className='text-amber-500 hover:text-amber-600 font-bold flex items-center gap-2'>
												<Lock className='w-5 h-5' />
												<span>Админ-панель</span>
											</a>
											<button
												onClick={handleLogout}
												className='text-red-500 hover:text-red-600 font-bold flex items-center gap-2 w-full text-left cursor-pointer'>
												<LogOut className='w-5 h-5' />
												<span>Выйти из админки</span>
											</button>
										</div>
									)}
								</nav>
							</div>

							{/* Bottom specs */}
							<div className='border-t border-gray-100 pt-6 mb-8'>
								<a
									href={`tel:${phone}`}
									className='flex items-center gap-2 text-gray-800 font-extrabold text-base mb-4'>
									<Phone className='w-5 h-5 text-green-600' />
									<span>{phone}</span>
								</a>
								<button
									onClick={() => {
										setIsOpen(false)
										onOpenBooking()
									}}
									className='w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-4 rounded-xl shadow-md text-center'>
									Забронировать праздник
								</button>
							</div>
						</motion.div>
					</div>
				)}
			</AnimatePresence>
		</>
	)
}

