import React, { HTMLAttributes, forwardRef } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
	className?: string
}

const Card = forwardRef<HTMLDivElement, CardProps>(
	({ className = '', ...props }, ref) => {
		return (
			<div
				ref={ref}
				className={`rounded-lg border bg-card text-card-foreground shadow-sm ${className}`}
				{...props}
			/>
		)
	}
)
Card.displayName = 'Card'

interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
	className?: string
}

const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
	({ className = '', ...props }, ref) => {
		return (
			<div
				ref={ref}
				className={`flex flex-col space-y-1.5 p-6 ${className}`}
				{...props}
			/>
		)
	}
)
CardHeader.displayName = 'CardHeader'

interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
	className?: string
}

const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
	({ className = '', ...props }, ref) => {
		return (
			<h3
				ref={ref}
				className={`text-2xl font-semibold leading-none tracking-tight ${className}`}
				{...props}
			/>
		)
	}
)
CardTitle.displayName = 'CardTitle'

interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
	className?: string
}

const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
	({ className = '', ...props }, ref) => {
		return (
			<p
				ref={ref}
				className={`text-sm text-muted-foreground ${className}`}
				{...props}
			/>
		)
	}
)
CardDescription.displayName = 'CardDescription'

interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
	className?: string
}

const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
	({ className = '', ...props }, ref) => {
		return (
			<div
				ref={ref}
				className={`p-6 pt-0 ${className}`}
				{...props}
			/>
		)
	}
)
CardContent.displayName = 'CardContent'

interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
	className?: string
}

const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
	({ className = '', ...props }, ref) => {
		return (
			<div
				ref={ref}
				className={`flex items-center p-6 pt-0 ${className}`}
				{...props}
			/>
		)
	}
)
CardFooter.displayName = 'CardFooter'

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent } 