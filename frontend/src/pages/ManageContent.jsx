import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { FiBookOpen, FiBriefcase, FiTrash2, FiEdit2, FiPlus, FiX } from 'react-icons/fi';
import { toast } from 'react-toastify';

const ManageContent = () => {
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [showSkillModal, setShowSkillModal] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [editingProject, setEditingProject] = useState(null);

  // Form states
  const [skillForm, setSkillForm] = useState({ name: '', description: '', icon: '', color: '', level: 'Beginner' });
  const [projectForm, setProjectForm] = useState({ title: '', description: '', skill: '', difficulty: 'Beginner', estimated_hours: 5 });

  const fetchContent = async () => {
    try {
      const [skillsRes, projectsRes] = await Promise.all([
        api.get('/skills'),
        api.get('/projects')
      ]);
      setSkills(skillsRes.data.data || []);
      setProjects(projectsRes.data.data || []);
    } catch (error) {
      console.error("Failed to fetch content", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  // --- Skill Handlers ---
  const openSkillModal = (skill = null) => {
    if (skill) {
      setEditingSkill(skill);
      setSkillForm({ ...skill });
    } else {
      setEditingSkill(null);
      setSkillForm({ name: '', description: '', icon: '🌟', color: '#6366f1', level: 'Beginner' });
    }
    setShowSkillModal(true);
  };

  const handleSaveSkill = async (e) => {
    e.preventDefault();
    try {
      if (editingSkill) {
        await api.put(`/admin/skills/${editingSkill._id}`, skillForm);
        toast.success("Skill updated successfully");
      } else {
        await api.post('/admin/skills', skillForm);
        toast.success("Skill created successfully");
      }
      setShowSkillModal(false);
      fetchContent();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save skill");
    }
  };

  const handleDeleteSkill = async (id, name) => {
    if (window.confirm(`Delete skill "${name}"? This cannot be undone.`)) {
      try {
        await api.delete(`/admin/skills/${id}`);
        toast.success("Skill deleted");
        fetchContent();
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to delete skill");
      }
    }
  };

  // --- Project Handlers ---
  const openProjectModal = (project = null) => {
    if (project) {
      setEditingProject(project);
      setProjectForm({ ...project });
    } else {
      setEditingProject(null);
      setProjectForm({ title: '', description: '', skill: skills[0]?.name || '', difficulty: 'Beginner', estimated_hours: 5 });
    }
    setShowProjectModal(true);
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    try {
      if (editingProject) {
        await api.put(`/admin/projects/${editingProject._id}`, projectForm);
        toast.success("Project updated successfully");
      } else {
        await api.post('/admin/projects', projectForm);
        toast.success("Project created successfully");
      }
      setShowProjectModal(false);
      fetchContent();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save project");
    }
  };

  const handleDeleteProject = async (id, title) => {
    if (window.confirm(`Delete project "${title}"?`)) {
      try {
        await api.delete(`/admin/projects/${id}`);
        toast.success("Project deleted");
        fetchContent();
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to delete project");
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-6">
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            Content Management
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg">Create, update, and manage your learning curriculum.</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20 text-slate-400 animate-pulse">Loading content...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* --- Skills Column --- */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
                <FiBookOpen className="text-purple-500" /> Platform Skills
              </h2>
              <button 
                onClick={() => openSkillModal()}
                className="bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 hover:bg-purple-200 dark:hover:bg-purple-500/30 p-2 rounded-xl transition-colors"
                title="Add New Skill"
              >
                <FiPlus className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {skills.map(skill => (
                <div key={skill._id || skill.name} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{skill.icon}</span>
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-white">{skill.name}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{skill.level}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => openSkillModal(skill)} className="p-2 text-slate-400 hover:text-blue-500 transition-colors" title="Edit">
                      <FiEdit2 />
                    </button>
                    <button onClick={() => handleDeleteSkill(skill._id, skill.name)} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Delete">
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              ))}
              {skills.length === 0 && <div className="text-center text-slate-500 p-4">No skills found. Create one!</div>}
            </div>
          </div>

          {/* --- Projects Column --- */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
                <FiBriefcase className="text-pink-500" /> Platform Projects
              </h2>
              <button 
                onClick={() => openProjectModal()}
                className="bg-pink-100 dark:bg-pink-500/20 text-pink-600 dark:text-pink-400 hover:bg-pink-200 dark:hover:bg-pink-500/30 p-2 rounded-xl transition-colors"
                title="Add New Project"
              >
                <FiPlus className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {projects.map(project => (
                <div key={project._id || project.title} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                  <div>
                    <h3 className="font-bold text-slate-800 dark:text-white line-clamp-1">{project.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Skill: {project.skill}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase hidden sm:inline-block ${project.difficulty === 'Beginner' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20' : project.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-500/20' : 'bg-red-100 text-red-600 dark:bg-red-500/20'}`}>
                      {project.difficulty}
                    </span>
                    <button onClick={() => openProjectModal(project)} className="p-2 text-slate-400 hover:text-blue-500 transition-colors" title="Edit">
                      <FiEdit2 />
                    </button>
                    <button onClick={() => handleDeleteProject(project._id, project.title)} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Delete">
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              ))}
              {projects.length === 0 && <div className="text-center text-slate-500 p-4">No projects found. Create one!</div>}
            </div>
          </div>
        </div>
      )}

      {/* --- Skill Modal --- */}
      {showSkillModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl border border-slate-100 dark:border-slate-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{editingSkill ? 'Edit Skill' : 'Create Skill'}</h3>
              <button onClick={() => setShowSkillModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <FiX className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSaveSkill} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Name</label>
                <input required type="text" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-slate-800 dark:text-white" value={skillForm.name} onChange={e => setSkillForm({...skillForm, name: e.target.value})} disabled={!!editingSkill} />
                {!!editingSkill && <p className="text-xs text-orange-500 mt-1">Skill name cannot be changed.</p>}
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Description</label>
                <textarea required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-slate-800 dark:text-white resize-none" rows="2" value={skillForm.description} onChange={e => setSkillForm({...skillForm, description: e.target.value})}></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Icon (Emoji)</label>
                  <input required type="text" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-slate-800 dark:text-white" value={skillForm.icon} onChange={e => setSkillForm({...skillForm, icon: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Color Code</label>
                  <input required type="text" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-slate-800 dark:text-white" value={skillForm.color} onChange={e => setSkillForm({...skillForm, color: e.target.value})} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Difficulty Level</label>
                <select className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-slate-800 dark:text-white" value={skillForm.level} onChange={e => setSkillForm({...skillForm, level: e.target.value})}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
              <button type="submit" className="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-pink-500/25 transition-all">
                {editingSkill ? 'Save Changes' : 'Create Skill'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- Project Modal --- */}
      {showProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl border border-slate-100 dark:border-slate-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{editingProject ? 'Edit Project' : 'Create Project'}</h3>
              <button onClick={() => setShowProjectModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <FiX className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSaveProject} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Title</label>
                <input required type="text" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-slate-800 dark:text-white" value={projectForm.title} onChange={e => setProjectForm({...projectForm, title: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Description</label>
                <textarea required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-slate-800 dark:text-white resize-none" rows="2" value={projectForm.description} onChange={e => setProjectForm({...projectForm, description: e.target.value})}></textarea>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Related Skill</label>
                <select required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-slate-800 dark:text-white" value={projectForm.skill} onChange={e => setProjectForm({...projectForm, skill: e.target.value})}>
                  <option value="" disabled>Select a skill</option>
                  {skills.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Difficulty</label>
                  <select className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-slate-800 dark:text-white" value={projectForm.difficulty} onChange={e => setProjectForm({...projectForm, difficulty: e.target.value})}>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Est. Hours</label>
                  <input required type="number" min="1" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-slate-800 dark:text-white" value={projectForm.estimated_hours} onChange={e => setProjectForm({...projectForm, estimated_hours: parseInt(e.target.value) || 0})} />
                </div>
              </div>
              <button type="submit" className="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-pink-500/25 transition-all">
                {editingProject ? 'Save Changes' : 'Create Project'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageContent;
