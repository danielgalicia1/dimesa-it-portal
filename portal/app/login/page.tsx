import { LoginForm } from "@/features/auth/LoginForm"

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#010409] px-4 py-12">
      <div className="flex w-full flex-col items-center gap-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-300">DIMESA</p>
          <h1 className="mt-2 text-3xl font-semibold text-foreground">IT Portal</h1>
        </div>
        <LoginForm />
      </div>
    </main>
  )
}

