import { Target, Zap, Shield, Users, Award, Clock } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: Target,
      title: 'ATS-Optimized',
      description: 'Ensure your resume passes Applicant Tracking Systems with keyword optimization and proper formatting.',
    },
    {
      icon: Zap,
      title: 'Quick Turnaround',
      description: 'Get expert feedback within 3-7 days. Priority options available for urgent job applications.',
    },
    {
      icon: Shield,
      title: 'Confidential & Secure',
      description: 'Your information is encrypted and handled with complete confidentiality. We never share your data.',
    },
    {
      icon: Users,
      title: 'Industry Experts',
      description: 'Reviewed by professionals with 10+ years of recruitment and HR experience across industries.',
    },
    {
      icon: Award,
      title: 'Proven Results',
      description: 'Our clients report 3x more interview callbacks after implementing our recommendations.',
    },
    {
      icon: Clock,
      title: 'Lifetime Support',
      description: 'Get continued support with revisions and updates. We are invested in your career success.',
    },
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose ResumeReview?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professional resume and LinkedIn reviews that help you stand out from the competition
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition"
            >
              <feature.icon className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
