import './globals.css'
import React from 'react'

export const metadata = {
	title: 'Code Diff Prompt',
	description: 'Generate prompts describing differences between two code snippets',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body>
				<div className="min-h-screen bg-gray-50 text-gray-900">
					{/* <header className="border-b bg-white">
						<div className="mx-auto max-w-5xl px-4 py-4">
							<h1 className="text-lg font-semibold">Code Diff Prompt</h1>
						</div>
						</header> */}
					<main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
				</div>
			</body>
		</html>
	)
}
