'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/hero/HeroSection';
import AboutSection from '@/components/about/AboutSection';
import ServicesSection from '@/components/services/ServicesSection';
import NewsSection from '@/components/news/NewsSection';
import GallerySection from '@/components/gallery/GallerySection';
import ReviewsSection from '@/components/reviews/ReviewsSection';
import ContactSection from '@/components/contact/ContactSection';
import BookingModal from '@/components/booking/BookingModal';
import { Sparkles, CalendarCheck2, ExternalLink } from 'lucide-react';
import axiosInstance from "@/lib/axios"

export default function Home() {
	const [dbData, setDbData] = useState<any>(null)
	const [loading, setLoading] = useState(true)

	// Booking modal states
	const [isBookingOpen, setIsBookingOpen] = useState(false)
	const [prefilledService, setPrefilledService] = useState("")

	const FetchData = async () => {
		try {
			const responses = await Promise.all([
				(await axiosInstance.get("/api/about")).data,
				(await axiosInstance.get("/api/contacts")).data,
				(await axiosInstance.get("/api/hero")).data,
				(await axiosInstance.get("/api/services")).data,
				(await axiosInstance.get("/api/news")).data,
				(await axiosInstance.get("/api/gallery")).data,
				(await axiosInstance.get("/api/reviews")).data,
			])
			console.log(responses)
			const [hero, about, services, news, gallery, reviews, contacts] = await Promise.all(
				responses.map((res) => res.json()),
			)
			setDbData({
				hero,
				about,
				services,
        news,
        gallery: gallery.images || [],
        galleryCategories: gallery.categories || [],
        reviews,
				contacts,
			})
			console.log("data", setDbData)
		} catch (error) {
			console.error("Failed to load CMS data", error)
		} finally {
			setLoading(false)
		}
	}

	// Fetch CMS data on load to ensure instant updates
	const fetchCmsData = async () => {
		try {
			const responses = await Promise.all([
				fetch("/api/hero"),
				fetch("/api/about"),
				fetch("/api/services"),
				fetch("/api/news"),
				fetch("/api/gallery"),
				fetch("/api/reviews"),
				fetch("/api/contacts"),
			])

			const [hero, about, services, news, gallery, reviews, contacts] =
				await Promise.all(responses.map((res) => res.json()))

			setDbData({
				hero,
				about,
				services,
				news,
				gallery: gallery.images || [],
				galleryCategories: gallery.categories || [],
				reviews,
				contacts,
			})
		} catch (error) {
			console.error("Failed to load CMS data", error)
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		const timer = setTimeout(() => {
			//fetchCmsData()
			FetchData()
      console.log(dbData)
		}, 0)
		return () => clearTimeout(timer)
	}, [])

	const handleOpenBooking = (serviceTitle = "") => {
		setPrefilledService(serviceTitle)
		setIsBookingOpen(true)
	}

	if (loading || !dbData) {
		return (
			<div className='min-h-screen bg-green-950 flex flex-col items-center justify-center font-sans text-center px-4'>
				<div className='relative mb-6'>
					<div className='w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin' />
					<span className='absolute inset-0 flex items-center justify-center text-2xl select-none'>
						🦁
					</span>
				</div>
				<h2 className='text-xl font-extrabold text-white tracking-wide'>
					Загрузка приключения...
				</h2>
				<p className='text-sm text-green-300 mt-2'>
					Заходим в Джунгли «Джуманджи»
				</p>
			</div>
		)
	}

	const {
		hero,
		about,
		services,
		news,
		gallery,
		galleryCategories,
		reviews,
		contacts,
	} = dbData

	return (
		<div className='bg-white min-h-screen relative flex flex-col justify-between'>
			{/* 1. Header Navigation */}
			<Header
				phone={contacts.phone}
				onOpenBooking={() => handleOpenBooking()}
			/>

			{/* Main Sections Stack */}
			<main className='flex-1'>
				{/* 2. Hero Presentation */}
				<HeroSection
					title={hero.title}
					subtitle={hero.subtitle}
					ctaText={hero.ctaText}
					contacts={{ phone: contacts.phone, address: contacts.address }}
					onOpenBooking={() => handleOpenBooking()}
				/>

				{/* 3. About Company Section */}
				<AboutSection
					text={about.text}
					history={about.history}
					mission={about.mission}
					advantages={about.advantages}
				/>

				{/* 4. Services Grid Cards Section */}
				<ServicesSection services={services} onBook={handleOpenBooking} />

				{/* 5. Direct Reservation CTA Banner */}
				<section className='py-20 bg-gradient-to-r from-green-700 via-emerald-600 to-green-600 text-white relative overflow-hidden'>
					<div
						className='absolute inset-0 bg-cover bg-center opacity-10 bg-no-repeat pointer-events-none mix-blend-overlay'
						style={{
							backgroundImage: `url('https://images.unsplash.com/photo-1518887570146-0612132dd618?q=80&w=800')`,
						}}
					/>
					<div className='mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10 text-center'>
						<Sparkles className='w-12 h-12 text-amber-300 mx-auto mb-6 animate-bounce' />
						<h2 className='text-3xl sm:text-4xl font-extrabold font-sans leading-tight'>
							Запланируйте незабываемый праздник в Донецке уже сейчас!
						</h2>
						<p className='mt-4 text-green-100 max-w-xl mx-auto font-sans leading-relaxed text-sm sm:text-base'>
							Оставьте заявку сегодня — мы бесплатно забронируем за вами дату,
							разработаем сценарий приключений и подарим фирменное шоу мыльных
							пузырей при заказе праздника!
						</p>
						<div className='mt-8 flex flex-col sm:flex-row items-center justify-center gap-4'>
							<button
								onClick={() => handleOpenBooking()}
								className='w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-2xl shadow-xl shadow-amber-500/20 transform hover:-translate-y-0.5 transition cursor-pointer flex items-center justify-center gap-2 text-base'>
								<CalendarCheck2 className='w-5 h-5' />
								Рассчитать стоимость праздника 🌴
							</button>
						</div>
					</div>
				</section>

				{/* 6. Blog and News section */}
				<NewsSection news={news} />

				{/* 7. Gallery with Filter Grid */}
				<GallerySection images={gallery} categories={galleryCategories} />

				{/* 8. Slider Testimonials block */}
				<ReviewsSection reviews={reviews} />

				{/* 9. Contact detail panel alongside Yandex Maps router */}
				<ContactSection contacts={contacts} />
			</main>

			{/* 10. Foot branding block */}
			<Footer contacts={contacts} />

			{/* 11. Immersive Booking overlay */}
			<BookingModal
				isOpen={isBookingOpen}
				onClose={() => setIsBookingOpen(false)}
				defaultEventType={prefilledService}
			/>
		</div>
	)
}



