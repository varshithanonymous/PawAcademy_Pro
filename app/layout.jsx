export const metadata = {
  title: "PawAcademy Pro - Create a dog training website offering puppy training, obedience classes, behavioral modification, and private lessons. Feature training philosophy, success stories, class schedules, trainer credentials, and training tips blog. Form should collect dog age/breed, training goals, behavioral issues, training experience, and owner availability.```",
  description: "Discover PawAcademy Pro, the leading solution for Create a dog training website offering puppy training, obedience classes, behavioral modification, and private lessons. Feature training philosophy, success stories, class schedules, trainer credentials, and training tips blog. Form should collect dog age/breed, training goals, behavioral issues, training experience, and owner availability.```"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, fontFamily: 'Inter, sans-serif' }}>{children}</body>
    </html>
  );
}