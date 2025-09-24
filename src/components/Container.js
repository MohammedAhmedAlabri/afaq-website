import clsx from 'clsx'

export function Container({ children, size = 'lg', className = '', rounded  }) {
  const containerSizes = {
    xs: 'max-w-2xl',
    sm: 'max-w-3xl',
    md: 'max-w-4xl',
    lg: 'max-w-8xl',
    xl: 'max-w-9xl',
    '2xl': 'max-w-[96rem]',
    full: 'max-w-full',
    fluid: 'w-full px-4 sm:px-6 lg:px-8'
  };

  return (
    <div 
      className={clsx(
        'container mx-auto px-4 ',
        containerSizes[size],
        rounded && 'rounded-lg  shadow-sm',
        className
      )}
    >
      {children}
    </div>
  )
}
