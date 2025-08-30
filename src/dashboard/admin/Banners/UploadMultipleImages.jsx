import React, { useState } from 'react';
import axios from 'axios';
import { getBaseUrl } from '../../../utils/baseURL';

const UploadMultipleImages = ({ name, setImages, maxImages = 4 }) => {
  const [loading, setLoading] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([]);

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

  const uploadSingleImage = (base64) => {
    return axios
      .post(`${getBaseUrl()}/api/uploadImage`, { image: base64 })
      .then((res) => res.data)
      .catch((error) => {
        console.error('Image upload failed:', error);
        throw error;
      });
  };

  const uploadImages = async (event) => {
    const files = event.target.files;
    
    if (!files || files.length === 0) return;

    // Check if adding these files would exceed the limit
    if (uploadedImages.length + files.length > maxImages) {
      alert(`Maximum ${maxImages} images allowed. You can add ${maxImages - uploadedImages.length} more.`);
      return;
    }

    setLoading(true);
    const newImages = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // Check if file is an image
        if (!file.type.startsWith('image/')) {
          alert(`File ${file.name} is not an image`);
          continue;
        }

        const base64 = await convertBase64(file);
        const imageUrl = await uploadSingleImage(base64);
        newImages.push(imageUrl);
      }

      const updatedImages = [...uploadedImages, ...newImages];
      setUploadedImages(updatedImages);
      setImages(updatedImages);
      setLoading(false);
    } catch (error) {
      console.error('Image upload failed:', error);
      alert('Some images failed to upload. Please try again.');
      setLoading(false);
    }
  };

  const removeImage = (indexToRemove) => {
    const updatedImages = uploadedImages.filter((_, index) => index !== indexToRemove);
    setUploadedImages(updatedImages);
    setImages(updatedImages);
  };

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        Upload Images * (Max {maxImages})
      </label>
      
      {uploadedImages.length < maxImages && (
        <div className="mb-4">
          <input
            onChange={uploadImages}
            name={name}
            id={name}
            type="file"
            multiple
            accept="image/*"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="text-xs text-gray-500 mt-1">
            {uploadedImages.length}/{maxImages} images uploaded. Select multiple images at once.
          </p>
        </div>
      )}

      {loading && (
        <div className="mb-4 text-sm text-blue-600 flex items-center">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
          Uploading images...
        </div>
      )}

      {uploadedImages.length > 0 && (
        <div className="mb-4">
          <p className="text-sm text-green-600 mb-2">Images uploaded successfully!</p>
          <div className="grid grid-cols-2 gap-2">
            {uploadedImages.map((imageUrl, index) => (
              <div key={index} className="relative group">
                <img
                  src={imageUrl}
                  alt={`Uploaded ${index + 1}`}
                  className="w-full h-20 object-cover rounded border"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors shadow-lg"
                  title="Remove image"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadMultipleImages;