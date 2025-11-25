"use client"

import type React from "react"

import { Star } from "lucide-react"
import { useEffect, useState } from "react"

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "vturb-smartplayer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        id: string
      }
    }
  }
}

export default function GelenksResetPage() {
  const [viewerCount, setViewerCount] = useState(592)

  useEffect(() => {
    const script = document.createElement("script")
    script.src =
      "https://scripts.converteai.net/9c43125c-42f3-489c-b79f-8814b94ee357/players/69259aeab4565a02eb38542b/v4/player.js"
    script.async = true
    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
    }
  }, [])

  useEffect(() => {
    const updateViewerCount = () => {
      setViewerCount((prev) => {
        const change = Math.random() > 0.5 ? 1 : -1
        const variation = Math.floor(Math.random() * 3) + 1
        const newCount = prev + change * variation
        return Math.max(580, Math.min(620, newCount))
      })
    }

    const interval = setInterval(updateViewerCount, 3000 + Math.random() * 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Top Banner */}
      <div className="bg-[#d32f2f] text-white text-center py-2 px-4">
        <p className="text-sm">Bevor unbrauchbar! Heilung</p>
      </div>

      {/* Hero Section */}
      <div className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 leading-tight">
          Eine <span className="text-[#d32f2f]">30-Sekunden-Gelenk-Wiederherstellungstechnik</span> lindert Schmerzen,{" "}
          die durch Reibung zwischen den Knochen verursacht werden.
        </h1>

        {/* Video Section - Vturb Player */}
        <div className="mb-8 flex justify-center">
          <vturb-smartplayer
            id="vid-69259aeab4565a02eb38542b"
            style={{ display: "block", margin: "0 auto", width: "100%", maxWidth: "400px" }}
          />
        </div>

        <div className="text-center mb-12">
          <p className="text-gray-700 font-medium flex items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
            </span>
            <span className="text-lg">
              <span className="font-bold text-red-600 transition-all duration-500">{viewerCount}</span> Die Leute
              schauen jetzt zu...
            </span>
          </p>
        </div>

        {/* Doctor Section */}
        <div className="bg-gray-100 rounded-lg p-8 mb-12">
          <div className="flex flex-col items-center mb-6">
            <img
              src="/images/editedimage-1764071904637.png"
              alt="Dr. Köby Staphensson Ludwig"
              className="w-48 h-64 object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-bold mb-2">Dr. Köby Staphensson Ludwig Orthopäde, Experten</h3>
          </div>
          <div className="text-sm text-gray-700 leading-relaxed space-y-3">
            <p>
              Hallo, ich bin Dr. Köby Staphensson Ludwig, ein Spezialist für Orthopädie mit über 10 Jahren Erfahrung in
              der Behandlung von Gelenkerkrankungen in Deutschland.
            </p>
            <p>
              Haben Sie Schmerzen beim Treppensteigen? Knackt oder knirscht Ihr Knie? Schmerzen, die durch Gelenkreibung
              zwischen den Knochen verursacht werden, betreffen viele Menschen in Deutschland. Diese Bedingung kann auch
              die Lebensqualität erheblich beeinträchtigen und die Tätigkeit einschränken.
            </p>
            <p>
              Ich entwickelte diese Präsentation auf der ICO-Konferenz (International ICO Congress Board of
              Orthopedics). In dieser Zeremonie, die seit langem besteht, werde ich wissenschaftlich nachgewiesene
              natürliche Methoden aufdecken, die helfen, den Gelenkspalt wiederherzustellen, Schmerzen zu lindern und
              Entzündungen zu reduzieren.
            </p>
            <p className="font-semibold">
              Glauben Sie mir, dies wird sich im Inneren Ihres Körpers erheblich verändern.
            </p>
          </div>
        </div>

        {/* Comparison Section */}
        <div className="mb-12">
          <p className="text-center text-gray-700 mb-6 text-lg">
            In einem Monat-Gelenkschmerzen und Schmerzen verschwinden.
          </p>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center">
              <img
                src="/normal-knee-x-ray-with-blue-arrows-showing-good-jo.jpg"
                alt="Normale Gelenkspalt"
                className="w-full h-auto rounded-lg mb-2"
              />
              <p className="text-blue-600 font-semibold">
                normale
                <br />
                Gelenkspalt
              </p>
            </div>
            <div className="text-center">
              <img
                src="/damaged-knee-x-ray-with-red-arrows-showing-reduced.jpg"
                alt="Verlust des Gelenkspalts"
                className="w-full h-auto rounded-lg mb-2"
              />
              <p className="text-red-600 font-semibold">
                Verlust des
                <br />
                Gelenkspalts
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-600 text-center leading-relaxed">
            Ihre Arthritis ist nur einen Moment von der Heilung entfernt. Nutze dieses schmerzhafte Gefühl, das dein
            Leben macht, oder deine Liebe wird enden.
          </p>
        </div>

        {/* Product Image */}
        <div className="mb-8">
          <img
            src="/red-supplement-bottle-with-pills-scattered-around.jpg"
            alt="Produkt"
            className="w-full h-auto rounded-lg"
          />
        </div>

        <p className="text-center text-gray-700 mb-12 leading-relaxed">
          Eine einfachere, aber für Überraschungen sorgende <span className="font-semibold">Formel</span> in
          Lebensmitteln zu finden, die seit vielen Jahren unternommen wurden und nicht vom Körper absorbiert werden,
          Vitamine und Mineralien auf natürliche Weise erhalten.
        </p>

        {/* Ingredients Section */}
        <div className="mb-12">
          <img
            src="/honey-jar-with-ginger-lemon-and-garlic-on-wooden-t.jpg"
            alt="Natürliche Zutaten"
            className="w-full h-auto rounded-lg"
          />
        </div>

        <p className="text-sm text-gray-700 mb-12 leading-relaxed">
          Ergebnisse können variieren. Manche Menschen stellen nur drei Wochen ein, andere dauern mehrere Monate.
          Wichtig ist, dass Sie den Empfehlungen folgen und regelmäßig und streng durchführen. Gemeinsam arbeiten wir
          daran, Ihre Gelenkgesundheit zu verbessern und Ihnen zu ermöglichen, ein Leben ohne Schmerzen zu führen.
        </p>

        {/* Testimonials Section */}
        <div className="space-y-6">
          <TestimonialCard
            name="Sabine Huber"
            rating={5}
            text="Ich hätte nie gedacht, dass eine natürliche Methode so effektiv sein kann. Nach 4 Wochen kann ich endlich wieder schmerzfrei laufen! Die Schmerzen in meinem Knie sind fast vollständig verschwunden. Die einfache Anwendung macht es noch besser - ich kann alles problemlos in meinen Alltag integrieren."
          />

          <TestimonialCard
            name="Klaus Leonhard"
            rating={5}
            text="Nach Jahren mit Knieschmerzen kann ich jetzt wieder joggen! Unglaublich! Das Knacken und Knirschen, das mich jahrelang begleitet hat, ist weg. Ich bin wieder aktiv und genieße mein Leben in vollen Zügen."
          />

          <TestimonialCard
            name="Maria Schmidt"
            rating={5}
            text="Meine Gelenkschmerzen sind nach nur 3 Wochen deutlich besser. Ich kann wieder Treppen steigen, ohne vor Schmerz das Gesicht zu verziehen. Die morgendliche Steifheit ist fast vollständig verschwunden. Ich bin so dankbar, dass ich diese Methode gefunden habe."
          />

          <TestimonialCard
            name="Thomas Wagner"
            rating={5}
            text="Skeptisch war ich zunächst schon - aber die Ergebnisse sprechen für sich! Meine Knie fühlen sich jetzt viel beweglicher an. Die Schmerzen sind deutlich weniger geworden und ich kann endlich wieder mit meinen Enkeln spielen. Eine echte Lebensqualitätsverbesserung!"
          />

          <TestimonialCard
            name="Petra Müller"
            rating={5}
            text="Einfach fantastisch! Nach zwei Monaten sind meine Gelenkschmerzen zu 90% verschwunden. Ich hätte nie gedacht, dass es so gut funktioniert. Die natürlichen Inhaltsstoffe geben mir ein sicheres Gefühl, und die Ergebnisse sprechen für sich. Mein Arzt war auch beeindruckt von der Verbesserung!"
          />

          <TestimonialCard
            name="Andreas Klein"
            rating={5}
            text="Ich bin begeistert! Diese Methode hat mein Leben verändert. Früher konnte ich kaum laufen ohne Schmerzmittel - jetzt brauche ich sie nicht mehr. Die Beweglichkeit meiner Gelenke hat sich deutlich verbessert. Ich kann endlich wieder meinen Hobbys nachgehen und mein Leben genießen."
          />

          <TestimonialCard
            name="Erika Fischer"
            rating={5}
            text="Die natürliche Herangehensweise hat mich überzeugt. Nach 5 Wochen bin ich praktisch schmerzfrei! Die tägliche Anwendung ist so einfach und die Ergebnisse sind erstaunlich. Meine Lebensqualität hat sich enorm verbessert. Danke für diese wunderbare Methode!"
          />

          <TestimonialCard
            name="Wolfgang Bauer"
            rating={5}
            text="Ich hatte bereits viele andere Mittel ausprobiert, aber nichts hat so gut gewirkt. Nach 6 Wochen sind meine Knieprobleme deutlich besser. Das Beste daran: keine Nebenwirkungen! Ich fühle mich insgesamt fitter und beweglicher. Absolut empfehlenswert!"
          />

          <TestimonialCard
            name="Gabriele Schulz"
            rating={5}
            text="Fantastische Ergebnisse! Meine Gelenkschmerzen sind Geschichte. Ich kann jetzt wieder problemlos Sport treiben und lange Spaziergänge machen. Die Steifheit am Morgen ist verschwunden und ich fühle mich wie neugeboren. Diese Methode hat mein Leben wirklich verändert!"
          />

          <TestimonialCard
            name="Michael Werner"
            rating={5}
            text="Nach nur 4 Wochen merke ich einen riesigen Unterschied! Die Schmerzen beim Treppensteigen sind weg. Ich hatte schon mit einer Operation geliebäugelt, aber das ist jetzt nicht mehr nötig. Die natürliche Methode hat perfekt funktioniert. Ich bin sehr zufrieden und empfehle es jedem weiter!"
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 mt-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm leading-relaxed">
          <p className="mb-4">
            *Diese Anleitung enthält nur dann, der nicht für die persönlichen Beratung durch die Behandlungsempfehlung
            Ihres Arztes beabsichtigt ist. Wenn Sie Gesundheitsprobleme haben oder über die Verwendung dieser Produkte
            besorgt sind, sollten Sie mit einer medizinischen Fachkraft sprechen. Die Aussagen auf dieser Seite wurden
            nicht von der Food and Drug Administration (FDA) bewertet und sind nicht zur Diagnose, Behandlung, Heilung
            oder Verhinderung von Krankheit gedacht. Die Ergebnisse können variieren, und die individuelle Erfahrung
            hängt von vielen verschiedenen Faktoren ab.
          </p>
          <p>© 2025 Gelenk-Reset. Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </div>
  )
}

function TestimonialCard({ name, rating, text }: { name: string; rating: number; text: string }) {
  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-semibold text-lg">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-gray-900">{name}</p>
          <div className="flex gap-1">
            {Array.from({ length: rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-700 leading-relaxed">{text}</p>
    </div>
  )
}
