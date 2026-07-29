import { cn } from "@/lib/utils"
import Image from "next/image"

export const Logo = ({ className }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn("h-7 w-7", className)}>
      <Image
        src="/images/logo.svg"
        alt="Logo"
        width={36}
        height={36}
        className="h-full w-full object-cover"
      />
    </div>
  )
}
