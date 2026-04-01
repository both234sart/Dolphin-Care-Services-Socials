/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Facebook, Send, Mail, Heart, Waves } from "lucide-react";

export default function App() {
  const links = [
    {
      name: "Facebook Page",
      url: "https://www.facebook.com/share/1CVX3Mp4zv/?mibextid=wwXIfr",
      icon: <Facebook className="w-5 h-5" />,
      color: "from-ocean-blue to-aqua-blue",
    },
    {
      name: "Telegram Contact",
      url: "https://t.me/dolphincareservices",
      icon: <Send className="w-5 h-5" />,
      color: "from-aqua-blue to-teal-green",
    },
    {
      name: "Email Us",
      url: "mailto:enquirydolpcareservices@gmail.com?subject=Inquiry%20about%20Healthcare%20Services&body=Hello%20Dolphin%20Care%20Services,%0A%0AI%20would%20like%20to%20inquire%20about...",
      icon: <Mail className="w-5 h-5" />,
      color: "from-teal-green to-ocean-blue",
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-6 bg-white">
      {/* Subtle Animated Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-20 -left-20 w-64 h-64 bg-aqua-blue/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-20 -right-20 w-96 h-96 bg-teal-green/5 rounded-full blur-3xl"
        />
      </div>

      {/* Content Container */}
      <main className="relative z-10 w-full max-w-md flex flex-col items-center text-center">
        {/* Logo/Icon Area */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-8 relative"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-ocean-blue to-aqua-blue rounded-full flex items-center justify-center shadow-xl shadow-aqua-blue/20">
            <Waves className="w-12 h-12 text-white" />
          </div>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -bottom-2 -right-2 bg-teal-green p-2 rounded-full shadow-lg"
          >
            <Heart className="w-4 h-4 text-white fill-white" />
          </motion.div>
        </motion.div>

        {/* Branding */}
        <motion.h1
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-3xl font-bold text-ocean-blue tracking-tight mb-3"
        >
          Dolphin Care Services
        </motion.h1>
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-ocean-blue/70 text-sm leading-relaxed mb-10 px-4"
        >
          Providing trusted healthcare support with compassion and professionalism.
        </motion.p>

        {/* Links */}
        <div className="w-full space-y-4">
          {links.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02, translateY: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`group flex items-center justify-between w-full p-4 rounded-2xl bg-white border border-ocean-blue/5 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden`}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${link.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${link.color} text-white shadow-lg shadow-aqua-blue/10`}>
                  {link.icon}
                </div>
                <span className="font-semibold text-ocean-blue tracking-wide">
                  {link.name}
                </span>
              </div>
              
              <motion.div
                initial={{ x: -5, opacity: 0 }}
                whileHover={{ x: 0, opacity: 1 }}
                className="text-teal-green"
              >
                <Heart className="w-4 h-4 fill-current" />
              </motion.div>
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-16 text-ocean-blue/50 text-xs font-medium tracking-widest uppercase"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="h-px w-8 bg-ocean-blue/10" />
            <span>We are here to support your care needs</span>
            <div className="h-px w-8 bg-ocean-blue/10" />
          </div>
          <p className="mt-4 opacity-30">&copy; {new Date().getFullYear()} Dolphin Care Services</p>
        </motion.footer>
      </main>
    </div>
  );
}
