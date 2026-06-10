import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/Button/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card/Card'
import { Input } from '@/components/ui/Input/Input'
import { ThemeToggle } from '@/components/ui/ThemeToggle/ThemeToggle'
import { useToast } from '@/hooks/useToast'
import { useProfileStore } from '@/stores/profileStore'

interface ProfileFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
}

export default function DashboardProfilePage() {
  const profile = useProfileStore((state) => state.profile)
  const updateProfile = useProfileStore((state) => state.updateProfile)
  const { success } = useToast()

  const { register, handleSubmit } = useForm<ProfileFormData>({
    defaultValues: profile,
  })

  const onSubmit = (data: ProfileFormData) => {
    updateProfile(data)
    success('Profile updated')
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
            <Input label="First Name" {...register('firstName')} />
            <Input label="Last Name" {...register('lastName')} />
            <Input
              label="Email"
              type="email"
              className="sm:col-span-2"
              {...register('email')}
            />
            <Input
              label="Phone"
              type="tel"
              className="sm:col-span-2"
              {...register('phone')}
            />
            <Button type="submit" className="sm:col-span-2 w-fit">
              Save Changes
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div>
            <p className="font-medium">Theme</p>
            <p className="text-sm text-foreground-muted">
              Toggle between light and dark mode
            </p>
          </div>
          <ThemeToggle />
        </CardContent>
      </Card>
    </div>
  )
}
