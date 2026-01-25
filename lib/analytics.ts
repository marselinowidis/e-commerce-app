import ReactGA from "react-ga4"

export const initGA = (measurementId: string) => {
  if (typeof window !== "undefined" && measurementId) {
    ReactGA.initialize(measurementId)
  }
}

export const logPageView = (path: string) => {
  if (typeof window !== "undefined") {
    ReactGA.send({ hitType: "pageview", page: path })
  }
}

export const logEvent = (category: string, action: string, label?: string) => {
  if (typeof window !== "undefined") {
    ReactGA.event({
      category,
      action,
      label,
    })
  }
}

export const logCustomEvent = (eventName: string, params?: Record<string, any>) => {
  if (typeof window !== "undefined") {
    ReactGA.event(eventName, params)
  }
}
