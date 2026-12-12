export interface CookieSection {
  id: string;
  title: string;
  summary: string;
  content: string[];
}

export const cookieSections: CookieSection[] = [
  {
    id: "introduction",
    title: "1. Introduction",
    summary: "Overview of how and why ProjectAPI uses cookies and similar tracking technologies.",
    content: [
      "ProjectAPI ('we', 'our', or 'us') uses cookies and similar technologies (such as local storage, web beacons, and pixels) on our platform, developer tools, and website (collectively, the 'Service').",
      "This Cookie Policy explains what cookies are, which types of cookies we use, why we use them, and how you can manage your cookie preferences. It should be read alongside our Privacy Policy and Terms of Service.",
      "By continuing to browse or use our Service, you agree to our use of cookies as described in this policy, unless you have disabled them through your browser or cookie preference settings."
    ],
  },
  {
    id: "what-are-cookies",
    title: "2. What Are Cookies?",
    summary: "Definition of HTTP cookies and how browser storage mechanisms function on our platform.",
    content: [
      "Cookies are small text files stored on your device (computer, tablet, or smartphone) when you visit a website. They are widely used to make websites work efficiently, enhance user experience, and provide reporting data to website owners.",
      "Cookies set by the website owner (in this case, ProjectAPI) are called 'first-party cookies'. Cookies set by parties other than ProjectAPI are called 'third-party cookies'. Third-party cookies enable third-party features or functionalities to be provided on or through the website (e.g., analytics, customer support, and payment gateways).",
      "We also utilize local storage and session storage objects in your browser to maintain application state, authentication state, and user interface preferences securely."
    ],
  },
  {
    id: "categories-of-cookies",
    title: "3. Categories of Cookies We Use",
    summary: "Detailed breakdown of essential, functional, analytics, and security cookies.",
    content: [
      "Essential Cookies (Strictly Necessary): These cookies are required for the operation of our platform. They enable core functionality such as user authentication, session security, load balancing, and account access. You cannot opt out of these cookies as the platform cannot function properly without them.",
      "Functional & Preference Cookies: These cookies allow our platform to remember choices you make (such as your username, preferred theme, language selection, or regional settings) to provide enhanced, personalized features.",
      "Analytics & Performance Cookies: We use these cookies (including Vercel Analytics and Speed Insights) to collect information about how visitors interact with our website and dashboard. This helps us analyze traffic patterns, detect bugs, measure performance, and continuously improve our developer experience.",
      "Security & Authentication Tokens: Encrypted cookies and tokens that safeguard your API keys, prevent cross-site request forgery (CSRF), and verify your login credentials across active browser sessions."
    ],
  },
  {
    id: "third-party-services",
    title: "4. Third-Party Cookies & Analytics",
    summary: "Information regarding third-party tools integrated into ProjectAPI.",
    content: [
      "We partner with trusted third-party service providers who may also set cookies on your device when you visit our Service.",
      "Vercel Analytics & Speed Insights: Used to monitor web vitals, page load speeds, and anonymous usage statistics to ensure optimal performance across global edge nodes.",
      "Authentication Providers: If you log in via third-party identity providers (e.g., GitHub, Google), those providers may set cookies in accordance with their respective privacy policies.",
      "We do not sell, rent, or trade your cookie data or personal information to third-party advertisers or data brokers."
    ],
  },
  {
    id: "managing-cookies",
    title: "5. Managing and Disabling Cookies",
    summary: "Instructions on how to control or delete cookies through browser settings.",
    content: [
      "You have the right to choose whether or not to accept cookies. Most web browsers automatically accept cookies, but you can usually modify your browser settings to decline cookies if you prefer.",
      "Browser Controls: You can configure your browser (Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, etc.) to block or delete cookies. Note that blocking essential cookies may prevent you from logging into your ProjectAPI dashboard or utilizing key developer tools.",
      "Do Not Track (DNT): Some browsers incorporate 'Do Not Track' features. Because standards are still evolving, our systems currently do not respond to DNT signals.",
      "For more detailed information on how to manage cookies, visit www.allaboutcookies.org."
    ],
  },
  {
    id: "policy-updates",
    title: "6. Changes to This Cookie Policy",
    summary: "How we notify users about updates or modifications to our cookie practices.",
    content: [
      "We may update this Cookie Policy from time to time to reflect changes in technology, legal requirements, or our operational practices.",
      "When we make significant changes, we will post the updated policy on this page and revise the 'Last Updated' date at the top.",
      "We encourage you to review this Cookie Policy periodically to stay informed about our use of cookies and related technologies."
    ],
  },
  {
    id: "contact-us",
    title: "7. Contact Us",
    summary: "How to reach out to the ProjectAPI team with privacy or cookie inquiries.",
    content: [
      "If you have any questions, comments, or concerns about this Cookie Policy or our data privacy practices, please contact our privacy team:",
      "Email: privacy@projectapi.dev",
      "Support Portal: https://projectapi.dev/docs#support",
      "ProjectAPI Legal & Compliance Department, Developer Ecosystems."
    ],
  },
];
