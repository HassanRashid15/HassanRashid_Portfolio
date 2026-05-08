import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-transparent px-4">
            <div className="text-center">
                <p className="text-6xl font-bold text-primary mb-8">404</p>
                <p className="text-2xl font-bold text-foreground mb-4">Page Not Found</p>
                <p className="text-muted-foreground mb-12 max-w-md mx-auto">
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>
                <Button asChild>
                    <Link href="/">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Home
                    </Link>
                </Button>
            </div>
        </div>
    );
}
