import './globals.css';
import AmbientField from '../components/AmbientField';
import IntroLoader from '../components/IntroLoader';

export const metadata = {
  title: 'Abhishek S — Java Developer',
  description:
    'Abhishek S — Java Developer specializing in Spring Boot, REST APIs, and backend engineering.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <IntroLoader />
        <AmbientField />
        {children}
      </body>
    </html>
  );
}
