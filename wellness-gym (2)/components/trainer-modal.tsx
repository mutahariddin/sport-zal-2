"use client"

import { useState } from "react"
import { X } from "lucide-react"

export default function TrainerModal() {
  const [isOpen, setIsOpen] = useState(false)

  const trainers = [
    {
      name: "Alisher Karimov",
      specialty: "Kuch va Massa",
      experience: "8 yil",
    },
    {
      name: "Dilshod Abdullayev",
      specialty: "Kardio va Endurance",
      experience: "6 yil",
    },
    {
      name: "Zarina Shodmonova",
      specialty: "Yoga va Fleksibillik",
      experience: "7 yil",
    },
  ]

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition"
      >
        Bugun Boshlang
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-700">
              <h2 className="text-2xl font-bold text-white">Trenerlar va Manzil</h2>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-8">
              {/* Trainers Section */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Bizning Trenerlar</h3>
                <div className="space-y-4">
                  {trainers.map((trainer, index) => (
                    <div key={index} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                      <h4 className="text-lg font-semibold text-green-400">{trainer.name}</h4>
                      <p className="text-gray-300">Ixtisosligi: {trainer.specialty}</p>
                      <p className="text-gray-400 text-sm">Tajribasi: {trainer.experience}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Address Section */}
              <div className="bg-green-900 bg-opacity-30 border border-green-500 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-green-400 mb-4">Bizning Manzili</h3>
                <div className="space-y-2">
                  <p className="text-white text-lg font-semibold">Wellness Gym</p>
                  <p className="text-green-300 text-base">📍 Yunusobottumani 4-mavze, 69a</p>
                  <p className="text-green-300 text-base">📞 +998 (90) 123-45-67</p>
                  <p className="text-green-300 text-base">⏰ Har kuni: 06:00 - 23:00</p>
                  <p className="text-gray-300 text-sm mt-3">Mini bar xizmatimiz mavjud</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-700 flex gap-3">
              <button
                onClick={() => setIsOpen(false)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold transition"
              >
                Yopish
              </button>
              <button className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                Ro'yxatdan O'tish
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
