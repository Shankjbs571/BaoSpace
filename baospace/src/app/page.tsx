import AuthStatus from "./auth-status";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 text-gray-900">
      <AuthStatus />
      <h1 className="text-4xl font-bold">Welcome to BaoSpace</h1>
      <p className="mt-4 text-lg text-gray-600">
        Your personalized digital home for traditional Chinese restaurants.
      </p>
    </main>
  );
}
