// import { createClient } from '@supabase/supabase-js';


// const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// if (!supabaseUrl || !supabaseAnonKey) {
//   throw new Error('Missing Supabase environment variables');
// }

// export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// export type Profile = {
//   id: string;
//   email: string;
//   full_name: string;
//   user_type: 'user' | 'expert' | 'admin';
//   created_at: string;
//   updated_at: string;
// };

// export type Package = {
//   id: string;
//   name: string;
//   description: string;
//   price: number;
//   features: string[];
//   turnaround_days: number;
//   is_active: boolean;
//   created_at: string;
// };

// export type Review = {
//   id: string;
//   title: string;
//   description: string;
//   rating: number;
//   created_at: string;
// };

// export type Feedback = {
//   id: string;
//   review_id: string;
//   comment: string;
//   created_at: string;
// };
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://irdalvbmhofgrctbkysf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlyZGFsdmJtaG9mZ3JjdGJreXNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4Mzg2MDYsImV4cCI6MjA4MDQxNDYwNn0.Z2U4_l_EwPNH19Ju2xpscMMrKjG0lqdUFQvh0T8mbDE';

export const supabase = createClient(supabaseUrl, supabaseKey);


export type ReviewStatus = 'pending' | 'in_review' | 'completed';

export type Review = {
  id: string;
  user_id: string;
  expert_id: string | null;
  package_id: string | null;
  linkedin_url: string | null;
  resume_url: string | null;
  status: ReviewStatus;
  submitted_at: string;
  created_at: string;
  completed_at: string | null;
};

export type Feedback = {
  id: string;
  review_id: string;
  expert_id: string;
  resume_feedback: { content: string } | null;
  linkedin_feedback: { content: string } | null;
  overall_rating: number;
  created_at: string;
};
