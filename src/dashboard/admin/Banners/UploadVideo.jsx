import React, { useState } from 'react';
import axios from 'axios';
import { getBaseUrl } from '../../../utils/baseURL';

const UploadVideo = ({ name, setVideoUrl }) => {
  const [loading, setLoading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('');

  const convertBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(file);

      fileReader.onload = () => {
        resolve(fileReader.result);
      };

      fileReader.onerror = (error) => {
        reject(error);
      };
    });
  };

  const uploadVideo = async (event) => {
    const file = event.target.files[0];
    
    if (!file) return;

    // Check if file is a video
    if (!file.type.startsWith('video/')) {
      alert('Please select a video file');
      return;
    }

    // Check file size (limit to 50MB)
    if (file.size > 50 * 1024 * 1024) {
      alert('Video file size should be less than 50MB');
      return;
    }

    setLoading(true);

    try {
      const base64 = await convertBase64(file);
      
      const response = await axios.post(`${getBaseUrl()}/api/uploadImage`, { 
        image: base64 
      });
      
      const videoUrl = response.data;
      setUploadedUrl(videoUrl);
      setVideoUrl(videoUrl);
      setLoading(false);
    } catch (error) {
      console.error('Video upload failed:', error);
      alert('Video upload failed. Please try again.');
      setLoading(false);
    }
  };

  const removeVideo = () => {
    setUploadedUrl('');
    setVideoUrl('');
  };

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        Upload Video *
      </label>
      
      {!uploadedUrl ? (
        <div>
          <input
            onChange={uploadVideo}
            name={name}
            id={name}
            type="file"
            accept="video/*"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="text-xs text-gray-500 mt-1">
            Supported formats: MP4, WebM, AVI. Max size: 50MB
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="relative">
            <video
              src={uploadedUrl}
              controls
              className="w-full h-32 object-cover rounded border"
            />
            <button
              type="button"
              onClick={removeVideo}
              className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
              title="Remove video"
            >
              ×
            </button>
          </div>
          <p className="text-sm text-green-600">Video uploaded successfully!</p>
        </div>
      )}
      
      {loading && (
        <div className="mt-2 text-sm text-blue-600 flex items-center">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
          Uploading video...
        </div>
      )}
    </div>
  );
};

export default UploadVideo;