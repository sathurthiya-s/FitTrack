export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen flex">
      
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-blue-600 to-indigo-700 text-white items-center justify-center">
        <div className="text-center px-10">
          <h1 className="text-4xl font-bold mb-4">FitTrack</h1>
          <p className="text-lg opacity-90">
            Track workouts & achieve your goals 💪
          </p>
        </div>
      </div>

      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-100">
        <div className="bg-white shadow-xl rounded-2xl p-8 w-[380px]">
          <h2 className="text-2xl font-bold text-center">{title}</h2>
          <p className="text-gray-500 text-sm text-center mb-6">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}