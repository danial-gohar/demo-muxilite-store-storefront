import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import { Text, clx } from "@medusajs/ui"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import MedusaCTA from "@modules/layout/components/medusa-cta"

export default async function Footer() {
  const { collections } = await listCollections({
    fields: "*products",
  })
  const productCategories = await listCategories()

  return (
    <footer className="bg-black text-white">
      <div className="content-container w-full">
        {/* Top area: 3-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-16">
          {/* LEFT: Newsletter / subscription + brand */}
          <div className="space-y-6">
            <h3 className="txt-compact-large font-semibold">
              STAY POSTED + UNLOCK EXCLUSIVE OFFERS
            </h3>
            <p className="text-ui-fg-muted max-w-md">
              Keep up with all things MUXiLite + save on your next $35+ order.
            </p>

            <form className="space-y-4 max-w-md">
              <div className="flex items-center border border-ui-border-base rounded px-4 py-3">
                <input
                  aria-label="Phone"
                  placeholder="Phone"
                  className="bg-transparent outline-none w-full text-ui-fg-subtle"
                />
                <button type="button" className="ml-4 text-white text-ui-fg-base">
                  →
                </button>
              </div>
              <div className="flex items-center border border-ui-border-base rounded px-4 py-3">
                <input
                  aria-label="Email"
                  placeholder="Email"
                  className="bg-transparent outline-none w-full text-ui-fg-subtle"
                />
                <button type="button" className="ml-4 text-white text-ui-fg-base">
                  →
                </button>
              </div>

              <p className="text-xs text-ui-fg-muted">
                By subscribing to MUXiLite, you agree to our Terms of Use and
                acknowledge our Privacy Policy and consent to receive marketing
                messages.
              </p>
            </form>

            <div className="mt-6">
              <LocalizedClientLink
                href="/"
                className="inline-block txt-compact-large font-semibold"
              >
                MUXiLite
              </LocalizedClientLink>
            </div>
          </div>

          {/* MIDDLE: Customer Service (list) */}
          <div>
            <h3 className="txt-compact-large font-semibold">CUSTOMER SERVICE</h3>
            <p className="text-ui-fg-muted max-w-md mt-2">
              Operating hours are from 9am-9pm EST Monday-Friday and 9am-6pm EST
              Saturday. Reach out today!
            </p>

            <ul className="mt-6 space-y-2 text-ui-fg-subtle txt-small">
              <li>customerservice@muxilite.com</li>
              <li>1-855-440-7474</li>
              <li>Order Status</li>
              <li>Shipping Information</li>
              <li>Returns</li>
              <li>Contact Us</li>
              <li>Help & FAQs</li>
              <li>My Account</li>
              <li>Gift Card Balance</li>
            </ul>

            <div className="flex items-center gap-4 mt-6">
              {/* simple social icons placeholders */}
              <a
                aria-label="tiktok"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
              >
                <img src="/insta-white.svg" alt="Instagram" className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com" // Replace with your Instagram URL
                aria-label="instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/insta-white.svg" alt="Instagram" className="h-5 w-5" />
              </a>
              <a
                aria-label="facebook"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
              >
                <img src="/insta-white.svg" alt="Instagram" className="h-5 w-5" />
              </a>
              <a
                aria-label="twitter"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
              >
                <img src="/insta-white.svg" alt="Instagram" className="h-5 w-5" />
              </a>
              <a
                aria-label="youtube"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
              >
                <img src="/insta-white.svg" alt="Instagram" className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* RIGHT: About + image */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="max-w-xs">
              <h3 className="txt-compact-large font-semibold">ABOUT</h3>
              <p className="text-ui-fg-muted mt-2 txt-small">
                MUXiLite was inspired to create products that perform across all
                skin tones + types and hair textures.
              </p>

              <ul className="mt-4 space-y-2 text-ui-fg-subtle txt-small">
                <li>About the Brands</li>
                <li>Student Discounts</li>
                <li>Careers</li>
              </ul>
            </div>

            <div className="rounded-lg overflow-hidden">
              {/* Place an image at public/images/footer-person.jpg and it will show here */}
              <img
                src="muxilite.png"
                alt="footer visual"
                
              />
            </div>
          </div>
        </div>

        {/* Bottom area: copyright / links / CTA */}
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-6 border-t border-ui-border-base pt-8 pb-4">
          <Text className="txt-compact-small text-ui-fg-muted">
            © {new Date().getFullYear()} MUXiLite Store. All rights reserved.
          </Text>

          <div className="flex items-center gap-6">
            <MedusaCTA />
            <div className="flex items-center gap-4 text-ui-fg-muted txt-small">
              <span className="inline-flex items-center gap-2">
                <img src="usa.svg" alt="US" className="w-5 h-5" />
                <span>United States</span>
                <span className="mx-2">|</span>
                <span>English</span>
              </span>

              <nav className="flex gap-4">
                <a className="hover:text-ui-fg-base">Privacy</a>
                <a className="hover:text-ui-fg-base">Terms of Use</a>
                <a className="hover:text-ui-fg-base">Refund Policy</a>
                <a className="hover:text-ui-fg-base">Accessibility</a>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
