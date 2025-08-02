import * as React from "react"
import { cn } from "../../lib/utils"

const Textarea = React.forwardRef((props, ref) => {
  const { className, ...rest } = props

  return (
    <textarea
      className={cn(
        "flex min-h-[80px] w-full rounded-md border  px-3 py-2 text-base  md:text-sm",
        className
      )}
      ref={ref}
      {...rest}
    />
  )
})

Textarea.displayName = "Textarea"

export { Textarea }
