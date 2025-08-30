import React, { useState } from 'react';
import { useFetchAllBannersQuery, useDeleteBannerMutation } from '../../../redux/features/banners/bannersApi';
import { useFetchAllHeroesQuery, useDeleteHeroMutation } from '../../../redux/features/heroes/heroesApi';
import AddBanner from './AddBanner';
import AddHero from './AddHero';
import EditBanner from './EditBanner';
import EditHero from './EditHero';

const ManageBanners = () => {
  const [activeTab, setActiveTab] = useState('banners');
  const [showAddBanner, setShowAddBanner] = useState(false);
  const [showAddHero, setShowAddHero] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);
  const [editingHero, setEditingHero] = useState(null);

  // Fetch data
  const { data: banners = [], isLoading: bannersLoading, error: bannersError } = useFetchAllBannersQuery();
  const { data: heroes = [], isLoading: heroesLoading, error: heroesError } = useFetchAllHeroesQuery();

  // Debug logging
  console.log('Banners data:', banners, 'Error:', bannersError);
  console.log('Heroes data:', heroes, 'Error:', heroesError);

  // Delete mutations
  const [deleteBanner] = useDeleteBannerMutation();
  const [deleteHero] = useDeleteHeroMutation();

  const handleDeleteBanner = async (id) => {
    if (window.confirm('Are you sure you want to delete this banner?')) {
      try {
        await deleteBanner(id).unwrap();
        alert('Banner deleted successfully!');
      } catch (error) {
        console.error('Failed to delete banner:', error);
        alert('Failed to delete banner');
      }
    }
  };

  const handleDeleteHero = async (id) => {
    if (window.confirm('Are you sure you want to delete this hero?')) {
      try {
        await deleteHero(id).unwrap();
        alert('Hero deleted successfully!');
      } catch (error) {
        console.error('Failed to delete hero:', error);
        alert('Failed to delete hero');
      }
    }
  };

  if (bannersLoading || heroesLoading) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4">Loading banners and heroes...</p>
        </div>
      </div>
    );
  }

  if (bannersError || heroesError) {
    return (
      <div className="container mx-auto p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-red-800 mb-2">Error Loading Data</h2>
          <div className="text-red-600 space-y-2">
            {bannersError && (
              <div>
                <strong>Banners Error:</strong>
                <pre className="text-sm mt-1 bg-red-100 p-2 rounded">
                  {JSON.stringify(bannersError, null, 2)}
                </pre>
              </div>
            )}
            {heroesError && (
              <div>
                <strong>Heroes Error:</strong>
                <pre className="text-sm mt-1 bg-red-100 p-2 rounded">
                  {JSON.stringify(heroesError, null, 2)}
                </pre>
              </div>
            )}
          </div>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Manage Banners & Heroes</h1>

      {/* Tab Navigation */}
      <div className="flex mb-6 border-b">
        <button
          onClick={() => setActiveTab('banners')}
          className={`px-4 py-2 font-medium ${
            activeTab === 'banners'
              ? 'border-b-2 border-primary text-primary'
              : 'text-gray-600 hover:text-primary'
          }`}
        >
          Banners ({banners.length})
        </button>
        <button
          onClick={() => setActiveTab('heroes')}
          className={`px-4 py-2 font-medium ml-4 ${
            activeTab === 'heroes'
              ? 'border-b-2 border-primary text-primary'
              : 'text-gray-600 hover:text-primary'
          }`}
        >
          Heroes ({heroes.length})
        </button>
      </div>

      {/* Banners Tab */}
      {activeTab === 'banners' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">Banners</h2>
            <button
              onClick={() => setShowAddBanner(true)}
              className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90"
            >
              Add New Banner
            </button>
          </div>

          <div className="grid gap-4">
            {banners.length === 0 ? (
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <p className="text-gray-500 mb-4">No banners found</p>
                <button
                  onClick={() => setShowAddBanner(true)}
                  className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90"
                >
                  Add Your First Banner
                </button>
              </div>
            ) : (
              banners.map((banner) => (
                <div key={banner._id} className="border rounded-lg p-4 bg-white shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold">{banner.title}</h3>
                      <p className="text-gray-600 mb-2">{banner.description}</p>
                      <div className="mb-2">
                        <video
                          src={banner.videoUrl}
                          controls
                          className="w-32 h-20 object-cover rounded"
                        />
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>Status: {banner.isActive ? 'Active' : 'Inactive'}</span>
                        <span>Order: {banner.order}</span>
                        <span>Created: {new Date(banner.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingBanner(banner)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteBanner(banner._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Heroes Tab */}
      {activeTab === 'heroes' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">Heroes</h2>
            <button
              onClick={() => setShowAddHero(true)}
              className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90"
            >
              Add New Hero
            </button>
          </div>

          <div className="grid gap-4">
            {heroes.length === 0 ? (
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <p className="text-gray-500 mb-4">No heroes found</p>
                <button
                  onClick={() => setShowAddHero(true)}
                  className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90"
                >
                  Add Your First Hero
                </button>
              </div>
            ) : (
              heroes.map((hero) => (
                <div key={hero._id} className="border rounded-lg p-4 bg-white shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold">{hero.title}</h3>
                      <p className="text-gray-600 mb-2">{hero.subtitle}</p>
                      <p className="text-gray-500 mb-2">{hero.description}</p>
                      <div className="flex gap-2 mb-2">
                        {hero.images.map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`Hero ${index + 1}`}
                            className="w-16 h-16 object-cover rounded"
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>Status: {hero.isActive ? 'Active' : 'Inactive'}</span>
                        <span>Order: {hero.order}</span>
                        <span>Images: {hero.images.length}/4</span>
                        <span>Created: {new Date(hero.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingHero(hero)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteHero(hero._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Modals */}
      {showAddBanner && (
        <AddBanner onClose={() => setShowAddBanner(false)} />
      )}
      
      {showAddHero && (
        <AddHero onClose={() => setShowAddHero(false)} />
      )}
      
      {editingBanner && (
        <EditBanner 
          banner={editingBanner} 
          onClose={() => setEditingBanner(null)} 
        />
      )}
      
      {editingHero && (
        <EditHero 
          hero={editingHero} 
          onClose={() => setEditingHero(null)} 
        />
      )}
    </div>
  );
};

export default ManageBanners;