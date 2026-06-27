import { Navbar } from '@/components/layout/Navbar';
import { AssessmentFlow } from '@/components/assessment/AssessmentFlow';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Take the Assessment',
  description: 'Answer 4 quick questions and get a personalized baby naming package recommendation.',
};

export default function AssessmentPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 pb-12">
        <div className="text-center mb-4 px-4">
          <h1 className="text-2xl md:text-3xl font-heading text-primary">Find Your Perfect Package</h1>
          <p className="text-body mt-2">Takes less than 30 seconds</p>
        </div>
        <AssessmentFlow />
      </main>
    </>
  );
}
