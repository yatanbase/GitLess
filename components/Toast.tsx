import React, { useEffect } from 'react'

type ToastProps = {
	message: string
	onClose?: () => void
}

export default function Toast({ message, onClose }: ToastProps) {
	useEffect(() => {
		if (onClose) {
			const timer = setTimeout(() => onClose(), 2500)
			return () => clearTimeout(timer)
		}
	}, [onClose])

	return (
		<div 
			role="status" 
			aria-live="polite" 
			className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-lg bg-gray-900/90 px-6 py-3 text-white shadow-lg flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300"
		>
			<span>{message}</span>
			{onClose && (
				<button 
					aria-label="Close toast" 
					onClick={onClose} 
					className="text-sm opacity-80 hover:opacity-100 transition-opacity"
				>
					×
				</button>
			)}
		</div>
	)
} 