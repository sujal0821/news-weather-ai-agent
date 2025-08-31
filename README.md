# N8N AI Chat Agent - Next.js 14 Frontend

A modern, responsive chat interface built with Next.js 14 that connects to your N8N AI Agent webhook.

## ✨ Features

- **Modern UI**: Built with Next.js 14 App Router and TailwindCSS
- **Real-time Chat**: Instant message display with typing indicators
- **Responsive Design**: Works perfectly on mobile and desktop
- **Error Handling**: Graceful error handling with user-friendly messages
- **Auto-scroll**: Automatically scrolls to new messages
- **Clean Architecture**: TypeScript support with proper type definitions

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Configure Your N8N Webhook

Update the webhook URL in `app/page.tsx`:

```typescript
// Replace YOUR_N8N_URL with your actual N8N instance URL
await fetch("https://YOUR_N8N_URL/webhook/e5616171-e3b5-4c39-81d4-67409f9fa60a", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ 
    text: userMessage.text, 
    chatId: "user-123" 
  })
})
```

### 3. Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
├── app/
│   ├── globals.css          # Global styles with Tailwind
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main chat interface
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
├── tsconfig.json            # TypeScript configuration
└── next.config.js           # Next.js configuration
```

## 🎨 Customization

### Styling
- Modify `tailwind.config.js` to customize colors and animations
- Update `app/globals.css` for custom component styles
- Adjust chat bubble colors in the CSS classes

### Functionality
- Modify the message structure in the `Message` interface
- Add additional fields to the webhook payload
- Implement user authentication if needed

## 🔧 Build for Production

```bash
npm run build
npm start
```

## 📱 Responsive Design

The chat interface is fully responsive and includes:
- Mobile-first design approach
- Flexible chat bubble sizing
- Touch-friendly input controls
- Optimized spacing for different screen sizes

## 🚨 Error Handling

The app includes comprehensive error handling:
- Network request failures
- Invalid responses from the webhook
- User-friendly error messages
- Graceful fallbacks

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
