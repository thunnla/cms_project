import { forwardRef, type InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  errorText?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ errorText, ...props }, ref) => {
    return (
        <>
          <input
            ref={ref}
            {...props}
            className='border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent h-12 px-4 w-full transition-all duration-200 ease-in-out'
          />
          {errorText && <p className='text-red-500 text-sm mt-1 transition-all ease-in-out'>{errorText}</p>}
        </>
    )
})

export default Input