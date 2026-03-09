import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { AiOutlineSend } from "react-icons/ai";

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "backOut" as const,
      },
    },
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div className="text-center mb-8 mx-auto flex justify-center items-center flex-col" variants={itemVariants}>
            {/* <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <p className="text-primary font-mono text-sm font-semibold">05. Contact</p>
            </motion.div> */}

            <motion.h2
              className="text-2xl md:text-3xl text-white lg:text-4xl xl:text-5xl font-bold mb-0"
              variants={itemVariants}
            >
              Get in <span className="text-gradient glow-text">Touch</span><span>.</span>
            </motion.h2>

            <motion.p
              className="text-white/90 max-w-2xl mx-auto text-base md:text-lg"
              variants={itemVariants}
            >
              Have a project in mind or want to collaborate? I'd love to hear from you.
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 mx-auto w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"
            />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Contact Info */}
            <motion.div variants={cardVariants}>
              <motion.div
                className="h-full relative overflow-hidden"
              >
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />

                <div className="relative z-10 flex flex-col items-start p-12 px-2 md:px-12 justify-center h-full">
                  <motion.h3
                    className="text-xl text-white md:text-3xl font-bold mb-6 flex items-center gap-1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 }}
                  >
                    <Sparkles className="w-8 h-8 text-primary" />
                     Let's <span className="text-primary" >Talk<span className="text-white" >.</span></span>
                  </motion.h3>

                  <motion.p
                    className="text-white/90 mb-8 text-lg"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.5 }}
                  >
                    I'm currently available for freelance work and open to discussing
                    new opportunities. Whether you have a question or just want to say hi,
                    I'll try my best to get back to you!
                  </motion.p>

                  <motion.div
                    className="space-y-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                  >
                    {[
                      { icon: Mail, label: "Email", value: "hello@alexchen.dev", href: "mailto:hello@alexchen.dev" },
                      { icon: MapPin, label: "Location", value: "San Francisco, CA", href: null },
                      { icon: Phone, label: "Phone", value: "+1 (234) 567-890", href: "tel:+1234567890" },
                    ].map((item) => (
                      <motion.div
                        key={item.label}
                        className="flex items-center gap-4"
                        variants={itemVariants}
                        whileHover={{ x: 10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.div
                          className="p-3 bg-primary/10 rounded-xl"
                          whileHover={{ scale: 1.1, backgroundColor: "hsl(var(--primary) / 0.2)" }}
                        >
                          <item.icon className="w-5 h-5 text-white" />
                        </motion.div>
                        <div>
                          <p className="text-sm text-muted-foreground">{item.label}</p>
                          {item.href ? (
                            <motion.a
                              href={item.href}
                              className="font-medium text-md text-white hover:text-primary transition-colors"
                              whileHover={{ scale: 1.00 }}
                            >
                              {item.value}
                            </motion.a>
                          ) : (
                            <p className="font-medium text-white text-sm">{item.value}</p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={cardVariants}>
              <motion.form
                onSubmit={handleSubmit}
                className="relative overflow-hidden p-12 px-2 md:px-12"
              >
                {/* Add style tag to handle autofill background */}
                <style jsx>{`
                  input:-webkit-autofill,
                  input:-webkit-autofill:hover,
                  input:-webkit-autofill:focus,
                  input:-webkit-autofill:active,
                  textarea:-webkit-autofill,
                  textarea:-webkit-autofill:hover,
                  textarea:-webkit-autofill:focus,
                  textarea:-webkit-autofill:active {
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: inherit;
                    transition: background-color 5000s ease-in-out 0s;
                    box-shadow: inset 0 0 20px 20px hsl(var(--secondary) / 0.5);
                    background-color: transparent !important;
                    caret-color: currentColor;
                  }
                  
                  input:-webkit-autofill {
                    -webkit-text-fill-color: white !important;
                  }
                `}</style>

                <motion.div
                  className="space-y-6 relative z-10"
                  variants={containerVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                >
                  {[
                    { id: "name", label: "Name", type: "text", placeholder: "John Doe" },
                    { id: "email", label: "Email", type: "email", placeholder: "john@example.com" },
                  ].map((field) => (
                    <motion.div key={field.id} variants={itemVariants}>
                      <label 
                        htmlFor={field.id} 
                        className={`block text-[13.5px] font-medium mb-2 transition-all duration-300 ${
                          focusedField === field.id 
                            ? 'text-white' 
                            : 'text-white'
                        }`}
                      >
                        {field.label}
                      </label>
                      <div className="relative">
                        <input
                          type={field.type}
                          id={field.id}
                          name={field.id}
                          value={formData[field.id as keyof typeof formData]}
                          onChange={handleChange}
                          onFocus={() => setFocusedField(field.id)}
                          onBlur={() => setFocusedField(null)}
                          required
                          className="w-full px-4 py-3 bg-secondary/50 border-2 border-transparent rounded-xl focus:outline-none focus:border-primary/50 transition-all resize-none text-white placeholder-white/40 autofill:bg-transparent"
                          placeholder={field.placeholder}
                          style={{
                            backgroundColor: 'hsl(var(--secondary) / 0.5)',
                          }}
                        />
                        {/* Focus overlay effect */}
                        {focusedField === field.id && (
                          <motion.div
                            className="absolute inset-0 rounded-xl pointer-events-none"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            style={{
                              boxShadow: '0 0 0 2px hsl(var(--primary) / 0.5)',
                            }}
                          />
                        )}
                      </div>
                    </motion.div>
                  ))}

                  <motion.div variants={itemVariants}>
                    <label 
                      htmlFor="message" 
                      className={`block text-[13.5px] font-medium mb-2 transition-all duration-300 ${
                        focusedField === "message" 
                          ? 'text-white' 
                          : 'text-white'
                      }`}
                    >
                      Message
                    </label>
                    <div className="relative">
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("message")}
                        onBlur={() => setFocusedField(null)}
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-secondary/50 border-2 border-transparent rounded-xl focus:outline-none focus:border-primary/50 transition-all resize-none text-white placeholder-white/40 autofill:bg-transparent"
                        placeholder="Tell me about your project..."
                        style={{
                          backgroundColor: 'hsl(var(--secondary) / 0.5)',
                        }}
                      />
                      {/* Focus overlay effect */}
                      {focusedField === "message" && (
                        <motion.div
                          className="absolute inset-0 rounded-xl pointer-events-none"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          style={{
                            boxShadow: '0 0 0 2px hsl(var(--primary) / 0.5)',
                          }}
                        />
                      )}
                    </div>
                  </motion.div>

                  <motion.button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-semibold transition-all flex items-center justify-center gap-2 relative overflow-hidden border-none"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02, boxShadow: "0 10px 40px hsl(var(--primary) / 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0"
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative z-10 text-sm">Send Message</span>
                    <motion.div
                      className="relative z-10"
                      // animate={{ x: [0, 5, 0] }}
                      // transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <AiOutlineSend className="w-5 h-5" />
                    </motion.div>
                  </motion.button>
                </motion.div>
              </motion.form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}