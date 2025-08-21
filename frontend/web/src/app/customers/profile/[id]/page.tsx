'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

interface CustomerProfile {
  custID: number;
  username: string;
  firstName: string;
  lastName: string;
  address?: string;
  mobilePhone?: string;
  gender?: string;
  email?: string;
  imageFile?: string;
  birthdate?: string;
  status?: boolean;
  message?: string;
}

export default function ProfilePage() {
  const { id } = useParams();
  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProfile() {
      setLoading(true);
      setError(null);

      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/profile/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (!data.status) {
          setError(data.message || 'Failed to fetch profile');
        } else {
          setProfile(data);
        }
      } catch (err) {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchProfile();
  }, [id]);

  if (loading) return <div className="text-center mt-10 text-purple-600">Loading...</div>;
  if (error) return <div className="text-center text-red-500 mt-10">{error}</div>;
  if (!profile) return <div className="text-center mt-10">No profile found.</div>;

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white border border-purple-300 rounded-lg shadow-md">
      <div className="flex items-center mb-6">
        {profile.imageFile ? (
          <img
            src={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/customer/image/${profile.imageFile}`}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border-4 border-purple-200 shadow-md mr-4"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-purple-100 flex items-center justify-center text-purple-500 font-semibold mr-4 shadow-md">
            No Image
          </div>
        )}
        <div>
          <h2 className="text-2xl font-bold text-purple-700">{profile.firstName} {profile.lastName}</h2>
          <p className="text-gray-500">@{profile.username}</p>
        </div>
      </div>

      <div className="space-y-3 text-sm sm:text-base text-gray-700">
        <InfoRow label="📧 Email" value={profile.email} />
        <InfoRow label="📱 Mobile" value={profile.mobilePhone} />
        <InfoRow label="⚥ Gender" value={profile.gender} />
        <InfoRow label="🎂 Birthdate" value={profile.birthdate} />
        <InfoRow label="📍 Address" value={profile.address} />
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex">
      <span className="w-28 font-medium text-purple-600">{label}:</span>
      <span className="text-gray-800">{value || '-'}</span>
    </div>
  );
}
