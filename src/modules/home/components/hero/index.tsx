import { Github } from "@medusajs/icons"
import { Button, Heading } from "@medusajs/ui"
import Link from "next/link"
import Image from "next/image"
import heroImg from "../../../common/icons/hero1.jpeg"

const Hero = () => {
  return (
    <div className="h-[75vh] w-full border-b border-ui-border-base relative bg-ui-bg-subtle">
      {/* Background image (fills the hero) */}
      <Image src={heroImg} alt="Hero background" fill className="object-cover" priority />

      {/* Navigation Bar */}
      <nav className="absolute top-0 left-0 right-0 z-20 bg-white/80 backdrop-blur-sm border-b border-ui-border-base">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            

            {/* Navigation Menu */}
            <div className="hidden md:flex items-center space-x-8 mx-auto">
              <Link 
                href="/store" 
                className="text-ui-fg-subtle hover:text-ui-fg-base transition-colors duration-200"
              >
                Shop
              </Link>
              <Link 
                href="/about" 
                className="text-ui-fg-subtle hover:text-ui-fg-base transition-colors duration-200"
              >
                About
              </Link>
              <Link 
                href="/contact" 
                className="text-ui-fg-subtle hover:text-ui-fg-base transition-colors duration-200"
              >
                Contact Us
              </Link>
              <Link 
                href="/blog" 
                className="text-ui-fg-subtle hover:text-ui-fg-base transition-colors duration-200"
              >
                Blog
              </Link>
              <Link 
                href="/crystals-benefits" 
                className="text-ui-fg-subtle hover:text-ui-fg-base transition-colors duration-200"
              >
                Crystals Benefits
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button className="text-ui-fg-base hover:text-ui-fg-subtle">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center small:p-32 gap-6">
        <span>
          <Heading
            level="h1"
            className="text-3xl leading-10 text-ui-fg-base font-normal"
          >
           
          </Heading>
        </span>
      </div>
    </div>
  )
}

export default Hero