
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="relative flex flex-col h-screen w-full overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src="https://ik.imagekit.io/fwqphsval/Flight_should_come_202510271023.mp4?updatedAt=1761540816797" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 z-10"></div>
      </div>
      
      <header className="relative z-20 flex items-center justify-center p-4 sm:p-6 w-full">
        <h1 className="text-3xl font-bold tracking-tight text-white font-headline">
          AirScribe
        </h1>
      </header>

      <main className="relative z-20 flex flex-col items-center justify-center flex-grow text-center text-white p-4">
        <div className="max-w-3xl">
          <h2 className="text-5xl font-bold md:text-7xl font-headline">
            Advanced CVR Analysis & Management
          </h2>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground">
            Real-time monitoring, AI-powered incident detection, and comprehensive reporting for modern aviation safety.
          </p>
          <div className="mt-8">
            <Link href="/dashboard">
              <Button size="lg">
                Enter Dashboard <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
