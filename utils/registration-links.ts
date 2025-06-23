// Google Forms Registration Links
// Update these URLs when you receive the actual Google Forms links

export const REGISTRATION_LINKS = {
  // General Registration
  general: "https://forms.google.com/general-registration", // Replace with actual link

  // Sports Events
  football: "https://forms.google.com/football-registration", // Replace with actual link
  basketball: "https://forms.google.com/basketball-registration", // Replace with actual link
  swimming: "https://forms.google.com/swimming-registration", // Replace with actual link
  athletics: "https://forms.google.com/athletics-registration", // Replace with actual link

  // Cultural Events
  battleOfBands: "https://forms.google.com/battle-of-bands-registration", // Replace with actual link
  dance: "https://forms.google.com/dance-registration", // Replace with actual link
  drama: "https://forms.google.com/drama-registration", // Replace with actual link
  art: "https://forms.google.com/art-registration", // Replace with actual link

  // Other
  volunteer: "https://forms.google.com/volunteer-registration", // Replace with actual link
  sponsor: "https://forms.google.com/sponsor-inquiry", // Replace with actual link
}

// Utility function to open registration form
export const openRegistrationForm = (eventType: keyof typeof REGISTRATION_LINKS) => {
  const url = REGISTRATION_LINKS[eventType]
  if (url && url !== "https://forms.google.com/general-registration") {
    window.open(url, "_blank")
  } else {
    // Fallback - you can customize this message
    alert("Registration form will be available soon! Please check back later.")
  }
}
