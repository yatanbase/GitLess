import Link from "next/link"
import React from 'react'
import { Button } from "../components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
// Placeholder for icons since lucide-react is not installed
// import { Code2, GitCompare, Sparkles, Zap, ArrowRight, CheckCircle } from "lucide-react"

export default function HomePage() {
	return (
		<div className="flex flex-col min-h-screen">
			{/* <header className="border-b bg-white py-4"> */}
				{/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center"> */}
					{/* <h1 className="text-xl font-semibold text-gray-800">Code Diff Prompt</h1> */}
					{/* <Link href="/create-prompt" className="text-sm text-blue-600 hover:text-blue-800 transition-colors">Create Prompt</Link> */}
				{/* </div> */}
			{/* </header> */}

			<main className="flex-grow">
				<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
					<div className="text-center space-y-6">
						<Badge
							variant="secondary"
							className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gray-100 hover:bg-gray-200 transition-colors"
						>
							<span className="text-gray-700">Developer Tools</span>
						</Badge>

						<div className="space-y-4">
							<h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">Compare Code, Generate Insights</h1>
							<p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">Paste your old and new code snippets to create detailed prompts for AI analysis.</p>
						</div>

						<Button
							variant="default"
							className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-md font-medium"
						>
							<Link href="/create-prompt">Get Started</Link>
						</Button>
					</div>

					<div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						<Card className="border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-300">
							<CardHeader className="pb-2">
								<CardTitle className="text-xl text-gray-800">Code Prompt Generator</CardTitle>
								<CardDescription className="text-gray-500">Create structured prompts for AI</CardDescription>
							</CardHeader>
							<CardContent>
								<ul className="space-y-2 text-sm text-gray-600">
									<li className="flex items-center gap-2">
										<span className="text-green-500 font-semibold">✓</span> Two-panel code input
									</li>
									<li className="flex items-center gap-2">
										<span className="text-green-500 font-semibold">✓</span> Instant preview
									</li>
									<li className="flex items-center gap-2">
										<span className="text-green-500 font-semibold">✓</span> Clipboard-ready output
									</li>
								</ul>
							</CardContent>
						</Card>

						<Card className="border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-300 opacity-70">
							<CardHeader className="pb-2">
								<CardTitle className="text-xl text-gray-800">Git Diff Analyzer</CardTitle>
								<CardDescription className="text-gray-500">Parse and explain git diffs</CardDescription>
							</CardHeader>
							<CardContent>
								<Badge variant="secondary" className="text-xs mb-4 bg-gray-100">
									Coming Soon
								</Badge>
								<ul className="space-y-2 text-sm text-gray-600">
									<li className="flex items-center gap-2 opacity-60">
										<span className="text-green-500 font-semibold">✓</span> Upload git diff files
									</li>
									<li className="flex items-center gap-2 opacity-60">
										<span className="text-green-500 font-semibold">✓</span> Detailed change breakdown
									</li>
									<li className="flex items-center gap-2 opacity-60">
										<span className="text-green-500 font-semibold">✓</span> Context-aware explanations
									</li>
								</ul>
							</CardContent>
						</Card>

						<Card className="border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-300 opacity-70 md:col-span-2 lg:col-span-1">
							<CardHeader className="pb-2">
								<CardTitle className="text-xl text-gray-800">React Diff Library</CardTitle>
								<CardDescription className="text-gray-500">Visualize React component changes</CardDescription>
							</CardHeader>
							<CardContent>
								<Badge variant="secondary" className="text-xs mb-4 bg-gray-100">
									Coming Soon
								</Badge>
								<ul className="space-y-2 text-sm text-gray-600">
									<li className="flex items-center gap-2 opacity-60">
										<span className="text-green-500 font-semibold">✓</span> Side-by-side component diff
									</li>
									<li className="flex items-center gap-2 opacity-60">
										<span className="text-green-500 font-semibold">✓</span> Prop and state change highlighting
									</li>
									<li className="flex items-center gap-2 opacity-60">
										<span className="text-green-500 font-semibold">✓</span> Interactive change explorer
									</li>
								</ul>
							</CardContent>
						</Card>
					</div>
				</div>
			</main>

			<footer className="border-t bg-white py-6 mt-auto">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
					<p>Code Diff Prompt - Tools for developers to analyze and understand code changes.</p>
				</div>
			</footer>
		</div>
	)
}
