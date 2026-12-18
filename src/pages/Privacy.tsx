import LegalLayout from "@/components/LegalLayout";
import { Card } from "@/components/ui/card";

const Privacy = () => {
  return (
    <LegalLayout>
      <Card className="p-8 md:p-12 shadow-peaceful">
        <div className="prose prose-slate max-w-none">
          <h1 className="text-4xl font-bold text-teal-text mb-2 font-serif">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-8">
            Last Updated: 17 December 2026
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">Introduction</h2>
            <p className="text-foreground leading-relaxed mb-4">
              Welcome to Rhema, a Scripture memorization and meditation application operated by <strong>Agape Labs Ltd</strong> ("we," "our," or "us"). We are committed to protecting your personal data and respecting your privacy rights under the General Data Protection Regulation (GDPR) and other applicable data protection laws.
            </p>
            <p className="text-foreground leading-relaxed">
              This Privacy Policy explains how we collect, use, share, and protect your personal information when you use our mobile application and related services (collectively, the "Service").
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">1. Data Controller</h2>
            <p className="text-foreground leading-relaxed mb-2">
              The data controller responsible for your personal data is:
            </p>
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-foreground mb-1"><strong>Agape Labs Ltd</strong></p>
              <p className="text-foreground mb-1">2 Gas Street</p>
              <p className="text-foreground mb-1">Coventry, CV4FG</p>
              <p className="text-foreground mb-1">United Kingdom</p>
              <p className="text-foreground mb-1">Email: <a href="mailto:team@agapelabs.co.uk" className="text-teal-accent hover:underline">team@agapelabs.co.uk</a></p>
              <p className="text-foreground">Phone: +44 07701073329</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">2. Information We Collect</h2>

            <h3 className="text-xl font-semibold text-foreground mb-3">2.1 Personal Information You Provide</h3>
            <p className="text-foreground leading-relaxed mb-2">When you create an account with Rhema, we collect:</p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li><strong>Email address</strong> - Used for account creation, authentication, and communication</li>
              <li><strong>First name</strong> - Used to personalize your experience</li>
              <li><strong>Last name</strong> - Used to personalize your experience</li>
            </ul>

            <h3 className="text-xl font-semibold text-foreground mb-3">2.2 Authentication Information</h3>
            <p className="text-foreground leading-relaxed mb-2">We support multiple authentication methods:</p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li><strong>Google Sign-In</strong> - When you authenticate via Google, we receive your name and email address from your Google account</li>
              <li><strong>Apple Sign-In</strong> - When you authenticate via Apple, we receive your name and email address (or Apple's private relay email) from your Apple ID</li>
              <li><strong>Email/Password</strong> - Managed securely through Supabase Authentication</li>
            </ul>

            <h3 className="text-xl font-semibold text-foreground mb-3">2.3 User-Generated Content</h3>
            <p className="text-foreground leading-relaxed mb-2">We store content you create within the app:</p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li>Custom verse lists you create</li>
              <li>Meditation sessions you configure</li>
              <li>Progress data related to your Scripture memorization</li>
              <li>Practice session history and statistics</li>
              <li><strong>Meditation prompts</strong> - The text you type when you ask the app to create a meditation, a short summary of the AI's result (the meditation theme and how many verses it chose), and, if the request fails, the error message, including whether the AI's safety filters blocked your prompt</li>
            </ul>

            <h3 className="text-xl font-semibold text-foreground mb-3">2.4 Usage and Technical Information</h3>
            <p className="text-foreground leading-relaxed mb-2">We automatically collect certain technical information:</p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li>Device information (device type, operating system version)</li>
              <li>App usage statistics (features used, session duration)</li>
              <li>Error logs and crash reports for app stability</li>
              <li>IP address and general location (country level)</li>
              <li><strong>Session replay recordings</strong> - A recording of the in-app screens you see and the taps you make during your first session in the app, made with PostHog. All text and images are hidden in these recordings, so they show the layout of each screen but not what you read or type. We use them to see where people get stuck when getting started.</li>
            </ul>

            <h3 className="text-xl font-semibold text-foreground mb-3">2.5 Onboarding Questionnaire</h3>
            <p className="text-foreground leading-relaxed mb-2">When you first set up Rhema, we ask a few questions so we can suggest a plan that suits you. Everyone is asked about:</p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li>What draws you to Rhema</li>
              <li>How many Bible verses you already know</li>
              <li>What's on your heart in this season, which we use to suggest a starter plan</li>
              <li>What gets in the way of memorising Scripture</li>
              <li>The pace you'd like to go at</li>
              <li>Your preferred Bible translation</li>
              <li>Where you heard about Rhema</li>
            </ul>
            <p className="text-foreground leading-relaxed mb-2">Only if you tick the optional box agreeing to it, we also collect:</p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li>Where you are in your walk with Jesus</li>
              <li>Whether you prayed the short prayer before your first day</li>
            </ul>
            <p className="text-foreground leading-relaxed mb-4">
              Your answers are stored with your account in Supabase and sent to PostHog, our analytics provider, so we can suggest a plan, understand who uses Rhema and improve the app. The second group is about your faith; please see "Information about your faith" in Section 4. Most questions can be skipped.
            </p>

            <h3 className="text-xl font-semibold text-foreground mb-3">2.6 Plans, Progress and Reminders</h3>
            <p className="text-foreground leading-relaxed mb-2">To run the app and keep your place, we store:</p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li>The plans you start, pause or finish, and your progress through each day</li>
              <li>Your memorisation progress, including verses in your Vault and how well you know them</li>
              <li>Your results in practice games</li>
              <li>The state of your tree (for example, whether you have planted it and how it is growing)</li>
              <li>The reminder times you choose</li>
            </ul>
            <p className="text-foreground leading-relaxed mb-4">
              We also send events about this activity to PostHog so we can see which parts of the app help people most.
            </p>

            <h3 className="text-xl font-semibold text-foreground mb-3">2.7 Subscription Information</h3>
            <p className="text-foreground leading-relaxed mb-4">
              If you subscribe to Rhema Pro, we receive your subscription status (for example, whether you are on a free trial, which plan you chose, and when it renews or ends) from Apple or Google through RevenueCat. We never see or store your card or bank details.
            </p>

            <h3 className="text-xl font-semibold text-foreground mb-3">2.8 "Can't afford Pro?" Requests</h3>
            <p className="text-foreground leading-relaxed mb-4">
              If you apply for free access to Rhema Pro, we collect your name, country, email address, the situation you choose, and any message you add. We store this in Supabase so we can review your request and reply to you. We record in PostHog that a request was sent and which situation was chosen, but not your name, email address or message.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-foreground mb-3">2.9 How You Found Rhema (Install Attribution)</h3>
            <p className="text-foreground leading-relaxed mb-2">
              When we advertise Rhema, we want to know which ads lead to people installing and using the app, so we can stop paying for ads that don't help anyone. We use <strong>AppsFlyer</strong> for this. When you open the app, AppsFlyer receives:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li>A random ID it creates for your installation, and the ID your device's app store gives to Rhema (on iPhone, the "identifier for vendor", which is the same only across apps from Agape Labs)</li>
              <li>Device information (device model, operating system version, app version, language) and your IP address</li>
              <li>The app store's install referral details and, on iPhone, a token from Apple that says whether you came from an Apple Ads advert</li>
              <li>When you finish signing up, finish setting up the app, or start Rhema Pro. Your subscription events reach AppsFlyer from RevenueCat together with your account's user ID</li>
            </ul>
            <p className="text-foreground leading-relaxed mb-4">
              We do <strong>not</strong> use your device's advertising identifier (the IDFA on iPhone or the advertising ID on Android), so Rhema never asks to track you and does not follow what you do in other companies' apps or websites. AppsFlyer does not receive your name, your email address or anything you read, write or practise in the app. If you came from an ad, AppsFlyer tells the ad network (for example Apple Ads or Meta) that the install or one of the events above came from that ad, so the ad network can report on it. Apple's privacy-preserving SKAdNetwork reports for iPhone are anonymous and cannot be linked to you.
            </p>

            <h3 className="text-xl font-semibold text-foreground mb-3">2.10 Recite (Saying a Verse Aloud)</h3>
            <p className="text-foreground leading-relaxed mb-2">
              In plan days you can say a verse from memory instead of typing it. This is called Recite. When you use it:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li>The app asks for microphone access the first time you tap the microphone, never before. If you only type, it never asks</li>
              <li>While the microphone is listening (from when you tap it until you stop, pause, or move on), the app sends the sound straight from your device to <strong>Google Gemini</strong>, which turns it into text. It also sends some of the verse’s less common words and your phone’s variety of English (for example, UK English), so the words are spelled correctly</li>
              <li>The audio does not pass through our servers, and we do not record or keep it. Our server only gives your device a one-time key for that session, after checking you are signed in. To set it up, it receives the same verse words and variety of English, and keeps neither</li>
              <li>The text Google sends back stays on your device. The app compares it with the verse to show which words you got right, and then discards it. We do not store it or send it to analytics</li>
              <li>We record the result, as we do when you type: how much of the verse you recalled, whether you spoke or typed, and how many hints you used</li>
            </ul>
            <p className="text-foreground leading-relaxed mb-4">
              We use your voice only to turn it into text. We do not use it to identify you. You can turn off microphone access at any time in your device's settings and keep typing.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-foreground mb-3">2.10 Our Website</h3>
            <p className="text-foreground leading-relaxed mb-4">
              When you visit rhema-app.com, we use PostHog to count visits without cookies. We record which pages you view, the website that sent you, your browser and device type, and whether you tap a link to the App Store or Google Play. Nothing is stored on your device, and visits are not linked to a Rhema account. To tell visitors apart, PostHog turns your IP address and browser details into a code mixed with a random value it deletes every day, so we cannot follow you from one day to the next. Your IP address is then discarded and is not used to look up your location.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">3. How We Use Your Information</h2>
            <p className="text-foreground leading-relaxed mb-2">We use your personal data for the following purposes:</p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li><strong>Service Provision</strong> - To provide, maintain, and improve the Rhema app functionality</li>
              <li><strong>Authentication</strong> - To create and manage your account securely</li>
              <li><strong>Personalization</strong> - To customize your experience and track your progress</li>
              <li><strong>Communication</strong> - To send important service updates, security alerts, and support messages</li>
              <li><strong>Analytics</strong> - To understand how users interact with our app and improve features, including reviewing the text of meditation prompts to understand what users ask for</li>
              <li><strong>Measuring our advertising</strong> - To learn which of our ads lead people to install and use Rhema (see Section 2.9)</li>
              <li><strong>Security</strong> - To detect, prevent, and address technical issues, fraud, and abuse</li>
              <li><strong>Legal Compliance</strong> - To comply with applicable laws and regulations</li>
              <li><strong>Subscription Management</strong> - To unlock Rhema Pro for subscribers and to review requests for free Pro access</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">4. Legal Basis for Processing (GDPR)</h2>
            <p className="text-foreground leading-relaxed mb-2">We process your personal data under the following legal bases:</p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li><strong>Contractual Necessity</strong> - To provide the Service you signed up for: your account, plans, progress, reminders, Rhema Pro, creating meditations you ask for, and turning your voice into text when you use Recite</li>
              <li><strong>Legitimate Interests</strong> - To understand how Rhema is used and improve it (analytics and session replay), to measure which of our ads work (install attribution), to review "Can't afford Pro?" requests, and to keep the Service secure and prevent fraud and abuse. You can object to this at any time (see Section 9)</li>
              <li><strong>Consent</strong> - Where we ask for it, such as for push notifications, marketing emails and the optional faith question described below. You can withdraw consent at any time</li>
              <li><strong>Legal Obligation</strong> - To comply with legal requirements</li>
            </ul>
            <p className="text-foreground leading-relaxed">
              <strong>Sensitive information in meditation prompts.</strong> What you type in a meditation prompt may reveal information about your religious beliefs or your health. We use this text only to generate your meditation and for the analytics described in Section 3. Please do not include names or other details that identify you or other people. You can ask us to delete your prompts at any time by contacting us (see Section 14).
            </p>
            {/*
              Relies on the explicit consent checkbox on the onboarding Welcome screen
              (Rhema · Onboarding design, E.3). Do not publish this wording until that
              checkbox is live in the app.
            */}
            <p className="text-foreground leading-relaxed mt-4">
              <strong>Information about your faith.</strong> Where you are in your walk with Jesus, and whether you prayed the short prayer before your first day (see Section 2.5), can reveal your religious beliefs. UK data protection law treats this as "special category" data and gives it extra protection. We only ask that question, and only store and use these answers, if you give your <strong>explicit consent</strong> by ticking a box that is separate from signing up and unticked to begin with. If you leave it unticked, we skip that question, don't record whether you prayed, and you can use all of Rhema in the same way.
            </p>
            <p className="text-foreground leading-relaxed mt-4">
              With your consent, we use these answers to tailor Rhema to you and to understand the community we serve and improve Rhema, including through PostHog, our analytics provider. We share them only with the service providers listed in Section 6, and never for advertising. You can withdraw your consent at any time by emailing <a href="mailto:team@agapelabs.co.uk" className="text-teal-accent hover:underline">team@agapelabs.co.uk</a>. We will then delete your faith answers from our database and ask PostHog to delete them too. Withdrawing does not affect anything we did before you withdrew.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">5. Data Storage and Security</h2>
            <p className="text-foreground leading-relaxed mb-4">
              Your data is stored securely using <strong>Supabase</strong>, a secure cloud database platform, on servers in London, United Kingdom. We implement industry-standard security measures including:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li>Encryption in transit (TLS/SSL)</li>
              <li>Encryption at rest for sensitive data</li>
              <li>Regular security audits and updates</li>
              <li>Access controls and authentication measures</li>
              <li>Secure backup procedures</li>
            </ul>
            <p className="text-foreground leading-relaxed">
              While we take reasonable measures to protect your data, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">6. Data Sharing and Third Parties</h2>
            <p className="text-foreground leading-relaxed mb-2">We use the following service providers to run Rhema. Each one only processes your data to provide its service to us:</p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li><strong>Supabase</strong> - Our database and account sign-in. Stores your account, onboarding answers, plans and progress, and "Can't afford Pro?" requests.</li>
              <li><strong>Google and Apple (Sign-In)</strong> - Let you sign in with your Google account or Apple ID. They share your name and email address with us.</li>
              <li><strong>PostHog</strong> - Product analytics and session replay. Receives events about how you use the app, device information, your account's user ID, name and email address, your onboarding answers (your faith answer only if you have consented), and recordings of your first session's in-app screens (with all text and images hidden). It also stores meditation prompts, summaries of AI results and error messages, and uses automated AI tools to summarise and group them. We use it to understand how Rhema is used and to improve it. Hosted in the United States.</li>
              <li><strong>RevenueCat</strong> - Manages subscriptions. Receives your account's user ID and your purchase and subscription status from Apple or Google, so we know whether to unlock Rhema Pro. Hosted in the United States.</li>
              <li><strong>Firebase (Google)</strong> - Sends push notifications, such as your reminders, using Firebase Cloud Messaging. Receives a notification token for your device.</li>
              <li><strong>Apple App Store and Google Play</strong> - Process payments for Rhema Pro. Your payment is handled entirely by Apple or Google; we never see your card details.</li>
              <li><strong>Google Gemini</strong> - The AI model that creates meditations and powers Recite. For meditations, it receives the text you type and returns suggested verses and a theme. For Recite, it receives the sound from your microphone while it is listening, with some of the verse’s words and your variety of English, and returns the words it heard (see Section 2.10).</li>
              <li><strong>AppsFlyer</strong> - Measures which of our ads lead to installs and sign-ups (install attribution). Receives the information described in Section 2.9, and shares with an ad network only whether an install or event came from that network's ad. We have turned off AppsFlyer's options to share extra data with ad networks for ad targeting. Based in Israel, with data stored in the United States and the European Union.</li>
              <li><strong>API.Bible</strong> - Provides Bible text for some translations. When you read one of these translations, the app tells API.Bible that the text was displayed, as its publishers' licences require. This includes your device's identifier (an ID the app store provides to the app) and a random session ID, but not your name, email address or account ID. Hosted in the United States.</li>
            </ul>
            <p className="text-foreground leading-relaxed mb-2">We may also share your data:</p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li><strong>Legal Requirements</strong> - When required by law, court order, or governmental authority</li>
              <li><strong>Business Transfers</strong> - In connection with a merger, acquisition, or sale of assets (with notice to you)</li>
            </ul>
            <p className="text-foreground leading-relaxed">
              We do <strong>not</strong> sell your personal data to third parties. We do <strong>not</strong> use your data to target ads at you, and we do not let ad networks build a profile of you. The only advertising-related sharing is the ad measurement described in Section 2.9.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">7. International Data Transfers</h2>
            <p className="text-foreground leading-relaxed mb-4">
              Your data may be transferred to and processed in countries outside the UK/EEA where our service providers operate. When we transfer data internationally, we ensure appropriate safeguards are in place, such as:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li>Standard Contractual Clauses approved by the European Commission</li>
              <li>Adequacy decisions for countries with equivalent data protection</li>
              <li>Other legally approved transfer mechanisms</li>
            </ul>
            <p className="text-foreground leading-relaxed">
              In particular, <strong>PostHog</strong> (analytics and session replay), <strong>RevenueCat</strong> (subscriptions), <strong>Google Gemini</strong> (creating meditations and Recite) and <strong>API.Bible</strong> (Bible text) process your data in the United States, and <strong>AppsFlyer</strong> (install attribution) processes it in the United States and the European Union. For UK data, appropriate safeguards include the UK International Data Transfer Agreement, the UK Addendum to the EU Standard Contractual Clauses, or the UK–US data bridge where the recipient is certified under it.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">8. Data Retention</h2>
            <p className="text-foreground leading-relaxed mb-4">
              We retain your personal data only for as long as necessary to fulfill the purposes outlined in this Privacy Policy:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li><strong>Account Data</strong> - Retained while your account is active. You can delete your account at any time in the app (Profile, then Delete account). This removes your account, your sign-in and the data linked to it from our database straight away; copies in backups are removed within 90 days. Subscription records held by Apple, Google and RevenueCat are kept by them for their own legal and billing purposes; email us if you would like us to ask RevenueCat to delete yours</li>
              <li><strong>Faith Answers</strong> - Retained only while your consent stands. Deleted when you withdraw consent or delete your account</li>
              <li><strong>"Can't afford Pro?" Requests</strong> - Retained while we review your request and for as long as any free Pro access we give you lasts</li>
              <li><strong>Recite</strong> - We do not keep your voice or the text made from it. Google processes the audio to transcribe it under its Gemini API terms</li>
              <li><strong>Usage Data</strong> - Typically retained for up to 2 years for analytics purposes. Deleting your account in the app does not automatically remove analytics data held by PostHog; email us and we will delete it</li>
              <li><strong>Install Attribution Data</strong> - Retained by AppsFlyer for up to 2 years. Email us and we will ask AppsFlyer to delete the data it holds about your device</li>
              <li><strong>Legal Requirements</strong> - Some data may be retained longer if required by law</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">9. Your Rights Under GDPR</h2>
            <p className="text-foreground leading-relaxed mb-4">
              As a data subject under GDPR, you have the following rights:
            </p>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-1">Right of Access</h4>
                <p className="text-foreground leading-relaxed">Request a copy of the personal data we hold about you.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-1">Right to Rectification</h4>
                <p className="text-foreground leading-relaxed">Request correction of inaccurate or incomplete data.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-1">Right to Erasure ("Right to be Forgotten")</h4>
                <p className="text-foreground leading-relaxed">Request deletion of your personal data under certain circumstances.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-1">Right to Restriction of Processing</h4>
                <p className="text-foreground leading-relaxed">Request that we limit how we use your data.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-1">Right to Data Portability</h4>
                <p className="text-foreground leading-relaxed">Receive your data in a structured, commonly used format and transmit it to another controller.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-1">Right to Object</h4>
                <p className="text-foreground leading-relaxed">Object to processing based on legitimate interests or for direct marketing purposes.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-1">Right to Withdraw Consent</h4>
                <p className="text-foreground leading-relaxed">Withdraw consent at any time where processing is based on consent.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-1">Right to Lodge a Complaint</h4>
                <p className="text-foreground leading-relaxed">File a complaint with your local data protection authority (UK: Information Commissioner's Office).</p>
              </div>
            </div>

            <p className="text-foreground leading-relaxed mt-4">
              To exercise any of these rights, please contact us at <a href="mailto:team@agapelabs.co.uk" className="text-teal-accent hover:underline">team@agapelabs.co.uk</a>. We will respond to your request within one month.
            </p>
            <p className="text-foreground leading-relaxed mt-4">
              <strong>Automated decisions.</strong> Rhema uses your answers to suggest a plan, and you can always choose a different one. We do not make any decisions about you by automated means that have legal or similarly significant effects.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">10. Cookies and Tracking</h2>
            <p className="text-foreground leading-relaxed mb-4">
              Our mobile app does not use cookies in the traditional web sense. However, we may use similar technologies such as:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li>Local storage for app preferences and session management</li>
              <li>Analytics with <strong>PostHog</strong>, which records events about how you use the app and links them to your account</li>
              <li>Session replay with <strong>PostHog</strong>, which records the in-app screens you see and the taps you make during your first session, with all text and images hidden</li>
              <li>Install attribution with <strong>AppsFlyer</strong>, which reads your device's app-specific ID to learn whether you came from one of our ads (Section 2.9). It does not use your advertising identifier and does not track you across other companies' apps</li>
              <li>Authentication tokens to maintain your logged-in session</li>
            </ul>
            <p className="text-foreground leading-relaxed mb-4">
              Our website, rhema-app.com, does not set cookies or store anything on your device. It counts visits with PostHog in cookieless mode, as described in Section 2.10.
            </p>
            <p className="text-foreground leading-relaxed">
              You can control some of these through your device settings, though disabling certain features may limit app functionality. There is currently no setting in the app to turn off analytics or session replay. If you would like us to stop analytics, session replay or install attribution for your account, or to delete the analytics or attribution data held about you, email us at <a href="mailto:team@agapelabs.co.uk" className="text-teal-accent hover:underline">team@agapelabs.co.uk</a>.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">11. Children's Privacy</h2>
            <p className="text-foreground leading-relaxed">
              Rhema does not have age restrictions and may be used by individuals of all ages. However, we do not knowingly collect personal information from children under 13 (or applicable age in your jurisdiction) without parental consent. If you believe we have inadvertently collected such information, please contact us immediately.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">12. Rhema Pro Subscriptions</h2>
            <p className="text-foreground leading-relaxed mb-4">
              Rhema is free to use. <strong>Rhema Pro</strong> is an optional subscription that unlocks extra features:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li>You can choose a monthly or yearly subscription, with a free trial where one is offered</li>
              <li>Payments are taken and billed by Apple (App Store) or Google (Google Play), not by us. We never see your card details</li>
              <li>You can manage or cancel your subscription at any time in your Apple ID or Google Play account settings</li>
              <li>If you don't subscribe, or your subscription ends, you can keep using the free version of Rhema</li>
              <li>If you can't afford Pro, you can apply for free access from the "Can't afford Pro?" option in the app. See Section 2.8 for what we collect when you apply</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">13. Changes to This Privacy Policy</h2>
            <p className="text-foreground leading-relaxed">
              We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of material changes by:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4 text-foreground">
              <li>Posting the updated policy with a new "Last Updated" date</li>
              <li>Sending you an email notification (for significant changes)</li>
              <li>Where appropriate, telling you in the app</li>
            </ul>
            <p className="text-foreground leading-relaxed">
              Your continued use of the Service after changes constitutes acceptance of the updated Privacy Policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">14. Contact Us</h2>
            <p className="text-foreground leading-relaxed mb-4">
              If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-foreground mb-1"><strong>Email:</strong> <a href="mailto:team@agapelabs.co.uk" className="text-teal-accent hover:underline">team@agapelabs.co.uk</a></p>
              <p className="text-foreground mb-1"><strong>Phone:</strong> +44 07701073329</p>
              <p className="text-foreground mb-1"><strong>Mail:</strong></p>
              <p className="text-foreground mb-1">Agape Labs Ltd</p>
              <p className="text-foreground mb-1">2 Gas Street</p>
              <p className="text-foreground">Coventry, CV4FG, United Kingdom</p>
            </div>
          </section>

          <section className="mb-4">
            <h2 className="text-2xl font-semibold text-teal-text mb-4">15. Supervisory Authority</h2>
            <p className="text-foreground leading-relaxed mb-2">
              If you are located in the UK or EEA and have concerns about our data practices, you have the right to lodge a complaint with your local supervisory authority:
            </p>
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-foreground mb-1"><strong>UK Information Commissioner's Office (ICO)</strong></p>
              <p className="text-foreground mb-1">Website: <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-teal-accent hover:underline">https://ico.org.uk</a></p>
              <p className="text-foreground">Phone: 0303 123 1113</p>
            </div>
          </section>
        </div>
      </Card>
    </LegalLayout>
  );
};

export default Privacy;
