import { CustomCursor } from "@/components/custom-cursor"

export default function ProductsTemplate({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CustomCursor />
      <div className="animate-in fade-in slide-in-from-right-4 duration-500">{children}</div>
    </>
  )
}
