"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import FuzzyText from "@/components/ui/fuzzy-text";

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-transparent px-4">
            <div className="text-center">
                <div className="mb-8 flex justify-center">
                    <FuzzyText 
                        text="404" 
                        className="w-[300px] h-[120px]"
                        fontSize={96}
                        intensity={3}
                        speed={0.03}
                        color="hsl(var(--primary))"
                        hoverIntensity={6}
                    />
                </div>
                <div className="mb-8 flex justify-center">
                    <FuzzyText 
                        text="Oops! Page not found" 
                        className="w-[400px] h-[60px]"
                        fontSize={32}
                        intensity={2}
                        speed={0.02}
                        color="hsl(var(--foreground))"
                        hoverIntensity={4}
                    />
                </div>
                <p className="text-muted-foreground mb-12 max-w-md mx-auto">
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>
                <Button asChild className="glow">
                    <Link href="/">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Home
                    </Link>
                </Button>
            </div>
        </div>
    );
};

export default NotFound;
