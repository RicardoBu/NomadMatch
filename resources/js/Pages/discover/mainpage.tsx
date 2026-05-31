import Sidebar from '@/Components/sidebar'
import SlidePhotoComponent from '@/Components/slidephotocomponent'
import UserTrips from '@/Components/usertrips'
import React from 'react'

const mainpage = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-900">

        {/* Coluna 1 — sidebar */}
        <Sidebar />

        {/* Coluna 2 — cards de swipe (centro) */}
        <div className="flex flex-1 items-center justify-center">
            <SlidePhotoComponent />
        </div>

        {/* Coluna 3 — viagens do utilizador (direita) */}
        <div className="w-80 overflow-y-auto p-6">
            <UserTrips />
        </div>

    </div>
  )
}

export default mainpage
