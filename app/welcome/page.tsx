'use client';

import { useRouter } from 'next/navigation';

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3f3f3] px-4">

      {/* Card tipo móvil */}
      <div className="w-full max-w-sm bg-white rounded-3xl overflow-hidden shadow-lg">

        {/* Parte superior con imágenes */}
        <div className="relative h-[350px] bg-[#e9d6d2] flex items-center justify-center">

          {/* círculos decorativos */}
          <div className="absolute w-40 h-40 bg-white/30 rounded-full top-6 left-6" />
          <div className="absolute w-32 h-32 bg-white/20 rounded-full bottom-6 right-6" />

          {/* Imagen central */}
          <img
            src="/images/pizza.png"
            alt="pizza"
            className="w-40 z-10"
          />

          {/* otras imágenes */}
          <img src="/images/burger.png" className="absolute left-2 bottom-4 w-20" />
          <img src="/images/snack.png" className="absolute right-2 top-6 w-20" />
          <img src="/images/food.png" className="absolute right-6 bottom-10 w-16" />
        </div>

        {/* Texto */}
        <div className="text-center px-6 py-8">

          <h1 className="text-xl font-bold text-gray-900">
            Test the Joy of Delivery
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Unlock a world of culinary delights, right at your fingertips
          </p>

          {/* Botón */}
          <button
            onClick={() => router.push('/sign-in')}
            className="mt-6 w-full py-3 rounded-full bg-red-500 text-white font-semibold"
          >
            Get Started
          </button>

        </div>

      </div>

    </div>
  );
}