import { HomeContent } from "@/components/HomeContent";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Hire Hassan - Frontend Developer and Designer Consultant | Portfolio",
    description: "Personal portfolio showcasing projects, skills, and professional work by Hassan Rashid",
};

export default async function Index() {
    // This server component pre-renders the home content for SEO and immediate display.
    // Client-side logic for the welcome screen is handled within HomeContent.
    return (
        <HomeContent />
    );
}
