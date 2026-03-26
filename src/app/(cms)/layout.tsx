import '../globals.css'

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html suppressHydrationWarning>
      <body id="outstatic" className="bg-background text-text-primary">
        {children}
      </body>
    </html>
  )
}