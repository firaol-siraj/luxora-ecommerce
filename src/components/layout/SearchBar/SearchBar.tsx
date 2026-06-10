import { Search } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Input } from '@/components/ui/Input/Input'
import { shopPath } from '@/lib/routes'
import { cn } from '@/lib/cn'

interface SearchBarProps {
  className?: string
}

export function SearchBar({ className }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(shopPath({ q: query.trim() }))
    }
  }

  return (
    <form onSubmit={handleSubmit} className={cn('w-full max-w-xs', className)}>
      <Input
        type="search"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        leftIcon={<Search className="h-4 w-4" />}
        aria-label="Search products"
      />
    </form>
  )
}
