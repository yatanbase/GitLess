"use client"

import React, { useEffect, useState } from 'react'
import CodeTextarea from '../../components/CodeTextarea'
import Toast from '../../components/Toast'
import { buildPrompt } from '../../utils/prompt'
import Link from 'next/link'

export default function CreatePromptPage() {
	const [oldCode, setOldCode] = useState('')
	const [newCode, setNewCode] = useState('')
	const [toastMessage, setToastMessage] = useState<string | null>(null)
	const [preview, setPreview] = useState('')

	useEffect(() => {
		setPreview(buildPrompt(oldCode, newCode))
	}, [oldCode, newCode])

	useEffect(() => {
		function onKey(e: KeyboardEvent) {
			if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
				handleGenerate()
			}
		}
		window.addEventListener('keydown', onKey)
		return () => window.removeEventListener('keydown', onKey)
	}, [oldCode, newCode])

	async function handleGenerate() {
		const prompt = buildPrompt(oldCode, newCode)
		try {
			await navigator.clipboard.writeText(prompt)
			setToastMessage('Prompt copied to clipboard')
			setTimeout(() => setToastMessage(null), 2500)
		} catch (e) {
			setToastMessage('Failed to copy to clipboard')
			setTimeout(() => setToastMessage(null), 2500)
		}
	}

	return (
		<div className="flex flex-col gap-6 max-w-5xl mx-auto">
			<nav className="text-sm text-gray-500 mb-2">
				<Link href="/" className="hover:text-blue-600 transition-colors">Home</Link> &gt; Create Prompt
			</nav>
			<header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
				<h2 className="text-xl sm:text-2xl font-semibold text-gray-800">Create Prompt</h2>
				<div className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-md inline-block">Press <kbd className="rounded border bg-white px-2 py-0.5 shadow-sm">Ctrl/Cmd</kbd> + <kbd className="rounded border bg-white px-2 py-0.5 shadow-sm">Enter</kbd> to copy</div>
			</header>

			<div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
				<CodeTextarea label="Old Code" value={oldCode} onChange={setOldCode} rows={20} placeholder="Paste old code here" id="old-code" />
				<CodeTextarea label="New Code" value={newCode} onChange={setNewCode} rows={20} placeholder="Paste new code here" id="new-code" />
			</div>

			<div className="flex flex-wrap items-center gap-3 sm:gap-4">
				<button onClick={handleGenerate} className="rounded-md bg-green-600 px-5 py-2.5 text-white hover:bg-green-700 transition-colors duration-200 font-medium">Generate Prompt</button>
				<button onClick={() => { setOldCode(''); setNewCode('') }} className="rounded-md border border-gray-300 px-5 py-2.5 hover:bg-gray-50 transition-colors duration-200 font-medium">Clear</button>
			</div>

			<section className="mt-4">
				<div className="flex justify-between items-center mb-2">
					<h3 className="text-sm font-medium text-gray-700">Preview</h3>
					<button 
						onClick={handleGenerate} 
						className="text-xs text-blue-600 hover:text-blue-800 transition-colors"
					>
						Copy Preview
					</button>
				</div>
				<textarea readOnly value={preview} rows={8} className="w-full rounded-md border border-gray-300 p-3 text-sm shadow-sm resize-none bg-gray-50 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors duration-200" aria-label="Prompt Preview"></textarea>
			</section>

			{toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}
		</div>
	)
} 