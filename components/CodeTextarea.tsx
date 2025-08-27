import React from 'react'

type CodeTextareaProps = {
	label: string
	value: string
	onChange: (v: string) => void
	placeholder?: string
	rows?: number
	id?: string
}

export default function CodeTextarea({ label, value, onChange, placeholder = '', rows = 12, id = label }: CodeTextareaProps) {
	return (
		<div className="flex flex-col">
			<label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-700">{label}</label>
			<textarea 
				id={id}
				value={value} 
				onChange={(e) => onChange(e.target.value)} 
				rows={rows} 
				className="w-full rounded-md border border-gray-300 p-3 text-sm shadow-sm resize-none focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors duration-200 bg-white hover:border-gray-400"
				placeholder={placeholder}
				aria-label={label}
			></textarea>
		</div>
	)
}
