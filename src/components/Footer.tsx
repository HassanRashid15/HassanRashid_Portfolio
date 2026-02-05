import { Github, Linkedin, Twitter, Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
 <footer className="py-5 pb-2 px-3 md:px-0">
                <div className="max-w-full px-4 sm:px-6 lg:px-8">
<div className="grid grid-cols-1 md:grid-cols-1 gap-0 place-items-center px-3 md:px-0">
                        {/* Left Side */}
                        
                        {/* Right Side */}
                        <div className="space-y-4 w-full py-0 pb-0">
                            {/* Social Media Icons */}
                            <div className="flex justify-end">
                              
                            </div>
                            
                            <div className="text-center">
                                {/* <p className="font-medium mb-0" style={{ color: "var(--text-secondary)" }}>&copy; {new Date().getFullYear()} All Rights Reserved.Made by <span className="text-primary font-bold"> HRTECH.</span></p> */}
                                                               <p className="font-medium mb-0" style={{ color: "var(--text-secondary)" }}>&copy; 2025 All Rights Reserved.Made by <span className="text-primary font-bold"> HRTECH.</span></p>

                                   
                          
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
  );
}
