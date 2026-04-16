"use client"

import { MagneticButton } from "@/components/magnetic-button"
import { useReveal } from "@/hooks/use-reveal"
import { Check, Sparkles, Beer } from "lucide-react"

export function PricingSection() {
  const { ref, isVisible } = useReveal(0.3)

  return (
    <section
      ref={ref}
      className="flex h-screen w-screen shrink-0 snap-start items-center px-4 pt-20 md:px-12 md:pt-0 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div
          className={`mb-12 transition-all duration-700 md:mb-16 ${
            isVisible ? "translate-y-0 opacity-100" : "-translate-y-12 opacity-0"
          }`}
        >
          <h2 className="mb-2 font-sans text-5xl font-light tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Simple Pricing
          </h2>
          <p className="font-mono text-sm text-foreground/60 md:text-base">/ Start from just ₹199</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          {[
            {
              name: "Spliqour Pro",
              price: "₹199",
              description: "Perfect for liquor businesses and retail operations.",
              icon: Beer,
              features: [
                "Smart inventory management",
                "GST & compliance ready",
                "Barcode & billing integration",
                "Mobile app access",
                "Basic analytics",
                "Email support",
              ],
              direction: "left",
            },
            {
              name: "SPGST Pro",
              price: "₹199",
              description: "Advanced GST automation for professionals.",
              icon: Sparkles,
              features: [
                "API-first architecture",
                "Advanced automation tools",
                "Workflow builder",
                "Priority support",
                "Custom integrations",
                "Advanced analytics",
              ],
              direction: "right",
              highlighted: true,
            },
          ].map((plan, i) => (
            <PricingCard key={i} plan={plan} index={i} isVisible={isVisible} />
          ))}
        </div>

        <div
          className={`mt-12 text-center transition-all duration-700 md:mt-16 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          style={{ transitionDelay: "600ms" }}
        >
          <p className="mb-4 text-sm text-foreground/80 md:text-base">
            Need a custom solution? Contact our sales team for enterprise pricing.
          </p>
          <MagneticButton variant="secondary" size="lg">
            Get in Touch
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}

function PricingCard({
  plan,
  index,
  isVisible,
}: {
  plan: {
    name: string
    price: string
    description: string
    features: string[]
    direction: string
    highlighted?: boolean
    icon?: any
  }
  index: number
  isVisible: boolean
}) {
  const getRevealClass = () => {
    if (!isVisible) {
      return plan.direction === "left" ? "-translate-x-16 opacity-0" : "translate-x-16 opacity-0"
    }
    return "translate-x-0 opacity-100"
  }

  const Icon = plan.icon

  return (
    <div
      className={`transition-all duration-700 ${getRevealClass()}`}
      style={{
        transitionDelay: `${index * 150 + 200}ms`,
      }}
    >
      <div
        className={`relative rounded-2xl border transition-all duration-300 p-8 md:p-12 shadow-xl backdrop-blur-xl ${
          plan.highlighted
            ? "border-blue-500/60 bg-gradient-to-br from-blue-600/20 via-blue-400/10 to-violet-500/10 ring-2 ring-blue-400/20 hover:ring-4 hover:shadow-blue-400/20"
            : "border-foreground/10 bg-white/5 hover:border-blue-400/40 hover:shadow-lg"
        } group hover:-translate-y-1`}
      >
        {plan.highlighted && (
          <div className="mb-4 inline-block rounded-full bg-gradient-to-r from-blue-500/80 to-violet-500/80 px-4 py-1 text-xs font-semibold text-white shadow-lg ring-2 ring-blue-400/30 animate-pulse">
            <span className="mr-1">✨</span> Popular
          </div>
        )}
        <div className="mb-4 flex items-center gap-3">
          {Icon && <Icon className={`h-7 w-7 ${plan.highlighted ? "text-blue-400" : "text-amber-400"}`} />}
          <h3 className="font-sans text-3xl font-semibold text-foreground drop-shadow-sm tracking-tight">{plan.name}</h3>
        </div>
        <p className="mb-6 text-base text-foreground/70 font-medium">{plan.description}</p>

        <div className="mb-8 flex items-baseline gap-2">
          <span className="font-sans text-5xl font-bold text-foreground drop-shadow-sm">{plan.price}</span>
          <span className="font-mono text-base text-foreground/60">/month</span>
        </div>

        <MagneticButton
          variant={plan.highlighted ? "primary" : "secondary"}
          size="lg"
          className={`mb-8 w-full transition-all duration-300 ${plan.highlighted ? "scale-105 shadow-lg shadow-blue-400/20" : "hover:scale-105"}`}
        >
          {plan.highlighted ? "Get Started (Best Value)" : "Get Started"}
        </MagneticButton>

        <div className="space-y-4 border-t border-foreground/10 pt-8">
          {plan.features.map((feature, i) => (
            <div key={i} className="flex items-start gap-3">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-400/80" />
              <span className="text-sm text-foreground/90 font-medium">{feature}</span>
            </div>
          ))}
        </div>
        {plan.highlighted && (
          <div className="absolute -top-4 -right-4 h-16 w-16 rounded-full bg-blue-400/20 blur-2xl opacity-60 pointer-events-none" />
        )}
      </div>
    </div>
  )
}
