import { Upload, UserCheck, FileCheck, Download } from 'lucide-react';

export function Works() {
  const steps = [
    {
      icon: Upload,
      title: 'Submit Your Documents',
      description: 'Upload your resume and provide your LinkedIn profile URL. Choose the review package that fits your needs.',
    },
    {
      icon: UserCheck,
      title: 'Expert Assignment',
      description: 'Our team assigns an industry expert who specializes in your field to review your materials.',
    },
    {
      icon: FileCheck,
      title: 'Detailed Review',
      description: 'Your expert conducts a comprehensive review, analyzing format, content, keywords, and overall impact.',
    },
    {
      icon: Download,
      title: 'Get Your Feedback',
      description: 'Receive detailed, actionable feedback with specific recommendations to improve your career materials.',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get expert feedback in four simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <step.icon className="w-8 h-8 text-blue-600" />
              </div>
              <div className="absolute top-8 left-1/2 w-full h-0.5 bg-blue-200 -z-10 hidden lg:block"
                   style={{ display: index === 3 ? 'none' : undefined }} />
              <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                {index + 1}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
