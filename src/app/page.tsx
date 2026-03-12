import { HomeContent } from "@/components/HomeContent";
// import { EnvTest } from "@/components/EnvTest";
import { Metadata } from "next";
import { Suspense } from 'react';

export const metadata: Metadata = {
    title: "Hire Hassan - Frontend Developer and Designer Consultant | Portfolio",
    description: "Personal portfolio showcasing projects, skills, and professional work by Hassan Rashid",
};

// Loading fallback for SSR
function LoadingFallback() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="text-center">
                <div className="animate-pulse text-2xl font-bold text-gradient mb-4">
                    Hassan Rashid
                </div>
                <div className="animate-pulse text-gray-500">
                    Loading amazing experiences...
                </div>
            </div>
        </div>
    );
}

export default async function Index() {
    // This server component pre-renders the home content for SEO and immediate display.
    // Client-side logic for the welcome screen is handled within HomeContent.
    return (
        <Suspense fallback={<LoadingFallback />}>
            {/* <EnvTest /> */}
            <HomeContent />
        </Suspense>
    );
}
