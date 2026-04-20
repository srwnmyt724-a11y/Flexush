@tailwind base;
@tailwind components;
@tailwind utilities;

/* Definition of the design system. All colors, gradients, fonts, etc should be defined here. 
All colors MUST be HSL.
*/

@layer base {
  :root {
    --background: 220 25% 10%;
    --foreground: 210 20% 92%;

    --card: 220 20% 14%;
    --card-foreground: 210 20% 92%;

    --popover: 220 20% 14%;
    --popover-foreground: 210 20% 92%;

    --primary: 200 80% 55%;
    --primary-foreground: 220 25% 10%;

    --secondary: 220 18% 18%;
    --secondary-foreground: 210 20% 92%;

    --muted: 220 15% 20%;
    --muted-foreground: 215 12% 55%;

    --accent: 40 95% 55%;
    --accent-foreground: 220 25% 10%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;

    --border: 220 15% 22%;
    --input: 220 15% 22%;
    --ring: 200 80% 55%;

    --radius: 0.75rem;

    --discord: 235 86% 65%;
    --kick: 145 100% 45%;
    --donate: 35 95% 55%;
    --youtube: 0 100% 50%;
    --tiktok: 270 70% 60%;

    --link-gradient-from: 220 20% 16%;
    --link-gradient-to: 220 25% 12%;

    --sidebar-background: 0 0% 98%;
    --sidebar-foreground: 240 5.3% 26.1%;
    --sidebar-primary: 240 5.9% 10%;
    --sidebar-primary-foreground: 0 0% 98%;
    --sidebar-accent: 240 4.8% 95.9%;
    --sidebar-accent-foreground: 240 5.9% 10%;
    --sidebar-border: 220 13% 91%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;

    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;

    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;

    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;

    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;

    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;

    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;

    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;

    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
    --sidebar-background: 240 5.9% 10%;
    --sidebar-foreground: 240 4.8% 95.9%;
    --sidebar-primary: 224.3 76.3% 48%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 240 3.7% 15.9%;
    --sidebar-accent-foreground: 240 4.8% 95.9%;
    --sidebar-border: 240 3.7% 15.9%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground;
  }
}

@layer utilities {
  .particle {
    position: absolute;
    border-radius: 9999px;
    background: hsl(var(--primary) / 0.35);
    box-shadow: 0 0 14px hsl(var(--primary) / 0.35), 0 0 28px hsl(var(--accent) / 0.16);
    animation-name: particle-float;
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
    animation-direction: alternate;
  }
}

@keyframes particle-float {
  0% {
    transform: translate3d(0, 0, 0) scale(0.9);
    opacity: 0.3;
  }
  25% {
    transform: translate3d(12px, -8px, 0) scale(1.0);
    opacity: 0.7;
  }
  50% {
    transform: translate3d(-6px, -18px, 0) scale(1.05);
    opacity: 0.85;
  }
  75% {
    transform: translate3d(8px, -24px, 0) scale(0.95);
    opacity: 0.5;
  }
  100% {
    transform: translate3d(-4px, -12px, 0) scale(1.0);
    opacity: 0.35;
  }
}

@media (prefers-reduced-motion: reduce) {
  .particle {
    animation: none;
  }
}
