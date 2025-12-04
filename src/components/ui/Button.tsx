import * as React from 'react'

type ButtonProps = {
    children: React.ReactNode
} & React.HTMLAttributes<HTMLButtonElement>

function Button({children, ...props} : ButtonProps  ) {
    return (
        <button type="button" class="rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:shadow-none dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500" {...props}>
            {children}
        </button>
    )
}

export default Button