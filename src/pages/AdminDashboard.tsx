import { useState, useEffect } from 'react';
// import { ArrowLeft, Users, FileText, DollarSign } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, Review, Profile } from '../lib/supabase';

type AdminDashboardProps = {
  onBack: () => void;
};

type ReviewWithDetails = Review & {
  user_name?: string;
  expert_name?: string;
  package_name?: string;
};

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const { profile } = useAuth();
  const [reviews, setReviews] = useState<ReviewWithDetails[]>([]);
  const [experts, setExperts] = useState<Profile[]>([]);
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'reviews' | 'users' | 'experts'>('reviews');
  const [selectedReview, setSelectedReview] = useState<string>('');
  const [selectedExpert, setSelectedExpert] = useState<string>('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [reviewsData, expertsData, usersData] = await Promise.all([
        supabase
          .from('reviews')
          .select(`
            *,
            user:profiles!reviews_user_id_fkey(full_name),
            expert:profiles!reviews_expert_id_fkey(full_name),
            packages(name)
          `)
          .order('created_at', { ascending: false }),
        supabase
          .from('profiles')
          .select('*')
          .eq('user_type', 'expert'),
        supabase
          .from('profiles')
          .select('*')
          .eq('user_type', 'user'),
      ]);

      if (reviewsData.error) throw reviewsData.error;
      if (expertsData.error) throw expertsData.error;
      if (usersData.error) throw usersData.error;

      const formattedReviews = (reviewsData.data || []).map((review: any) => ({
        ...review,
        user_name: review.user?.full_name,
        expert_name: review.expert?.full_name,
        package_name: review.packages?.name,
      }));

      setReviews(formattedReviews);
      setExperts(expertsData.data || []);
      setUsers(usersData.data || []);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAssignExpert = async () => {
    if (!selectedReview || !selectedExpert) {
      alert('Please select both a review and an expert');
      return;
    }

    try {
      const { error } = await supabase
        .from('reviews')
        .update({
          expert_id: selectedExpert,
          status: 'assigned',
        })
        .eq('id', selectedReview);

      if (error) throw error;

      alert('Expert assigned successfully!');
      setSelectedReview('');
      setSelectedExpert('');
      loadData();
    } catch (error) {
      console.error('Error assigning expert:', error);
      alert('Error assigning expert');
    }
  };

  const stats = {
    totalReviews: reviews.length,
    pendingReviews: reviews.filter((r) => r.status === 'pending').length,
    completedReviews: reviews.filter((r) => r.status === 'completed').length,
    totalUsers: users.length,
    totalExperts: experts.length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Welcome, {profile?.full_name}</p>
            </div>
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Reviews</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalReviews}</p>
              </div>
              <FileText className="w-12 h-12 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pending</p>
                <p className="text-3xl font-bold text-orange-600">{stats.pendingReviews}</p>
              </div>
              <FileText className="w-12 h-12 text-orange-600" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Users</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalUsers}</p>
              </div>
              <Users className="w-12 h-12 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Experts</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalExperts}</p>
              </div>
              <Users className="w-12 h-12 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {(['reviews', 'users', 'experts'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                    activeTab === tab
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {loading ? (
              <p className="text-gray-600">Loading...</p>
            ) : activeTab === 'reviews' ? (
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-4">Assign Expert to Review</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <select
                      value={selectedReview}
                      onChange={(e) => setSelectedReview(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Review</option>
                      {reviews
                        .filter((r) => r.status === 'pending' || r.status === 'assigned')
                        .map((review) => (
                          <option key={review.id} value={review.id}>
                            {review.user_name} - {review.package_name}
                          </option>
                        ))}
                    </select>

                    <select
                      value={selectedExpert}
                      onChange={(e) => setSelectedExpert(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Expert</option>
                      {experts.map((expert) => (
                        <option key={expert.id} value={expert.id}>
                          {expert.full_name}
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={handleAssignExpert}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
                    >
                      Assign Expert
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900">All Reviews</h3>
                  {reviews.map((review) => (
                    <div key={review.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{review.user_name}</p>
                          <p className="text-sm text-gray-600">
                            {review.package_name} • {review.expert_name || 'Unassigned'}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          review.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : review.status === 'in_review'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {review.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : activeTab === 'users' ? (
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">All Users</h3>
                {users.map((user) => (
                  <div key={user.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{user.full_name}</p>
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </div>
                      <span className="text-sm text-gray-500">
                        Joined {new Date(user.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">All Experts</h3>
                {experts.map((expert) => (
                  <div key={expert.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{expert.full_name}</p>
                        <p className="text-sm text-gray-600">{expert.email}</p>
                      </div>
                      <span className="text-sm text-gray-500">
                        {reviews.filter((r) => r.expert_id === expert.id).length} reviews
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
