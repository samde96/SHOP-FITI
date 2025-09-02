import { cn } from "@/lib/utils"

export const Title = ({children, className}: {children: React.ReactNode, className?: string}) => {
    return (
        <h2 className={cn("text-3xl font-semibold font-sans", className)}>{children}</h2>
    )
}


