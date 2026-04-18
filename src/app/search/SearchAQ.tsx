

import { Input } from "-/components/ui/input"
import { Search } from "lucide-react"

export default function SearchInput() {
  return (
    <div className="relative w-full max-w-sm">
      
      {/* Icon */}
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 " />

      {/* Input */}
      <Input
        placeholder="Search..."
        className="pl-10 pr-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 transition"
      />
      
    </div>
  )
}