import React, { HTMLAttributes, forwardRef } from 'react'

type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline'

interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
	variant?: BadgeVariant
	className?: string
}

const variantStyles = {
	default: 'bg-primary text-primary-foreground',
	secondary: 'bg-secondary text-secondary-foreground',
	destructive: 'bg-destructive text-white',
	outline: 'border text-foreground'
}

const Badge = forwardRef<HTMLDivElement, BadgeProps>(
	({ className = '', variant = 'default', ...props }, ref) => {
		return (
			<div
				ref={ref}
				className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${variantStyles[variant]} ${className}`}
				{...props}
			/>
		)
	}
)

Badge.displayName = 'Badge'

export { Badge } 