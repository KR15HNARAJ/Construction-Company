import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Admin.css';

function ManageProjects() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Residential',
    images: [],
    location: '',
    status: 'Completed',
    area: '',
    client: '',
    completionYear: new Date().getFullYear()
  });

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    fetchProjects();
  }, [navigate]);

  const fetchProjects = async () => {
    try {
      const response = await axios.get('/api/projects');
      setProjects(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching projects:', error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageUrlsChange = (e) => {
    const urls = e.target.value
      .split('\n')
      .map(url => url.trim())
      .filter(url => url.length > 0);
    setFormData({
      ...formData,
      images: urls
    });
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'Residential',
      images: [],
      location: '',
      status: 'Completed',
      area: '',
      client: '',
      completionYear: new Date().getFullYear()
    });
    setEditingProject(null);
    setShowAddForm(false);
  };

  const handleAddProject = async (e) => {
    e.preventDefault();

    if (formData.images.length === 0) {
      alert('Please add at least one image URL');
      return;
    }

    try {
      await axios.post('/api/projects', formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`
        }
      });

      alert('Project added successfully!');
      fetchProjects();
      resetForm();
    } catch (error) {
      console.error('Error adding project:', error);
      alert(error.response?.data?.message || 'Failed to add project');
    }
  };

  const handleEditClick = (project) => {
    setEditingProject(project._id);
    setFormData({
      title: project.title,
      description: project.description,
      category: project.category,
      images: project.images,
      location: project.location || '',
      status: project.status || 'Completed',
      area: project.area || '',
      client: project.client || '',
      completionYear: project.completionYear || new Date().getFullYear()
    });
    setShowAddForm(true);
  };

  const handleUpdateProject = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`/api/projects/${editingProject}`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`
        }
      });

      alert('Project updated successfully!');
      fetchProjects();
      resetForm();
    } catch (error) {
      console.error('Error updating project:', error);
      alert('Failed to update project');
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) {
      return;
    }

    try {
      await axios.delete(`/api/projects/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`
        }
      });

      alert('Project deleted successfully!');
      fetchProjects();
    } catch (error) {
      console.error('Error deleting project:', error);
      alert('Failed to delete project');
    }
  };

  if (loading) {
    return <div className="loading">Loading projects...</div>;
  }

  return (
    <div className="manage-projects">
      <div className="manage-header">
        <h2>Manage Projects</h2>
        <div className="manage-actions">
          <button
            onClick={() => navigate('/admin/dashboard')}
            className="btn btn-secondary"
          >
            Back to Dashboard
          </button>
          <button
            onClick={() => {
              resetForm();
              setShowAddForm(!showAddForm);
            }}
            className="btn btn-primary"
          >
            {showAddForm ? 'Cancel' : '+ Add New Project'}
          </button>
        </div>
      </div>

      {showAddForm && (
        <div className="project-form-container">
          <h3>{editingProject ? 'Edit Project' : 'Add New Project'}</h3>
          <form
            onSubmit={editingProject ? handleUpdateProject : handleAddProject}
            className="project-form-refined"
          >
            <div className="form-section">
              <div className="section-header-compact">
                <i className="fa-solid fa-circle-info"></i>
                <h4>General Information</h4>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="title">Project Title *</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g., Modern Family Villa"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="category">Category *</label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Renovation">Renovation</option>
                    <option value="Interior">Interior</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-section">
              <div className="section-header-compact">
                <i className="fa-solid fa-sliders"></i>
                <h4>Project Details</h4>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="location">Location *</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., Silicon Valley, CA"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="status">Project Status *</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Ongoing">Ongoing</option>
                    <option value="Completed">Completed</option>
                    <option value="Upcoming">Upcoming</option>
                  </select>
                </div>
              </div>

              <div className="form-row three-cols">
                <div className="form-group">
                  <label htmlFor="area">Area (SQ.FT)</label>
                  <input
                    type="text"
                    id="area"
                    name="area"
                    value={formData.area}
                    onChange={handleInputChange}
                    placeholder="e.g., 12,000 SQ.FT"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="client">Client Name</label>
                  <input
                    type="text"
                    id="client"
                    name="client"
                    value={formData.client}
                    onChange={handleInputChange}
                    placeholder="e.g., Bespoke Institutional"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="completionYear">Completion Year</label>
                  <input
                    type="number"
                    id="completionYear"
                    name="completionYear"
                    value={formData.completionYear}
                    onChange={handleInputChange}
                    placeholder="e.g., 2024"
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <div className="section-header-compact">
                <i className="fa-solid fa-camera-retro"></i>
                <h4>Content & Media</h4>
              </div>
              <div className="form-group">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Describe the project in detail..."
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="images">Image URLs (one per line) *</label>
                <textarea
                  id="images"
                  value={formData.images.join('\n')}
                  onChange={handleImageUrlsChange}
                  rows="4"
                  placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
                  required
                />
                <small className="form-hint">
                  Enter full image URLs from Unsplash, Imgur, or your own hosting.
                </small>
              </div>

              {formData.images.length > 0 && (
                <div className="image-preview-refined">
                  <div className="preview-grid">
                    {formData.images.map((url, idx) => (
                      <div key={idx} className="preview-item">
                        <img src={url} alt={`Preview ${idx + 1}`} />
                        <span className="preview-number">{idx + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="form-actions-refined">
              <button type="submit" className="btn btn-primary">
                {editingProject ? 'Update Project' : 'Add Project'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="projects-list">
        <h3>All Projects ({projects.length})</h3>

        {projects.length === 0 ? (
          <div className="no-data">
            <p>No projects yet. Add your first project above!</p>
          </div>
        ) : (
          <div className="projects-grid-admin">
            {projects.map(project => (
              <div key={project._id} className="project-card-admin">
                <div className="project-card-image">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Found';
                    }}
                  />
                  <span className="image-count">
                    {project.images.length} image{project.images.length > 1 ? 's' : ''}
                  </span>
                </div>

                <div className="project-card-content">
                  <div className="project-card-header">
                    <h4>{project.title}</h4>
                    <span className="project-badge">{project.category}</span>
                  </div>

                  <p className="project-description">
                    {project.description.substring(0, 120)}
                    {project.description.length > 120 ? '...' : ''}
                  </p>

                  <div className="project-meta">
                    <span className="project-date">
                      {new Date(project.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="project-card-actions">
                    <button
                      onClick={() => handleEditClick(project)}
                      className="btn-edit"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteProject(project._id)}
                      className="btn-delete"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageProjects;