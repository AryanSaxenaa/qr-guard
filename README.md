# QR-Guard: Advanced Quick Response Security Interceptor

## 1. Introduction
QR-Guard is a specialized security application designed to mitigate the risks associated with Quick Response (QR) code interactions on mobile devices. As QR codes become ubiquitous for payments, information sharing, and authentication, they have simultaneously emerged as a significant vector for cyberattacks. QR-Guard serves as a protective layer, intercepting and analyzing scanned data before exposing the user to potentially malicious content.

## 2. The Need for Enhanced Security

### 2.1 The Opacity Problem
The fundamental design flaw of QR codes, from a security perspective, is their opacity. A human user cannot discern the payload of a QR code—whether it is a legitimate menu like `restaurant.com/menu` or a malicious credential harvester like `login-secure-banking.com`—simply by looking at the matrix. This "blind trust" model exploits user curiosity and the implicit assumption of safety in physical objects.

### 2.2 The Threat of "Quishing" (QR Phishing)
Cybercriminals increasingly utilize QR codes to bypass traditional email filters and firewalls. Common attack vectors include:
*   **Malicious Redirection:** Sending users to spoofed login pages to steal credentials.
*   **Drive-by Downloads:** Initiating automatic downloads of malware or spyware upon scanning.
*   **Command Injection:** Triggering unauthorized actions on the device, such as joining compromised Wi-Fi networks or initiating calls to premium-rate numbers.

### 2.3 The Link Shortening Vulnerability
Attackers frequently obfuscate malicious URLs using legitimate link shortening services (e.g., bit.ly, tinyurl). This technique hides the true destination domain, effectively bypassing a savvy user's ability to visually verify the link before clicking. A standard QR scanner will simply display the shortened link, offering no insight into the final, potentially dangerous destination.

## 3. The Solution: QR-Guard
QR-Guard addresses these vulnerabilities by introducing a "zero-trust" interrogation stage between the physical scan and the digital action. It does not simply open links; it acts as a forensic tool that dissects, traces, and evaluates the payload.

### 3.1 Architecture Overview
The application is built on a modern, high-performance stack ensuring speed and reliability:
*   **Core Framework:** Expo (React Native) for cross-platform native performance.
*   **Visual Engine:** NativeWind (Tailwind CSS) ensuring a responsive, high-contrast interface suitable for security-critical contexts.
*   **Analysis Engine:** A custom logic layer that performs heuristic analysis and network tracing.

## 4. Key Security Features

### 4.1 "X-Ray" URL Expansion
To counter the threat of obfuscated links, QR-Guard implements an innovative "X-Ray" capability. When a scanned code contains a shortened URL, the application autonomously initiates a secure HTTP `HEAD` request to the target server.
*   **Mechanism:** This request interrogates the server for headers and follows redirect chains (e.g., HTTP 301/302) to discover the final destination URL.
*   **Safety Protocol:** Crucially, this process halts before downloading the response body (HTML/JS), thereby preventing the execution of malicious scripts or drive-by downloads during the analysis phase.

### 4.2 Comprehensive Risk Scoring
The application assigns a risk status based on a multi-factor analysis of the resolved URL:
*   **Spoofing Detection:** Algorithms analyze the domain for homograph attacks (e.g., replacing 'o' with '0', 'l' with '1', or 'paypal' with 'paypa1').
*   **Top-Level Domain (TLD) Suspicion:** Flags domains associated with high-risk registries often used by bad actors.
*   **Heuristic Keyword Scanning:** Identifies patterns common in phishing campaigns (e.g., "secure", "login", "verify") appearing in non-standard contexts.

### 4.3 The "Security Interceptor" Interface
The user interface is designed to prevent accidental engagement:
*   **Explicit Confirmation:** Users are presented with a clear "Stop" or "Go" decision point.
*   **Data Revelation:** The full, resolved URL is displayed prominently, stripping away any masking or shortening.
*   **Visual Hazard Indicators:** The interface shifts color palettes (Green/Red) based on risk assessment, leveraging pre-attentive processing to alert the user to danger instantly.

## 5. Conclusion
QR-Guard effectively closes the security gap inherent in standard mobile QR scanning. By converting an opaque, trustworthy interaction into a transparent, verified transaction, it empowers users to navigate the physical-digital bridge with confidence. It transforms the mobile device from a vulnerable target into a hardened security endpoint.

## 6. Screenshots and Demo
<img width="551" height="1020" alt="image" src="https://github.com/user-attachments/assets/6a176019-3ae2-4a7b-b420-28f2c03fd7f2" />
<img width="567" height="1015" alt="image" src="https://github.com/user-attachments/assets/c4f1ea80-9379-4b48-8f1e-f893d5ffffb5" />
<img width="570" height="1006" alt="image" src="https://github.com/user-attachments/assets/8aabd6aa-b4a8-4000-bf57-b38274bb5595" />

Youtube Demo Link -
https://youtube.com/shorts/_bbs-hEurA0?si=Ks8AUlVLHVrAarol

## 7. How to run the app
# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
