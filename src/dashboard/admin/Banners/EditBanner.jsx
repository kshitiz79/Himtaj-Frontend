import React, { useState } from 'react';
import { useUpdateBannerMutation } from '../../../redux/features/banners/bannersApi';
import UploadVideo from './UploadVideo';

const EditBanner = ({ banner, onClose }) => {
  const [formData, setFormData] = useState({
    title: banner.title || '',
    description: banner.description || '',
    isActive: banner.isActive,
    order: banner.order || 0,
  });
  const [videoUrl, setVideoUrl] = useState(banner.videoUrl || '');

  const [updateBanner, { isLoading, error }] = useUpdateBannerMutation();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!videoUrl) {
      alert('Please upload a video');
      return;
    }

    const updatedBanner = {
      ...formData,
      videoUrl,
    };

    try {
      await updateBanner({ id: banner._id, ...updatedBanner }).unwrap();
      alert('Banner updated successfully!');
      onClose();
    } catch (err) {
      console.error('Failed to update banner:', err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Edit Banner</h2>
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
              value={formData.title}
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
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter banner description"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Current Video
            </label>
            {videoUrl && (
              <video
                src={videoUrl}
                controls
                className="w-full h-32 object-cover rounded border mb-2"
              />
            )}
            <UploadVideo
              name="bannerVideo"
              setVideoUrl={setVideoUrl}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Order
            </label>
            <input
              type="number"
              name="order"
              value={formData.order}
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
              checked={formData.isActive}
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
              {isLoading ? 'Updating...' : 'Update Banner'}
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
            Error updating banner: {error.message}
          </p>
        )}
      </div>
    </div>
  );
};

export default EditBanner;