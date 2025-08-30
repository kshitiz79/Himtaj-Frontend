import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useAddBannerMutation } from '../../../redux/features/banners/bannersApi';
import UploadVideo from './UploadVideo';

const AddBanner = ({ onClose }) => {
  const { user } = useSelector((state) => state.auth);
  const [banner, setBanner] = useState({
    title: '',
    description: '',
    isActive: true,
    order: 0,
  });
  const [videoUrl, setVideoUrl] = useState('');

  const [addBanner, { isLoading, error }] = useAddBannerMutation();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBanner({
      ...banner,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!videoUrl) {
      alert('Please upload a video');
      return;
    }

    const newBanner = {
      ...banner,
      videoUrl,
      author: user?._id,
    };

    try {
      await addBanner(newBanner).unwrap();
      alert('Banner added successfully!');
      onClose();
    } catch (err) {
      console.error('Failed to add banner:', err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Add New Banner</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title *
            </label>
            <input
              type="text"
              name="title"
              value={banner.title}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter banner title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={banner.description}
              onChange={handleChange}
              rows={3}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter banner description"
            />
          </div>

          <UploadVideo
            name="bannerVideo"
            setVideoUrl={setVideoUrl}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Order
            </label>
            <input
              type="number"
              name="order"
              value={banner.order}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Display order (0 = first)"
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              name="isActive"
              id="isActive"
              checked={banner.isActive}
              onChange={handleChange}
              className="mr-2"
            />
            <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
              Active
            </label>
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-primary text-white py-2 px-4 rounded-md hover:bg-primary/90 disabled:opacity-50"
            >
              {isLoading ? 'Adding...' : 'Add Banner'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>

        {error && (
          <p className="text-red-500 mt-4 text-sm">
            Error adding banner: {error.message}
          </p>
        )}
      </div>
    </div>
  );
};

export default AddBanner;