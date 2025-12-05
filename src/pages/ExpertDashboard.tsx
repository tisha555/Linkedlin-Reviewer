import { useState, useEffect } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import type { Review } from '../lib/supabase';



type ExpertDashboardProps = {
  onBack: () => void;
};

type ReviewWithDetails = Review & {
  user_name?: string;
  package_name?: string;
};

export function ExpertDashboard({ onBack }: ExpertDashboardProps) {
  const { user, profile } = useAuth();
  const [reviews, setReviews] = useState<ReviewWithDetails[]>([]);
  const [selectedReview, setSelectedReview] = useState<ReviewWithDetails | null>(null);
  const [loading, setLoading] = useState(true);

  const [resumeFeedback, setResumeFeedback] = useState('');
  const [linkedinFeedback, setLinkedinFeedback] = useState('');
  const [overallRating, setOverallRating] = useState(7);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('reviews')
        .select(`
          *,
          profiles!reviews_user_id_fkey(full_name),
          packages(name)
        `)
        .eq('expert_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedReviews = (data || []).map((review) => ({
        ...review,
        user_name: review.profiles?.full_name,
        package_name: review.packages?.name,
      }));

      setReviews(formattedReviews);
    } catch (error) {
      console.error('Error loading reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReview || !user) return;

    setSubmitting(true);

    try {
      const feedbackData = {
        review_id: selectedReview.id,
        expert_id: user.id,
        resume_feedback: { content: resumeFeedback },
        linkedin_feedback: { content: linkedinFeedback },
        overall_rating: overallRating,
      };

      const { error: feedbackError } = await supabase
        .from('feedback')
        .insert(feedbackData);

      if (feedbackError) throw feedbackError;

      await supabase
        .from('reviews')
        .update({
          status: 'completed',
          completed_at: new Date().toISOString(),
        })
        .eq('id', selectedReview.id);

      alert('Feedback submitted successfully!');

      setSelectedReview(null);
      setResumeFeedback('');
      setLinkedinFeedback('');
      setOverallRating(7);
      loadReviews();
    } catch (error) {
      console.error('Error submitting feedback:', error);
      alert('Something went wrong. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartReview = async (review: ReviewWithDetails) => {
    try {
      await supabase
        .from('reviews')
        .update({ status: 'in_review' })
        .eq('id', review.id);

      setSelectedReview(review);
      loadReviews();
    } catch (error) {
      console.error('Error starting review:', error);
    }
  };

  if (selectedReview) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <button
              onClick={() => setSelectedReview(null)}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Reviews</span>
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-xl shadow-md p-8 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Review Details</h2>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-gray-600">User:</span>
                <span className="ml-2 font-medium">{selectedReview.user_name}</span>
              </div>
              <div>
                <span className="text-gray-600">Package:</span>
                <span className="ml-2 font-medium">{selectedReview.package_name}</span>
              </div>
              <div>
                <a
                  href={selectedReview.linkedin_url || '#'}
                  target="_blank"
                  className="text-blue-600 hover:text-blue-700 inline-flex items-center"
                >
                  View Profile <ExternalLink className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Submit Feedback</h2>

            <form onSubmit={handleSubmitFeedback} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Resume Feedback
                </label>
                <textarea
                  value={resumeFeedback}
                  onChange={(e) => setResumeFeedback(e.target.value)}
                  rows={6}
                  className="w-full border rounded-lg p-2"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  LinkedIn Feedback
                </label>
                <textarea
                  value={linkedinFeedback}
                  onChange={(e) => setLinkedinFeedback(e.target.value)}
                  rows={6}
                  className="w-full border rounded-lg p-2"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit & Complete Review'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Expert Dashboard</h1>
              <p className="text-gray-600">Hello, {profile?.full_name}</p>
            </div>
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Assigned Reviews</h2>

          {loading ? (
            <p className="text-gray-600">Loading...</p>
          ) : reviews.length === 0 ? (
            <p className="text-gray-500">No assigned reviews.</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border p-6 rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {review.user_name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {review.package_name} •{' '}
                        {new Date(review.submitted_at).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700">
                      {review.status.toUpperCase()}
                    </span>
                  </div>

                  <button
                    onClick={() => handleStartReview(review)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    {review.status === 'in_review'
                      ? 'Continue Review'
                      : 'Start Review'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}