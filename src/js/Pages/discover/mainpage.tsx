import Sidebar from "@/Pages/discover/sidebar";
import SlidePhotoComponent from "@/Pages/discover/slidephotocomponent";
import UserTrips from "@/Pages/profile/usertrips";
import React from "react";

const mainpage = () => {
    return (
        <div
            className="flex h-screen overflow-hidden bg-bg"
            style={{
                backgroundImage: "url('images/nomadmatch_logo.png')",
            }}
        >
            {/* Coluna 1 — sidebar */}
            <Sidebar />

            {/* Coluna 2 — cards de swipe (centro) */}
            <div className="flex-1 h-full flex justify-center items-center overflow-hidden">
                <SlidePhotoComponent />
            </div>

            {/* Coluna 3 — viagens do utilizador (direita) */}
            <div className="relative z-10 w-80 shrink-0 overflow-y-auto p-6 flex flex-col gap-5 bg-surface/30 backdrop-blur-md border-l border-muted/15 shadow-[-2px_0_12px_0_rgb(0_0_0/0.04)]">
                <UserTrips />
            </div>
        </div>
    );
};

export default mainpage;
