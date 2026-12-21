import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			fontFamily: {
				'sans': ['"Noto Sans"', 'system-ui', 'sans-serif'],
				'serif': ['"Noto Serif"', 'serif'],
			},
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				brand: {
					primary: 'hsl(var(--brand-primary))',
					surface: 'hsl(var(--brand-surface))'
				},
				teal: {
					light: 'hsl(var(--teal-light))',
					accent: 'hsl(var(--teal-accent))',
					dark: 'hsl(var(--teal-dark))',
					text: 'hsl(var(--sacred-text))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				'fade-in': {
					'0%': { opacity: '0', transform: 'translateY(20px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'scale-in': {
					'0%': { transform: 'scale(0.95)', opacity: '0' },
					'100%': { transform: 'scale(1)', opacity: '1' }
				},
				'slide-up': {
					'0%': { transform: 'translateY(100px)', opacity: '0' },
					'100%': { transform: 'translateY(0)', opacity: '1' }
				},
				'teal-glow': {
					'0%, 100%': { filter: 'drop-shadow(0 0 10px hsl(var(--teal-accent) / 0.3))' },
					'50%': { filter: 'drop-shadow(0 0 20px hsl(var(--teal-accent) / 0.6))' }
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-10px)' }
				},
				'aurora-drift': {
					'0%, 100%': { backgroundPosition: '0% 50%' },
					'50%': { backgroundPosition: '100% 50%' }
				},
				'orb-drift': {
					'0%, 100%': { transform: 'translate(0px, 0px) rotate(0deg)' },
					'33%': { transform: 'translate(-30px, 40px) rotate(6deg)' },
					'66%': { transform: 'translate(40px, -20px) rotate(-4deg)' }
				},
				'orb-breathe': {
					'0%, 100%': { transform: 'translate(0px, 0px) scale(1)', opacity: '0.1' },
					'25%':      { transform: 'translate(-30px, 40px) scale(1.08)', opacity: '0.45' },
					'50%':      { transform: 'translate(25px, -20px) scale(0.95)', opacity: '0.2' },
					'75%':      { transform: 'translate(-15px, 25px) scale(1.1)', opacity: '0.5' }
				},
				'marquee-scroll': {
					'0%':   { transform: 'translateX(0)' },
					'100%': { transform: 'translateX(-50%)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.6s ease-out',
				'scale-in': 'scale-in 0.5s ease-out',
				'slide-up': 'slide-up 0.8s ease-out',
				'teal-glow': 'teal-glow 3s ease-in-out infinite',
				'float': 'float 4s ease-in-out infinite',
				'aurora-drift': 'aurora-drift 18s ease-in-out infinite',
				'orb-drift-slow': 'orb-drift 28s ease-in-out infinite',
				'orb-drift-slower': 'orb-drift 40s ease-in-out infinite',
				'orb-breathe-a': 'orb-breathe 13s ease-in-out 0s infinite',
				'orb-breathe-b': 'orb-breathe 17s ease-in-out -5s infinite',
				'orb-breathe-c': 'orb-breathe 21s ease-in-out -11s infinite',
				'orb-breathe-d': 'orb-breathe 26s ease-in-out -3s infinite',
				'orb-breathe-e': 'orb-breathe 19s ease-in-out -15s infinite',
				'marquee-scroll': 'marquee-scroll 95s linear infinite'
			},
			backgroundImage: {
				'gradient-divine': 'var(--gradient-divine)',
				'gradient-spiritual': 'var(--gradient-spiritual)',
				'gradient-peaceful': 'var(--gradient-peaceful)'
			},
			boxShadow: {
				'peaceful': 'var(--shadow-peaceful)',
				'divine': 'var(--shadow-divine)',
				'glow': 'var(--shadow-glow)'
			}
		}
	},
	plugins: [animate],
} satisfies Config;
