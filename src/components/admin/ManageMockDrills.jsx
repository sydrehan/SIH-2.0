import { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import AdminLayout from '../../layouts/AdminLayout';
import { Plus, Trash2, Edit, Save, X } from 'lucide-react';

const ManageMockDrills = () => {
  const { mockDrills, addMockDrill, deleteMockDrill, updateMockDrill } = useAdmin();
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Cyclone',
    questions: Array(10).fill(null).map(() => ({
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0
    }))
  });

  const categories = ['Cyclone', 'Earthquake', 'Flood', 'Landslide', 'Fire', 'Tsunami'];

  const handleQuestionChange = (index, field, value) => {
    const newQuestions = [...formData.questions];
    newQuestions[index] = { ...newQuestions[index], [field]: value };
    setFormData({ ...formData, questions: newQuestions });
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const newQuestions = [...formData.questions];
    newQuestions[qIndex].options[oIndex] = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all questions are filled
    const isValid = formData.questions.every(q => 
      q.question && q.options.every(o => o)
    );

    if (!isValid) {
      alert('Please fill in all questions and options');
      return;
    }

    if (editingId) {
      await updateMockDrill(editingId, formData);
      setEditingId(null);
    } else {
      await addMockDrill(formData);
    }

    resetForm();
    alert('Mock drill saved successfully!');
  };

  const resetForm = () => {
    setFormData({
      title: '',
      category: 'Cyclone',
      questions: Array(10).fill(null).map(() => ({
        question: '',
        options: ['', '', '', ''],
        correctAnswer: 0
      }))
    });
    setIsCreating(false);
    setEditingId(null);
  };

  const handleEdit = (drill) => {
    setFormData(drill);
    setEditingId(drill.id);
    setIsCreating(true);
  };

  const handleDelete = async (drillId) => {
    if (window.confirm('Are you sure you want to delete this mock drill?')) {
      await deleteMockDrill(drillId);
    }
  };

  const drillList = Object.values(mockDrills);

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Manage Mock Drills</h1>
          {!isCreating && (
            <button
              onClick={() => setIsCreating(true)}
              className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create New Drill
            </button>
          )}
        </div>

        {isCreating ? (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">
                {editingId ? 'Edit Mock Drill' : 'Create New Mock Drill'}
              </h2>
              <button onClick={resetForm} className="text-gray-600 hover:text-gray-800">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-800">Questions (10 required)</h3>
                {formData.questions.map((q, qIndex) => (
                  <div key={qIndex} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <h4 className="font-medium text-gray-700 mb-3">Question {qIndex + 1}</h4>
                    
                    <div className="mb-3">
                      <input
                        type="text"
                        value={q.question}
                        onChange={(e) => handleQuestionChange(qIndex, 'question', e.target.value)}
                        placeholder="Enter question"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      {q.options.map((option, oIndex) => (
                        <div key={oIndex} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name={`correct-${qIndex}`}
                            checked={q.correctAnswer === oIndex}
                            onChange={() => handleQuestionChange(qIndex, 'correctAnswer', oIndex)}
                            className="text-blue-600"
                          />
                          <input
                            type="text"
                            value={option}
                            onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                            placeholder={`Option ${oIndex + 1}`}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 flex items-center justify-center"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {editingId ? 'Update Drill' : 'Create Drill'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 bg-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {drillList.map((drill) => (
              <div key={drill.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{drill.title}</h3>
                <p className="text-sm text-gray-600 mb-4">
                  <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 rounded">
                    {drill.category}
                  </span>
                  <span className="ml-2 text-gray-500">10 Questions</span>
                </p>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(drill)}
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 flex items-center justify-center"
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(drill.id)}
                    className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!isCreating && drillList.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500 text-lg">No mock drills created yet.</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default ManageMockDrills;
