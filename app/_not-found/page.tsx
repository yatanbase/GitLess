import React from 'react'
import Link from 'next/link'

export default function NotFoundPage() {
	return (
		<section className="max-w-3xl mx-auto text-center py-10">
			<div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
				<h2 className="text-3xl font-bold text-gray-800 mb-2">Page Not Found</h2>
				<p className="mt-4 text-gray-600 leading-relaxed">The page you are looking for does not exist.</p>
				<div className="mt-6">
					<Link href="/" className="inline-block rounded-md bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700 transition-colors duration-200 font-medium">Go Home</Link>
				</div>
			</div>
		</section>
	)
} 