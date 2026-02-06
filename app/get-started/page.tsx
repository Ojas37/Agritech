'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useLanguage } from '@/lib/language-context'

const states = [
    'Maharashtra',
    'Karnataka',
    'Gujarat',
    'Uttar Pradesh',
    'Tamil Nadu',
    'Andhra Pradesh',
    'Punjab',
    'Madhya Pradesh'
]

const crops = [
    { value: 'sugarcane', label: 'Sugarcane (ऊस)' },
    { value: 'wheat', label: 'Wheat (गेहूं)' },
    { value: 'rice', label: 'Rice (चावल)' },
    { value: 'cotton', label: 'Cotton (कपास)' },
    { value: 'soybean', label: 'Soybean (सोयाबीन)' }
]

const cropStages = [
    'Sowing / Planting',
    'Germination',
    'Tillering',
    'Grand Growth',
    'Maturity',
    'Pre-Harvest'
]

export default function GetStartedPage() {
    const router = useRouter()
    const { language } = useLanguage()
    const [formData, setFormData] = useState({
        state: 'Maharashtra',
        district: '',
        crop: 'sugarcane',
        landSize: '',
        cropStage: 'Sowing / Planting'
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Save user's location to localStorage for dashboard weather
        localStorage.setItem('user_state', formData.state)
        localStorage.setItem('user_district', formData.district)
        // Navigate to schemes page with form data as query parameters (including language)
        const params = new URLSearchParams({
            state: formData.state,
            district: formData.district,
            crop: formData.crop,
            landSize: formData.landSize,
            cropStage: formData.cropStage,
            language: language,
            autoSubmit: 'true'
        })
        router.push(`/schemes?${params.toString()}`)
    }

    return (
        <div className="min-h-screen bg-[#f5f7f5]">
            {/* Simple Header */}
            <header className="border-b-4 border-[#2d5016] bg-[#3a6b1e] px-6 py-4">
                <div className="mx-auto flex max-w-7xl items-center justify-between">
                    <Link href="/" className="text-xl font-bold tracking-tight text-[#e8c547] sm:text-2xl">
                        KISAN SARTHI
                    </Link>
                    <Link
                        href="/"
                        className="text-sm font-medium text-white transition-colors hover:text-[#e8c547]"
                    >
                        Home
                    </Link>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex min-h-[calc(100vh-73px)] items-center justify-center px-4 py-12">
                <div className="w-full max-w-xl">
                    {/* Form Card */}
                    <div className="rounded-2xl bg-white px-8 py-10 shadow-xl sm:px-12 sm:py-12">
                        <h1 className="mb-10 text-center text-3xl font-bold text-[#2d5016] sm:text-4xl">
                            Start Your Journey
                        </h1>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Row 1: State & District */}
                            <div className="grid gap-6 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-[#4a7c23]">
                                        Your Location (State)
                                    </label>
                                    <div className="relative">
                                        <select
                                            value={formData.state}
                                            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                            className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-4 py-3 pr-10 text-gray-800 transition-all focus:border-[#3a6b1e] focus:outline-none focus:ring-2 focus:ring-[#3a6b1e]/20"
                                        >
                                            {states.map((state) => (
                                                <option key={state} value={state}>
                                                    {state}
                                                </option>
                                            ))}
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-[#4a7c23]">
                                        District
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Pune"
                                        value={formData.district}
                                        onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800 placeholder-gray-400 transition-all focus:border-[#3a6b1e] focus:outline-none focus:ring-2 focus:ring-[#3a6b1e]/20"
                                    />
                                </div>
                            </div>

                            {/* Row 2: Crop Details & Land Size */}
                            <div className="grid gap-6 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-[#4a7c23]">
                                        Crop Details
                                    </label>
                                    <div className="relative">
                                        <select
                                            value={formData.crop}
                                            onChange={(e) => setFormData({ ...formData, crop: e.target.value })}
                                            className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-4 py-3 pr-10 text-gray-800 transition-all focus:border-[#3a6b1e] focus:outline-none focus:ring-2 focus:ring-[#3a6b1e]/20"
                                        >
                                            {crops.map((crop) => (
                                                <option key={crop.value} value={crop.value}>
                                                    {crop.label}
                                                </option>
                                            ))}
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-[#4a7c23]">
                                        Land Size (Hectares)
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g. 1.5"
                                        value={formData.landSize}
                                        onChange={(e) => setFormData({ ...formData, landSize: e.target.value })}
                                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800 placeholder-gray-400 transition-all focus:border-[#3a6b1e] focus:outline-none focus:ring-2 focus:ring-[#3a6b1e]/20"
                                    />
                                </div>
                            </div>

                            {/* Row 3: Crop Stage */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#4a7c23]">
                                    Crop Stage
                                </label>
                                <div className="relative">
                                    <select
                                        value={formData.cropStage}
                                        onChange={(e) => setFormData({ ...formData, cropStage: e.target.value })}
                                        className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-4 py-3 pr-10 text-gray-800 transition-all focus:border-[#3a6b1e] focus:outline-none focus:ring-2 focus:ring-[#3a6b1e]/20"
                                    >
                                        {cropStages.map((stage) => (
                                            <option key={stage} value={stage}>
                                                {stage}
                                            </option>
                                        ))}
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="mt-4 w-full rounded-full bg-[#2d5016] px-8 py-4 text-base font-semibold text-white transition-all hover:bg-[#3a6b1e] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:ring-offset-2"
                            >
                                Find Schemes
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    )
}
