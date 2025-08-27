import React, { ButtonHTMLAttributes, forwardRef } from 'react'

type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
type ButtonSize = 'default' | 'sm' | 'lg' | 'icon'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant
	size?: ButtonSize
	className?: string
}

const variantStyles = {
	default: 'bg-primary text-primary-foreground hover:bg-primary/90',
	destructive: 'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive',
	outline: 'border bg-background hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring',
	secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
	ghost: 'hover:bg-accent hover:text-accent-foreground',
	link: 'text-primary underline-offset-4 hover:underline'
}

const sizeStyles = {
	default: 'h-10 px-4 py-2 has-[>svg]:px-3',
	sm: 'h-9 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
	lg: 'h-11 rounded-md px-6 has-[>svg]:px-4',
	icon: 'size-10'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	({ className = '', variant = 'default', size = 'default', ...props }, ref) => {
		return (
			<button
				ref={ref}
				className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
				{...props}
			/>
		)
	}
)

Button.displayName = 'Button'

export { Button } 