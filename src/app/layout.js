import './globals.css';

export const metadata = {
  title: 'Ankurana Learning Cafe',
  description: 'Creating environments where students learn how to think. What if the biggest problem in education isn\'t lack of knowledge? What if it\'s lack of ownership?',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
